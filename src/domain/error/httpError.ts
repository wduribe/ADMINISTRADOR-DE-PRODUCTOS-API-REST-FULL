


interface Options {
    status: number;
    message: string;
}


export class HttpError extends Error {

    public status: number;

    constructor({ status, message }: Options) {

        super(message);
        this.status = status;

        Object.setPrototypeOf(this, HttpError.prototype);

    }

}