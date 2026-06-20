import { Router, Request, Response } from 'express';
import { ProductRoutes } from '../product/routes';



export class AppRoutes {

    static get routes(): Router {

        const routes = Router();

        //Products Routes
        routes.use('/product', ProductRoutes.routes);

        return routes;

    }


}