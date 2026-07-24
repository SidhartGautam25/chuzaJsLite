import { createApplication } from "../../src/index.js";

const app = createApplication();

// Logger middleware
app.addMiddleware((req, res, next) => {
    console.log(`[Middleware] Received: ${req.method} ${req.url}`);
    next();
});

// Root route
app.get("/", (req, res) => {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("Welcome to Version 11!");
});

// POST route testing collectBody and decorateRequest
app.post("/submit", (req, res) => {
    console.log("[Route POST /submit] req.body:", req.body);
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({
        status: "success",
        bodyType: typeof req.body,
        bodyContent: req.body
    }, null, 2));
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
