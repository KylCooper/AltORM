import { BaseQuery } from "./BaseQuery";

interface iDeleteBuilder {
    froms(table:string): this;
    wheres(value: string[]): this;
}

class DeleteBuilder extends BaseQuery implements iDeleteBuilder  {

    private fromQuery: string = "";
    private whereQuery: string = "";

    froms(table: string): this {
        this.fromQuery = `FROM ${table}`;
        return this;
    }

    wheres(where: string[]): this {
        this.whereQuery = `VALUES ${where};`
        return this
    }

    build(): string {
        return `${this.fromQuery} ${this.whereQuery} ;`
    }
}

const deleteBuilder = new DeleteBuilder().froms("users").wheres(["John","BOB"]).build()
console.log("🚀 ~ intoBuilder:", deleteBuilder)