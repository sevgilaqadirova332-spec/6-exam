import Joi from "joi";
/// create category
export const CreateCategoryValidator = async (data) => Joi.object({
    title: Joi.string().trim().min(2).max(30).required(),
}).validate(data, { abortEarly: false });
// update category
export const UpdateCategoryValidator = async (data) => Joi.object({
    title: Joi.string().trim().min(2).max(30).optional(),
    imageUrl: Joi.string().trim().optional(),
}).validate(data, { abortEarly: false });
//# sourceMappingURL=category.validation.js.map