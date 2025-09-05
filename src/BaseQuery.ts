interface IQueryBuilder {
    build(): string;
}

export abstract class BaseQuery implements IQueryBuilder {

    protected setTable(): this {
        return this;
    }

    // abstract formatValue(): string;

   abstract build(): string;

}
