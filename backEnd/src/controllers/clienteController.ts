import type { Request, Response } from "express";
import { z } from "zod";
import bcrypt from "bcrypt";

import ClienteRepository from "../repositories/clienteRepository.js";
import Cliente from "../models/Cliente.js";

const registerClienteSchema = z.object({
    nome: z.string().trim().min(3),

    email: z.string().trim().toLowerCase().min(6).includes("@"),

    telefone: z.string().trim().transform(v => v.replace(/\D/g, "")).pipe(z.string().min(10, "Telefone inválido")),

    cpf: z.string().trim().transform(v => v.replace(/\D/g, "")).pipe(z.string().length(11, "O CPF deve ter 11 dígitos")),

    senha: z.string().trim().min(8)
})

const loginClienteSchema = z.object({
    email: z.string().trim().toLowerCase().min(8).includes("@"),

    senha: z.string().trim().min(8)
})


class ClienteController {
    static async cadastrar(req: Request, res: Response): Promise<void> {
        try {

            const { nome, email, telefone, cpf, senha } = registerClienteSchema.parse(req.body);

            const clienteExistente = await ClienteRepository.buscarCpf(cpf);

            if (clienteExistente) {
                res.status(400).json({ erro: "Este cliente já existe" });
                return;
            }

            if (await ClienteRepository.buscarEmail(email)) {
                res.status(400).json({ erro: "Este e-mail já está cadastrado" });
                return;
            }

            const cliente = new Cliente(nome, email, telefone, cpf, senha);
            const senhaHash = await bcrypt.hash(cliente.senha, 10);

            const clienteCriado = await ClienteRepository.cadastar(cliente, senhaHash)

            res.status(201).json({
                mensagem: "Cliente cadastrado com sucesso",
                cliente: { id: clienteCriado.id, nome: clienteCriado.nome, email: clienteCriado.email }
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

            console.error("erro capturado ao cadastrar cliente:", error);
            res.status(500).json({
                erro: "Erro interno no servidor ao cadastrar um cliente"
            });

        }
    }

    static async login(req: Request, res: Response): Promise<void> {

        try {

            const { email, senha } = loginClienteSchema.parse(req.body);

            const cliente = await ClienteRepository.buscarEmail(email);

            if (!cliente || (!await bcrypt.compare(senha, cliente.senha))) {
                res.status(401).json({ erro: "E-mail ou senha inválidos" });
                return;
            }

            res.status(200).json({
                mensagem: "Login realizado com sucesso",
                cliente: { id: cliente.id, nome: cliente.nome }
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

            console.error("erro capturado ao cadastrar cliente:", error);
            res.status(500).json({
                erro: "Erro interno no servidor ao cadastrar um cliente"
            });
        }
    }
}

export default ClienteController