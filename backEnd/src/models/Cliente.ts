import { validate } from "uuid";

export default class Cliente {

    private _email!: string;
    private _senha!: string;

    private _id?: string;
    constructor(pEmail: string, pSenha: string, pId?: string) {
        this.email = pEmail;
        this.senha = pSenha;

        if (pId) {
            this.id = pId;
        }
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


    toJSON(){
        return {
            email: this.email,
            senha: this.senha,
            id: this.id

        }
    }

}