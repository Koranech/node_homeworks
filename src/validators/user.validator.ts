import Joi from "joi";

import { RoleEnum } from "../enums/role.enum";

export class UserValidator {
  public static create = Joi.object({
    name: Joi.string().min(3).required(),
    email: Joi.string().email().required(),
    password: Joi.string().min(6).required(),
    age: Joi.number().min(0).required(),
    phone: Joi.string().optional(),
    role: Joi.string()
      .valid(...Object.values(RoleEnum))
      .optional(),
  });

  public static update = Joi.object({
    name: Joi.string().min(3),
    email: Joi.string().email(),
    password: Joi.string().min(6),
    age: Joi.number().min(0),
    phone: Joi.string().allow("", null),
    role: Joi.string().valid(...Object.values(RoleEnum)),
  }).min(1);

  public static userIdParam = Joi.object({
    userId: Joi.string().hex().length(24).required(),
  });

  public static query = Joi.object({
    role: Joi.string().valid(...Object.values(RoleEnum)),
    isVerified: Joi.boolean(),
  });
}
