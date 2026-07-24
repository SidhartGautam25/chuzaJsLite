import http from "http"
import { RequestHandler } from "./handler.js";
import { Router } from "./router.js";

export class Application {
    constructor() {
        this.server = null;
        this.handler = new RequestHandler(this);
        this.router = new Router();
        this.middlewares = [];
    }

    get(path, handler) {
        this.router.addRoute("GET", path, handler);
    }

    post(path, handler) {
        this.router.addRoute("POST", path, handler);
    }

    addMiddleware(fn) {
        this.middlewares.push(fn);
    }

    listen(port, callback) {
        if (!this.server) {
            this.server = http.createServer((req, res) => {
                this.handler.handle(req, res);
            })
        }
        this.server.listen(port, callback);
        return this;
    }
}