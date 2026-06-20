import { Request, Response } from 'express';
import { ProductDto } from '../../domain/dtos/product.dto';
import { ProductService } from './service';
import { HandleError } from '../../domain/error/handleError';
import { ValidateIdDto } from '../../domain/dtos/validateId.dto';
import { UpdateProductDto } from '../../domain/dtos/updateProduct.dto';


export class ProductController extends HandleError {

    constructor(
        private readonly productService: ProductService,
    ) {
        super();
    }

    createProduct = (req: Request, res: Response) => {

        const [error, productDto] = ProductDto.create(req.body);

        if (error) {
            return res.status(400).json({ error });
        }

        this.productService.createProduct(productDto)
            .then(response => res.json(response))
            .catch(err => this.setError(err, res));

    }

    getProducts = (req: Request, res: Response) => {

        this.productService.getProducts()
            .then(response => res.json(response))
            .catch(err => this.setError(err, res));

    }

    getProductById = (req: Request, res: Response) => {

        const { id } = req.params;

        const [error, validateIdDto] = ValidateIdDto.create(`${id}`);

        if (error) {
            return res.status(400).json({ error });
        }

        this.productService.getProductById(validateIdDto.id)
            .then(response => res.json(response))
            .catch(err => this.setError(err, res));

    }

    updateProduct = (req: Request, res: Response) => {

        const { id } = req.params;

        const [error, updateProductDto] = UpdateProductDto.create({
            id,
            ...req.body
        });

        console.log(error, updateProductDto)

        if (error) {
            return res.status(400).json({ error });
        }

        this.productService.updateProduct(updateProductDto)
            .then(response => res.json(response))
            .catch(err => this.setError(err, res));

    }


    updateAvailablity = (req: Request, res: Response) => {

        const { id } = req.params;

        const [error, validateIdDto] = ValidateIdDto.create(`${id}`);

        if (error) {
            return res.status(400).json({ error });
        }

        this.productService.updateAvailablity(validateIdDto.id)
            .then(response => res.json(response))
            .catch(err => this.setError(err, res));

    }

    deleteProduct = (req: Request, res: Response) => {

        const { id } = req.params;

        const [error, validateIdDto] = ValidateIdDto.create(`${id}`);

        if (error) {
            return res.status(400).json({ error });
        }

        this.productService.deleteProduct(validateIdDto.id)
            .then(response => res.json(response))
            .catch(err => this.setError(err, res));

    }

}