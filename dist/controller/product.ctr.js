import logger from "../utils/logger.js";
import { CustomErrorHandler } from "../utils/custom-error-handler.js";
import { Product } from "../model/association.js";
import { Op } from "sequelize";
import { getPagination } from "../utils/pagination.js";
Product.sync({ force: false });
// create product
export const createProduct = async (req, res, next) => {
    try {
        const { title, price, quantity, description, categoryId } = req.body;
        const adminId = req.user.id;
        const files = req.files;
        const exists = await Product.findOne({
            where: {
                title: title,
            },
        });
        if (exists) {
            throw CustomErrorHandler.AlreadyExist("product already exists");
        }
        if (!files || !files["image"]?.length) {
            throw CustomErrorHandler.BadRequest("at least one image is needed");
        }
        const imageOneUrl = "/upload/images/" + files["image"][0]?.filename;
        const imageTwoUrl = files["image_two"]?.[0]?.filename
            ? "/upload/images/" + files["image_two"][0].filename
            : null;
        const imageThreeUrl = files["image_three"]?.[0]?.filename
            ? "/upload/images/" + files["image_three"][0].filename
            : null;
        const imageFourUrl = files["image_four"]?.[0]?.filename
            ? "/upload/images/" + files["image_four"][0].filename
            : null;
        await Product.create({
            title,
            price,
            quantity,
            description,
            categoryId,
            adminId,
            imageOneUrl,
            imageTwoUrl,
            imageThreeUrl,
            imageFourUrl,
        });
        res.status(201).json({
            message: "product created",
        });
    }
    catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        logger.error("Create product error:" + message);
        next(error);
    }
};
// get all products
export const getAllProducts = async (req, res, next) => {
    try {
        const { page, limit, offset } = getPagination(req);
        const search = req.query.search?.trim() || "";
        let whereClause = {};
        if (search) {
            whereClause = {
                [Op.or]: [
                    { title: { [Op.iLike]: `%${search}%` } },
                    { description: { [Op.iLike]: `%${search}%` } },
                ],
            };
        }
        const { count, rows: products } = await Product.findAndCountAll({
            where: whereClause,
            offset,
            limit,
            order: [["createdAt", "DESC"]],
        });
        const totalPage = Math.ceil(count / limit);
        res.status(200).json({
            totalPage,
            currentPage: page,
            totalItems: count,
            prev: page > 1 ? { page: page - 1, limit } : null,
            next: totalPage > page ? { page: page + 1, limit } : null,
            data: products,
        });
    }
    catch (error) {
        logger.error("Get all products error: " + error.message);
        next(error);
    }
};
// get one products
export const getOneProduct = async (req, res, next) => {
    try {
        const { id } = req.params;
        const newID = Number(id);
        const product = await Product.findByPk(newID);
        if (!product) {
            throw CustomErrorHandler.NotFound("product not found");
        }
        res.status(200).json(product);
    }
    catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        logger.error("Get product by id error:" + message);
        next(error);
    }
};
// update product
export const updateProduct = async (req, res, next) => {
    try {
        const { id } = req.params;
        const newID = Number(id);
        const product = await Product.findByPk(newID);
        if (!product) {
            throw CustomErrorHandler.NotFound("product not found");
        }
        const { title, price, quantity, description, categoryId } = req.body;
        const files = req.files;
        const imageOneUrl = files?.["image"]?.[0]?.filename
            ? "/upload/images/" + files["image"][0].filename
            : product.imageOneUrl;
        const imageTwoUrl = files?.["image_two"]?.[0]?.filename
            ? "/upload/images/" + files["image_two"][0].filename
            : product.imageTwoUrl;
        const imageThreeUrl = files?.["image_three"]?.[0]?.filename
            ? "/upload/images/" + files["image_three"][0].filename
            : product.imageThreeUrl;
        const imageFourUrl = files?.["image_four"]?.[0]?.filename
            ? "/upload/images/" + files["image_four"][0].filename
            : product.imageFourUrl;
        await product.update({
            title,
            price,
            quantity,
            description,
            categoryId,
            imageOneUrl,
            imageTwoUrl,
            imageThreeUrl,
            imageFourUrl,
        });
        res.status(200).json({
            message: "product updated",
        });
    }
    catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        logger.error("Update product error:" + message);
        next(error);
    }
};
// delete product
export const deleteProduct = async (req, res, next) => {
    try {
        const { id } = req.params;
        const newID = Number(id);
        const product = await Product.findByPk(newID);
        if (!product) {
            throw CustomErrorHandler.NotFound("product not found");
        }
        await product.destroy();
        logger.info(`Product deleted: id=${id}`);
        res.status(200).json({ message: "product deleted" });
    }
    catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        logger.error("Delete product error:" + message);
        next(error);
    }
};
//# sourceMappingURL=product.ctr.js.map