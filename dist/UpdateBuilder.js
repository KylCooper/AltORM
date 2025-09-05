"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const BaseQuery_1 = require("./BaseQuery");
class UpdateBuilder extends BaseQuery_1.BaseQuery {
    constructor() {
        super(...arguments);
        this.tableQuery = "";
        this.setQuery = "";
        this.whereQuery = "";
    }
    tables(table) {
        this.tableQuery = `UPDATE ${table} `;
        return this;
    }
    sets(set) {
        this.setQuery = `SET ${set}`;
        return this;
    }
    wheres(where) {
        this.whereQuery = `WHERE ${where}`;
        return this;
    }
    build() {
        return [this.tableQuery, this.setQuery, this.whereQuery, ";"].filter(Boolean).join("");
    }
}
const updateBuilder = new UpdateBuilder().tables("voiture").sets("Toyota").build();
console.log("🚀 ~ selectBuilder:", updateBuilder);
//# sourceMappingURL=UpdateBuilder.js.map