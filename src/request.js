import { collectBody } from "./utils/collectBody.js";

export async function decorateRequest(req) {
    const buffer = await collectBody(req);
    if (buffer?.length === 0) {
        req.body = null;
        return;
    }
    const text = buffer.toString();
    const contentType = req.headers["content-type"] || "";

    if (contentType.startsWith("application/json")) {
        req.body = JSON.parse(text);
    } else {
        req.body = text;
    }



}