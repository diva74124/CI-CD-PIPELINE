const express = require("test");
const app =require("/.index");
test("health endpoint", async () => {
const res = await request(app).get("/health");
expect(res.statusCode).toEqual(200);
}
);