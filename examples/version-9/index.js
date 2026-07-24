import { createApplication } from "../../src/index.js";

const app = createApplication();

// 1. Logger Middleware
app.addMiddleware((req, res, next) => {
    console.log(`[Middleware 1 - Logger] Request: ${req.method} ${req.url}`);
    next();
});

// 2. Custom Property Injecting Middleware
app.addMiddleware((req, res, next) => {
    console.log(`[Middleware 2 - Injector] Injecting custom userRole`);
    req.userRole = "admin";
    next();
    console.log(`[Middleware 2 - Injector] injected after next`)
});

// 3. Dynamic route matching test
app.get("/users/:userId/posts/:postId", (req, res) => {
    const { userId, postId } = req.params;
    res.writeHead(200, { "Content-Type": "application/json" });
    console.log("handler it is")
    res.end(JSON.stringify({
        message: "Dynamic Matching Success",
        userId,
        postId,
        requestedByRole: req.userRole
    }, null, 2));
});

// 4. Simple root route
app.get("/", (req, res) => {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("Welcome to Version 9!");
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
