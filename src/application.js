import http from "http"


export class Application {
    constructor() {
        this.server = null;
    }

    listen(port, callback) {
        if (!this.server) {
            this.server = http.createServer((req, res) => {
                res.end("hello world");
            })
        }
        this.server.listen(port, callback);
        return this;
    }
}