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

    /* static async buscarPlaca(pPlaca: string) {
        const carro = await prisma.cliente.findFirst({
            where: {
                placa: {
                    contains: pPlaca,
                    mode: "insensitive"
                }
            }
        });

        return carro;
    }
 */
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