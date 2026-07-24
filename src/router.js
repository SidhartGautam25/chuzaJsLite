class Route {
    constructor(method, path, handler) {
        this.method = method;
        this.path = path;
        this.handler = handler;
    }

    match(method, path) {
        // match the req method and path with the route method and path
        // if matches return true
        // else return false

        return this.method === method && this.path === path;
    }
}



export class Router {
    constructor() {
        this.routes = [];
    }

    addRoute(method, path, handler) {
        this.routes.push({ method, path, handler });

    }

    findRoute(method, path) {
        for (const route of this.routes) {
            if (route.match(method, path)) {
                return route;
            }
        }
        return null;
    }
}