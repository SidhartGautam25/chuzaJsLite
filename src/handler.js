import { decorateRequest } from "./request.js";

export class RequestHandler {
    constructor(app) {
        this.app = app;
    }
    async handle(req, res) {
        try {
            await decorateRequest(req);
        } catch (err) {
            res.statusCode = 400;
            res.end("Bad Request: Invalid Request Body");
            return;
        }
        const route = this.app.router.findRoute(req.method, req.url);
        if (!route) {
            res.statusCode = 404;
            res.end("Not Found");
            return;
        }
        req.params = route.params;
        const stack = [...this.app.middlewares, (req, res) => route.handler(req, res)];

        const next = (index) => {
            if (index === stack.length) {
                res.end("Not Found");
                return;
            }
            const layer = stack[index];
            try {
                layer(req, res, () => {
                    next(index + 1);
                });
            } catch (err) {
                res.statusCode = 500;
                res.end("Internal Server Error");
            }
        }
        next(0);

    }
}   