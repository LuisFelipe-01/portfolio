import express from "express";
import type { Express } from "express";
import cors from "cors";

import clienteRoutes from "./routes/clienteRoutes.js";

const app: Express = express();
const PORT: number = 8081;

app.use(cors());
app.use(express.json());
app.use(clienteRoutes);

app.listen(PORT, () => {
    console.log("O servidor está rodando em localhost:" + PORT);

})