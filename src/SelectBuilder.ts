import { BaseQuery } from "./BaseQuery";

interface iSelectBuilder {

    froms(table: string): this;

    wheres(where: string[]): this;

    ordersBy(orderBy: string): this;

    limits(limit: string): this;
}


class SelectBuilder extends BaseQuery implements iSelectBuilder {
    private select: string =  "SELECT ";
    private field: string = "" ;
    private fromQuery: string = "";
    private whereQuery: string = "";
    private orderByQuery: string = "";
    private limitQuery: string = "";

    froms(table: string): this {
        this.fromQuery = `FROM ${table}`;
        return this;
    }

    wheres(where:string[]): this {
        this.whereQuery = `WHERE ${where}`;
        return this
    }

    ordersBy(orderBy:string): this {
        this.orderByQuery = `ORDER BY ${orderBy}`;
        return this
    }

   limits(limit: string): this {
        this.limitQuery = `LIMIT ${limit}`;
        return this
    }


    build(): string {
        return [this.select, this.field || "* ", this.fromQuery, this.whereQuery, this.orderByQuery, this.limitQuery].filter(Boolean).join("");
    }
    
}

const selectBuilder = new SelectBuilder().froms("voiture").build()
console.log("🚀 ~ selectBuilder:", selectBuilder)