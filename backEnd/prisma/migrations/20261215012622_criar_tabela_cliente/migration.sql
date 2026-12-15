-- CreateTable
CREATE TABLE "Cliente" (
    "id" UUID NOT NULL,
    "email" VARCHAR(50) NOT NULL,
    "senha" VARCHAR(50) NOT NULL,

    CONSTRAINT "Cliente_pkey" PRIMARY KEY ("id")
);
