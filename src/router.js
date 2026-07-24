export class Router {
    constructor() {
        this.routes = [];
    }

    addRoute(method, path, handler) {
        this.routes.push({ method, path, handler });

    }

    findRoute(method, path) {
        for (const route of this.routes) {
            if (route.method === method && route.path === path) {
                return route;
            }
        }
        return null;
    }
}