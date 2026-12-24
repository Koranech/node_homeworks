import { Router } from "express";

import { userController } from "../controllers/user.controller";
import { commonMiddleware } from "../middlewares/common.middleware";
import { UserValidator } from "../validators/user.validator";

const router = Router();

router.get(
  "/",
  commonMiddleware.isQueryValid(UserValidator.query),
  userController.getList,
);

router.post(
  "/",
  commonMiddleware.isBodyValid(UserValidator.create),
  userController.create,
);

router.get(
  "/:userId",
  commonMiddleware.isValid("userId"),
  commonMiddleware.isParamsValid(UserValidator.userIdParam),
  userController.getById,
);

router.put(
  "/:userId",
  commonMiddleware.isValid("userId"),
  commonMiddleware.isParamsValid(UserValidator.userIdParam),
  commonMiddleware.isBodyValid(UserValidator.update),
  userController.update,
);

router.delete(
  "/:userId",
  commonMiddleware.isValid("userId"),
  commonMiddleware.isParamsValid(UserValidator.userIdParam),
  userController.delete,
);

export const userRouter = router;
