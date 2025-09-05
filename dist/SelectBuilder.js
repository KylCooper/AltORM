"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const BaseQuery_1 = require("./BaseQuery");
class SelectBuilder extends BaseQuery_1.BaseQuery {
    constructor() {
        super(...arguments);
        this.select = "SELECT ";
        this.field = "";
        this.fromQuery = "";
        this.whereQuery = "";
        this.orderByQuery = "";
        this.limitQuery = "";
    }
    froms(table) {
        this.fromQuery = `FROM ${table}`;
        return this;
    }
    wheres(where) {
        this.whereQuery = `WHERE ${where}`;
        return this;
    }
    ordersBy(orderBy) {
        this.orderByQuery = `ORDER BY ${orderBy}`;
        return this;
    }
    limits(limit) {
        this.limitQuery = `LIMIT ${limit}`;
        return this;
    }
    build() {
        return [this.select, this.field || "* ", this.fromQuery, this.whereQuery, this.orderByQuery, this.limitQuery].filter(Boolean).join("");
    }
}
const selectBuilder = new SelectBuilder().froms("voiture").build();
console.log("🚀 ~ selectBuilder:", selectBuilder);
//# sourceMappingURL=SelectBuilder.js.map