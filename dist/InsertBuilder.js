"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const BaseQuery_1 = require("./BaseQuery");
class InsertBuilder extends BaseQuery_1.BaseQuery {
    constructor() {
        super(...arguments);
        this.intoQuery = "";
        this.valuesQuery = "";
    }
    into(table) {
        this.intoQuery = `INSERT INTO ${table}`;
        return this;
    }
    values(value) {
        this.valuesQuery = `VALUES ${value};`;
        return this;
    }
    build() {
        return `${this.intoQuery} ${this.valuesQuery}`;
    }
}
const intoBuilder = new InsertBuilder().into("users").values(["John", "BOB"]).build();
console.log("🚀 ~ intoBuilder:", intoBuilder);
//# sourceMappingURL=InsertBuilder.js.map