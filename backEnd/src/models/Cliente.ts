import { validate } from "uuid";

export default class Cliente {

    private _nome!: string;
    private _email!: string;
    private _telefone!: string;
    private _cpf!: string;
    private _senha!: string;

    private _id?: string;
    constructor(pNome: string, pEmail: string, pTelefone: string, pCpf: string, pSenha: string, pId?: string) {
        this.nome = pNome;
        this.email = pEmail;
        this.telefone = pTelefone;
        this.cpf = pCpf;
        this.senha = pSenha;

        if (pId) {
            this.id = pId;
        }
    }

    // NOME
    public get nome(): string {
        return this._nome
    }

    public set nome(novoNome: string) {
        if (novoNome.trim().length < 3) {
            throw new Error("O nome deve conter pelo menos 3 caracteres");
        }

        this._nome = novoNome;
    }


    // EMAIL
    public get email(): string {
        return this._email
    }


    public set email(novoEmail: string) {

        if (novoEmail.trim().length < 6) {
            throw new Error("O email deve conter pelo menos 6 caracteres")
        }

        if (!novoEmail.trim().includes("@")) {
            throw new Error("O email deve conter '@'");

        }

        this._email = novoEmail;

    }

    // TELEFONE
    public get telefone(): string {
        return this._telefone
    }

    public set telefone(novoTelefone: string) {

        if (novoTelefone.trim().length < 10) {
            throw new Error("O número deve conter pelo menos 10 caracteres");
            
        }

        this._telefone = novoTelefone;
    }

    // CPF
    public get cpf() : string {
        return this._cpf
    }
    
    public set cpf(novoCpf : string) {
        
        if (novoCpf.trim().length < 11) {
            throw new Error("O cpf deve conter pelo menos 11 caracteres")
        }
        
        this._cpf = novoCpf;
    }
    

    // SENHA
    public get senha(): string {
        return this._senha
    }


    public set senha(novaSenha: string) {

        if (novaSenha.trim().length < 8) {
            throw new Error("A senha deve conter 8 caracteres");

        }

        this._senha = novaSenha;
    }

    // ID
    public get id(): string {
        // as ?? dizem se ele for nulo ou indefinido ele é vazio - fallback
        return this._id ?? "";
    }


    public set id(novoId: string) {


        if (!validate(novoId)) {
            throw new Error("UUID inválido")
        }
        this._id = novoId;
    }


    toJSON() {
        return {
            nome: this.nome,
            email: this.email,
            telefone: this.telefone,
            cpf: this.cpf,
            senha: this.senha,
            id: this.id

        }
    }

}