const express = require("express");
const app =express();
app.get("/",(req,res)=>res.send("hello from CI/CD!"));
app.get("/health", (req,res)=> res.json({status:"ok"}));
if (require.main === module) app.listen(3000);
module.exports = app;