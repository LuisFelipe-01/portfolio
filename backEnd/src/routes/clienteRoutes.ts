import express from "express";
import ClienteController from "../controllers/clienteController.js";

const clienteRoutes = express.Router();

clienteRoutes.post("/portfolio", ClienteController.cadastrar);

export default clienteRoutes;
