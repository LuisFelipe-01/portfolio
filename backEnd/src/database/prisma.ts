import "dotenv/config"; // Carrega as informações presentes no arquivo .env.
import { PrismaPg } from "@prisma/adapter-pg"; // Importa o adaptador responsável por conectar o Prisma ao driver PostgreSQL.
import { PrismaClient } from "../generated/prisma/client.js"; // Importa o Prisma Client que foi gerado a partir do schema.prisma.

const connectionString = process.env.DATABASE_URL; // Obtém a URL de conexão armazenada na variável de ambiente.

if (!connectionString) {  // Verifica se a variável foi configurada.
    throw new Error("DATABASE_URL não foi definida."); // Caso não tenha sido, a aplicação interrompe a execução e apresenta uma mensagem indicando o problema.
}

const adapter = new PrismaPg({ connectionString }); // Cria o adaptador que utilizará a conexão com o PostgreSQL.
const prisma = new PrismaClient({ adapter }); // Cria uma instância do Prisma Client que será utilizada pela aplicação para realizar operações no banco.

export default prisma;