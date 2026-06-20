import { Router } from "express";
import { ProductController } from "./controller";
import { ProductService } from "./service";


export class ProductRoutes {


    static get routes(): Router {

        const routes = Router();

        const productService = new ProductService();
        const productController = new ProductController(productService);

        routes.post('/', productController.createProduct);
        routes.get('/', productController.getProducts);
        routes.get('/:id', productController.getProductById);
        routes.put('/:id', productController.updateProduct);
        routes.patch('/:id', productController.updateAvailablity);
        routes.delete('/:id', productController.deleteProduct);
        

        return routes;

    }


}