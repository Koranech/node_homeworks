import { ApiError } from "../errors/api-error";
import { IUser } from "../interfaces/user.interface";
import { userRepository } from "../repositories/user.repository";

class UserService {
  public async getList(): Promise<IUser[]> {
    return await userRepository.getList();
  }

  public async create(dto: Partial<IUser>): Promise<IUser> {
    if (
      !dto.name ||
      typeof dto.name !== "string" ||
      dto.name.trim().length < 3
    ) {
      throw new ApiError("name обов'язковий і мінімум 3 символи", 400);
    }
    if (
      !dto.email ||
      typeof dto.email !== "string" ||
      !dto.email.includes("@")
    ) {
      throw new ApiError("email обов'язковий і має бути валідним", 400);
    }
    if (
      !dto.password ||
      typeof dto.password !== "string" ||
      dto.password.length < 6
    ) {
      throw new ApiError("password обов'язковий і мінімум 6 символів", 400);
    }
    if (
      dto.age === undefined ||
      dto.age === null ||
      typeof dto.age !== "number" ||
      dto.age < 0
    ) {
      throw new ApiError("age обов'язковий і >= 0", 400);
    }
    if (
      dto.phone !== undefined &&
      (typeof dto.phone !== "string" || dto.phone.trim().length < 5)
    ) {
      throw new ApiError("phone має бути рядком мінімум 5 символів", 400);
    }
    return await userRepository.create(dto);
  }

  public async getById(userId: string): Promise<IUser> {
    const user = await userRepository.getById(userId);
    if (!user) {
      throw new ApiError("Такого юзера не існує", 404);
    }
    return user;
  }

  public async updateById(userId: string, dto: IUser): Promise<IUser> {
    if (
      !dto.name ||
      typeof dto.name !== "string" ||
      dto.name.trim().length < 3
    ) {
      throw new ApiError("name обов'язковий і мінімум 3 символи", 400);
    }
    if (
      dto.age === undefined ||
      dto.age === null ||
      typeof dto.age !== "number" ||
      dto.age < 0
    ) {
      throw new ApiError("age обов'язковий і >= 0", 400);
    }
    if (
      dto.email !== undefined &&
      (typeof dto.email !== "string" || !dto.email.includes("@"))
    ) {
      throw new ApiError("email має бути валідним", 400);
    }
    if (
      dto.password !== undefined &&
      (typeof dto.password !== "string" || dto.password.length < 6)
    ) {
      throw new ApiError("password мінімум 6 символів", 400);
    }
    if (
      dto.phone !== undefined &&
      (typeof dto.phone !== "string" || dto.phone.trim().length < 5)
    ) {
      throw new ApiError("phone має бути рядком мінімум 5 символів", 400);
    }
    const updatedUser = await userRepository.updateById(userId, dto);
    if (!updatedUser) {
      throw new ApiError("Такого юзера не існує", 404);
    }
    return updatedUser;
  }

  public async deleteById(userId: string, dto: IUser): Promise<IUser> {
    const deletedUser = await userRepository.deleteById(userId);
    if (!deletedUser) {
      throw new ApiError("Такого юзера не існує", 404);
    }
    return dto;
  }
}

export const userService = new UserService();
