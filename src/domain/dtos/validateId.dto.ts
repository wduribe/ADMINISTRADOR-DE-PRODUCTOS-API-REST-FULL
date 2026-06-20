




export class ValidateIdDto {

    constructor(
        public readonly id: string,
    ) { }

    static create(id: string): [string?, ValidateIdDto?] {

        if (!Number(id)) return ['Invalid product id'];

        return [undefined, new ValidateIdDto(id)];
    }

}