import express from "express";
import { logger } from "./logger";
import { validateQuery } from "./validateQuery";
import { auth } from "./auth";

const app = express();

app.use(logger);

app.get("/courses", auth, validateQuery, (req, res) => {
    const { minCredit, maxCredit } = req.query;
    res.send(`Courses with credits between ${minCredit || "any"} and ${maxCredit || "any"}`);
});

app.listen(3000, () => {
    console.log("Server is running on http://localhost:3000");
});

