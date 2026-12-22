import { ApiError } from "../errors/api-error";
import { IUser } from "../interfaces/user.interface";
import { userRepository } from "../repositories/user.repository";

class UserService {
  public async getList(): Promise<IUser[]> {
    return await userRepository.getList();
  }

  public async create(dto: Partial<IUser>): Promise<IUser> {
    if (!dto.name || typeof dto.name !== "string" || dto.name.length < 3) {
      throw new ApiError(
        "Ім'я повинно бути стрінгове, більше 3 символів і обов'язкове",
        400,
      );
    }
    if (
      dto.age === undefined ||
      dto.age === null ||
      typeof dto.age !== "number" ||
      dto.age < 0
    ) {
      throw new ApiError(
        "Вік повинен бути числовим, не менше 0 і обов'язковим",
        400,
      );
    }
    if (typeof dto.status !== "boolean") {
      throw new ApiError("Статус повинен бути boolean і обов'язковим", 400);
    }
    return await userRepository.create(dto);
  }

  public async getById(userId: number): Promise<IUser> {
    const user = await userRepository.getById(userId);
    if (!user) {
      throw new ApiError("Такого юзера не існує", 404);
    }
    return user;
  }

  public async update(userId: number, dto: Partial<IUser>): Promise<IUser> {
    const user = await userRepository.update(userId, dto);
    if (!user) {
      throw new ApiError("Такого юзера не існує", 404);
    }
    return user;
  }

  public async delete(userId: number): Promise<void> {
    const isDeleted = await userRepository.delete(userId);
    if (!isDeleted) {
      throw new ApiError("Такого юзера не існує", 404);
    }
  }
}

export const userService = new UserService();
