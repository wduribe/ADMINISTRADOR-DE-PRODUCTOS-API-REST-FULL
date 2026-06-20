import { ProductModel } from "../../db/postgres/models/Product.model";
import { ProductDto } from "../../domain/dtos/product.dto";
import { UpdateProductDto } from "../../domain/dtos/updateProduct.dto";
import { HttpError } from "../../domain/error/httpError";


export class ProductService {

    constructor() { }

    async createProduct(productDto: ProductDto) {

        try {

            const { name, price, availability } = productDto;
            await ProductModel.create({ name, price, availability });

            return 'Product created with successfully';

        } catch (error) {
            throw error;
        }

    }

    async getProducts() {
        try {

            const products = await ProductModel.findAll({
                attributes: { exclude: ['createdAt', 'updatedAt'] },
                order: [['id', 'ASC']]
            });

            return products;

        } catch (error) {
            throw error;
        }
    }

    async getProductById(id: string) {
        try {

            const product = await ProductModel.findByPk(id, {
                attributes: { exclude: ['createdAt', 'updatedAt'] },
            });
            if (!product) throw new HttpError({ status: 404, message: 'Product not found' });

            return product;

        } catch (error) {
            throw error;
        }
    }


    async updateProduct(updateProductDto: UpdateProductDto) {

        const { id, name, price, availability } = updateProductDto;

        try {

            const product = await ProductModel.findByPk(id);
            if (!product) throw new HttpError({ status: 404, message: 'Product not found' });

            await product.update({ name, price, availability });
            await product.save();

            return 'Successfully updated product';

        } catch (error) {
            throw error;
        }
    }

    async updateAvailablity(id: string) {
        try {

            const product = await ProductModel.findByPk(id);
            if (!product) throw new HttpError({ status: 404, message: 'Product not found' });

            product.availability = !product.dataValues.availability;
            await product.save();

            return 'Successfully updated availability product';

        } catch (error) {
            throw error;
        }

    }


    async deleteProduct(id: string) {

        try {
            const product = await ProductModel.findByPk(id);
            if (!product) throw new HttpError({ status: 404, message: 'Product not found' });

            await product.destroy();

            return 'Product deleted with successfully';
        } catch (error) {
            throw error;
        }
    }

}