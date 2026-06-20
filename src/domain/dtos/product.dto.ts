

export class ProductDto {

    constructor(
        public readonly name: string,
        public readonly price: number,
        public readonly availability: number,
    ) { }

    static create(object: { [key: string]: any }): [string?, ProductDto?] {

        const { name, price, availability = true } = object;

        if (!name) return ['Name is required'];
        if (Number(name)) return ['Invalid name'];
        if (!price) return ['Price is required'];
        if (typeof price !== 'number') return ['Price must be a number']

        return [undefined, new ProductDto(name, price, availability)];

    }

}