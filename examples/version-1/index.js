import { createApplication } from "../../src/index.js";

const app = createApplication();

app.listen(3000, () => {
    console.log("server running on port 3000");
})