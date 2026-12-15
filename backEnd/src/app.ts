import express from "express";
import type { Express } from "express";
import { json } from "zod";

const app: Express = express();
const PORT: number = 8081;

app.use(express.json())

app.listen(PORT, () => {
    console.log("O servidor está rodando em localhost" + PORT);

})