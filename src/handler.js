export class RequestHandler {
    constructor(app) {
        this.app = app;
    }
    handle(req, res) {
        const route = this.app.router.findRoute(req.method, req.url);
        if (!route) {
            res.statusCode = 404;
            res.end("Not Found");
            return;
        }
        route.handler(req, res);

    }
}   