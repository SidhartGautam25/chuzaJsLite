import match from "./utils/match.js";

class Route {
    constructor(method, path, handler) {
        this.method = method;
        this.path = path;
        this.handler = handler;
    }

    match(method, path) {
        const result = match(method, path, this.method, this.path);
        if (result.matched) {
            return { params: result.params }
        }
        return null;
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