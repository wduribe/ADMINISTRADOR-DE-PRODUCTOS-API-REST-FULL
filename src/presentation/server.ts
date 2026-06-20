import express, { Router } from 'express';
import cors from 'cors';
import { corsOptions } from '../config/cors.adapter';


interface Options {
    port: number,
}

export class Server {

    private readonly app = express();
    private readonly port: number;

    constructor({ port }: Options) {
        this.port = port;
        this.config();
    }

    config() {
        this.app.use(express.json());
        this.app.use(cors(corsOptions));
    }

    setRoutes(routes: Router) {
        this.app.use('/api', routes);
    }

    start() {
        this.app.listen(this.port, () => {
            console.log(`🚀 Server is running on http://localhost:${this.port}`);
        });
    }

}