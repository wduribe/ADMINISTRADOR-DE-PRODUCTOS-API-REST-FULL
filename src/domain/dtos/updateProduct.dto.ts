




export class UpdateProductDto {

    constructor(
        public readonly id: string,
        public readonly name: string,
        public readonly price: number,
        public readonly availability: boolean,
        
    ) { }

    static create(object: { [key: string]: any }): [string?, UpdateProductDto?] {
        const { id, name, price, availability } = object;

        if (!Number(id) || !id) return ['Invalid product id'];
        if (!name) return ['Name is required'];
        if (Number(name)) return ['Invalid name'];
        if (!price) return ['Price is required'];
        if (typeof price !== 'number') return ['Price must be a number']
        if(typeof availability !== 'boolean') return ['Availability must be boolean']

        return [undefined, new UpdateProductDto(id, name, price, availability)];

    }

}