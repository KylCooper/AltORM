"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const BaseQuery_1 = require("./BaseQuery");
class DeleteBuilder extends BaseQuery_1.BaseQuery {
    constructor() {
        super(...arguments);
        this.fromQuery = "";
        this.whereQuery = "";
    }
    froms(table) {
        this.fromQuery = `FROM ${table}`;
        return this;
    }
    wheres(where) {
        this.whereQuery = `VALUES ${where};`;
        return this;
    }
    build() {
        return `${this.fromQuery} ${this.whereQuery} ;`;
    }
}
const deleteBuilder = new DeleteBuilder().froms("users").wheres(["John", "BOB"]).build();
console.log("🚀 ~ intoBuilder:", deleteBuilder);
//# sourceMappingURL=DeleteBuilder.js.map