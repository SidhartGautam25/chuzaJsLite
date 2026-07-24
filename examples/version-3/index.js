import { createApplication } from "../../src/index.js";

const app = createApplication();

app.get("/", (req, res) => {
    res.end("Home");
});

app.get("/users", (req, res) => {
    res.end("Users");
});

app.get("/posts", (req, res) => {
    res.end("Posts");
});

app.listen(3000);