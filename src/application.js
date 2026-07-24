import http from "http"
import { RequestHandler } from "./handler.js";

export class Application {
    constructor() {
        this.server = null;
        this.handler = new RequestHandler();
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