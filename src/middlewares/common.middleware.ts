import { NextFunction, Request, Response } from "express";
import Joi from "joi";
import { isObjectIdOrHexString } from "mongoose";

import { ApiError } from "../errors/api-error";

class CommonMiddleware {
  public isValid(key: string) {
    return (req: Request, res: Response, next: NextFunction) => {
      try {
        if (!isObjectIdOrHexString(req.params[key])) {
          throw new ApiError("Невірний ID", 400);
        }
        next();
      } catch (e) {
        next(e);
      }
    };
  }
  public isBodyValid(schema: Joi.ObjectSchema) {
    return (req: Request, _res: Response, next: NextFunction) => {
      const { error, value } = schema.validate(req.body);
      if (error) return next(new ApiError(error.message, 400));
      req.body = value;
      next();
    };
  }

  public isQueryValid(schema: Joi.ObjectSchema) {
    return (req: Request, _res: Response, next: NextFunction) => {
      const { error } = schema.validate(req.query);
      if (error) return next(new ApiError(error.message, 400));
      next();
    };
  }

  public isParamsValid(schema: Joi.ObjectSchema) {
    return (req: Request, _res: Response, next: NextFunction) => {
      const { error } = schema.validate(req.params);
      if (error) return next(new ApiError(error.message, 400));
      next();
    };
  }
}

export const commonMiddleware = new CommonMiddleware();
