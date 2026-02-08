import logger from "../utils/logger.js";
import { CustomErrorHandler } from "../utils/custom-error-handler.js";
import { Category, Product } from "../model/association.js";
import { getPagination } from "../utils/pagination.js";
import { Op } from "sequelize";
Category.sync({ force: false });
// create category
export const createCategory = async (req, res, next) => {
    try {
        const { title } = req.body;
        const exists = await Category.findOne({
            where: {
                title: title,
            },
        });
        if (exists) {
            throw CustomErrorHandler.AlreadyExist("category already exists");
        }
        if (!req.file) {
            throw CustomErrorHandler.BadRequest("image file is required");
        }
        const path = "/upload/images/" + req.file.filename;
        const adminId = req.user.id;
        await Category.create({ title, imageUrl: path, adminId });
        res.status(201).json({ message: "category created" });
    }
    catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        logger.error("Create category error:" + message);
        next(error);
    }
};
/// get all categories
export const getAllCategories = async (req, res, next) => {
    try {
        const categories = await Category.findAll();
        res.status(200).json(categories);
    }
    catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        logger.error("Get all categories error:" + message);
        next(error);
    }
};
/// get one category
export const getOneCategory = async (req, res, next) => {
    try {
        const { id } = req.params;
        const newID = Number(id);
        if (isNaN(newID)) {
            throw CustomErrorHandler.BadRequest("Invalid category id");
        }
        const category = await Category.findByPk(newID);
        if (!category) {
            throw CustomErrorHandler.NotFound("category not found");
        }
        const { page, limit, offset } = getPagination(req);
        const search = req.query.search?.trim() || "";
        let whereClause = {
            categoryId: newID,
        };
        if (search) {
            whereClause[Op.or] = [
                { title: { [Op.iLike]: `%${search}%` } },
                { description: { [Op.iLike]: `%${search}%` } },
            ];
        }
        const { count, rows: products } = await Product.findAndCountAll({
            where: whereClause,
            offset,
            limit,
            order: [["createdAt", "DESC"]],
        });
        const totalPage = Math.ceil(count / limit);
        res.status(200).json({
            category: {
                id: category.id,
                name: category.title,
            },
            totalPage,
            currentPage: page,
            totalItems: count,
            prev: page > 1 ? { page: page - 1, limit } : null,
            next: totalPage > page ? { page: page + 1, limit } : null,
            data: products,
        });
    }
    catch (error) {
        logger.error("Get category by id error: " + error.message);
        next(error);
    }
};
/// update category
export const updateCategory = async (req, res, next) => {
    try {
        const { id } = req.params;
        const newID = Number(id);
        const category = await Category.findByPk(newID);
        if (!category) {
            throw CustomErrorHandler.NotFound("category not found");
        }
        const { title } = req.body;
        if (!req.file) {
            throw CustomErrorHandler.BadRequest("image file is required");
        }
        const path = "/upload/images/" + req.file.filename;
        await category.update({ title, imageUrl: path });
        res.status(200).json({ message: "category updated" });
    }
    catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        logger.error("Update category error:" + message);
        next(error);
    }
};
// delete category
export const deleteCategory = async (req, res, next) => {
    try {
        const { id } = req.params;
        const newID = Number(id);
        const category = await Category.findByPk(newID);
        if (!category) {
            throw CustomErrorHandler.NotFound("category not found");
        }
        await category.destroy();
        logger.info(`Category deleted: id=${id}`);
        res.status(200).json({ message: "category deleted" });
    }
    catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        logger.error("Delete category error:" + message);
        next(error);
    }
};
//# sourceMappingURL=category.ctr.js.map