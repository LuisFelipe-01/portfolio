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
                    equals: pEmail,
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


    static async cadastar(cliente: Cliente, senhaHash: string) {
        const clienteCriado = await prisma.cliente.create({
            data: {
                nome: cliente.nome,
                email: cliente.email,
                telefone: cliente.telefone,
                cpf: cliente.cpf,
                senha: senhaHash
            }
        });

        return clienteCriado;
    }

}