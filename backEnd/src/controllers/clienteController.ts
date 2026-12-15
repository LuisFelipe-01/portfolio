import type { Request, Response } from "express";
import { z } from "zod";

import ClienteRepository from "../repositories/clienteRepository.js";
import Cliente from "../models/Cliente.js";

const createClienteSchema = z.object({
    email: z.string().trim().min(6).includes("@"),

    senha: z.string().trim().min(8)
})


class ClienteController {
    static async cadastrar(req: Request, res: Response): Promise<void> {
        try {

            const { email, senha } = createClienteSchema.parse(req.body);

            const clienteExistente = await ClienteRepository.buscarEmail(email);

            if (clienteExistente) {
                res.status(400).json({ erro: "Cliente já cadastrado com este email" });
                return;
            }

            const cliente = new Cliente(email, senha);

            const clienteCriado = await ClienteRepository.cadastar(cliente)

            res.status(201).json({
                mensagem: "Cliente cadastrado com sucesso",
                clienteCriado
            });
            
        } catch (error) {
            if (error instanceof z.ZodError) {
                res.status(400).json({
                    error: "Os parâmetros enviados são inválidos",
                    mensagem: error.issues.map(issue => issue.message)
                });

                return;
            }

            if (error instanceof Error) {
                res.status(400).json({
                    erro: error.message
                });

                return;
            }

            console.error("erro capturado ao cadastrar carro:", error);
            res.status(500).json({
                erro: "Erro interno no servidor ao cadastrar um veículo"
            });

        }
    }
}

export default ClienteController