import { create } from "node:domain";
import prisma from "../database/prisma.js";

import Cliente from "../models/Cliente.js";

export default class ClienteRepository {
    // Processo assíncrono
    /* static async listar() {

        // findMany: encontrar muitos
        const carros = await prisma.cliente.findMany();

        return carros;
    } */     

    static async buscarEmail(pEmail: string) {
        return prisma.cliente.findFirst({
            where: {
                email: {
                    contains: pEmail,
                    mode: "insensitive"
                }
            }
        })
    }

    static async buscarCpf(pCpf: string) {
        return prisma.cliente.findUnique({
            where: {
                cpf: pCpf
            }
        })
    }

    static async buscarCpfExistente(pCpf: string) {
        const cliente = await prisma.cliente.findFirst({
            where: {
                cpf: {
                    contains: pCpf,
                    mode: "insensitive",
                }
            }
        })

        return cliente;
    }

    static async cadastar(cliente: Cliente) {
        const clienteCriado = await prisma.cliente.create({
            data: {
                nome: cliente.nome,
                email: cliente.email,
                telefone: cliente.telefone,
                cpf: cliente.cpf,
                senha: cliente.senha
            }
        });

        return clienteCriado;
    }

}