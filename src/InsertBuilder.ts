import { BaseQuery } from "./BaseQuery";

interface iInsertBuilder {
    into(table:string): this;
    values(value: string[]): this;
}

class InsertBuilder extends BaseQuery implements iInsertBuilder  {

    private intoQuery: string = "";
    private valuesQuery: string = "";

    into(table: string): this {
        this.intoQuery = `INSERT INTO ${table}`
        return this
    }

    values(value: string[]): this {
        this.valuesQuery = `VALUES ${value};`
        return this
    }

    build(): string {
        return `${this.intoQuery} ${this.valuesQuery}`
    }
}

const intoBuilder = new InsertBuilder().into("users").values(["John","BOB"]).build()
console.log("🚀 ~ intoBuilder:", intoBuilder)