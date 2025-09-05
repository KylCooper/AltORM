import { BaseQuery } from "./BaseQuery";

interface iUpdateBuilder {
    tables(table: string): this;
    sets(set:string): this ;
    wheres(where: string): this;
}

class UpdateBuilder extends BaseQuery implements iUpdateBuilder  {
    tableQuery: string = "";
    setQuery: string = "";
    whereQuery: string = "";

    tables(table: string): this {
        this.tableQuery = `UPDATE ${table} `;
        return this
    }

    sets(set: string): this {
        this.setQuery = `SET ${set}`;
        return this
    }
    wheres(where:string): this {
        this.whereQuery = `WHERE ${where}`;
        return this
    }

    build(): string {
        return [this.tableQuery, this.setQuery, this.whereQuery, ";"].filter(Boolean).join("");
    }
}

const updateBuilder = new UpdateBuilder().tables("voiture").sets("Toyota").build()
console.log("🚀 ~ selectBuilder:", updateBuilder)