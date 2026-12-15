import express from "express";
import ClienteController from "../controllers/clienteController.js";

const clienteRoutes = express.Router();

clienteRoutes.post("/clientes", ClienteController.cadastrar);
clienteRoutes.post("/login", ClienteController.login);

export default clienteRoutes;
