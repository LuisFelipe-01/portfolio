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
        const cliente = await prisma.cliente.findFirst({
            where: {
                email: {
                    contains: pEmail,
                    mode: "insensitive"
                }
            }
        })

        return cliente;
    }
    
    static async cadastar(cliente: Cliente) {
    const clienteCriado = await prisma.cliente.create({
        data: {
            email: cliente.email,
            senha: cliente.senha
        }
    });

    return clienteCriado;
}

}