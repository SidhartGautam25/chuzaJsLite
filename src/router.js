import match from "./utils/match.js";

class Route {
    constructor(method, path, handler) {
        this.method = method;
        this.path = path;
        this.handler = handler;
        this.compiledSegments = this.compile(path);
    }

    match(method, path) {
        if (this.method !== method) {
            return null;
        }
        const pathSegments = path.split("/").filter(Boolean);
        if (pathSegments.length !== this.compiledSegments.length) {
            return null;
        }
        const params = {};
        for (let i = 0; i < pathSegments.length; i++) {
            const routeSegment = this.compiledSegments[i];
            const requestSegment = pathSegments[i];

            if (routeSegment.type === "param") {
                params[routeSegment.name] = requestSegment;
            } else if (routeSegment.value !== requestSegment) {
                return null;
            }
        }
        return { params };
    }

    compile(path) {
        return path
            .split("/")
            .filter(Boolean)
            .map((segment) => {
                if (segment.startsWith(":")) {
                    return {
                        type: "param",
                        name: segment.slice(1),
                    };
                }
                return {
                    type: "static",
                    value: segment,
                };
            });
    }
}



export class Router {
    constructor() {
        this.routes = [];
    }

    addRoute(method, path, handler) {
        const route = new Route(method, path, handler);
        this.routes.push(route);
    }

    findRoute(method, path) {
        for (const route of this.routes) {
            const result = route.match(method, path);
            if (result) {
                return { handler: route.handler, params: result.params };
            }
        }
        return null;
    }
}