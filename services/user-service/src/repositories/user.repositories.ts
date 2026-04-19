import { UserModel } from "@/models";
import { createUserInput, User } from "@/types/user.types";
import { AuthUserRegisteredPayload } from "@chatapp/common";
import { Op, WhereOptions } from "sequelize";

const toDomainUser = (model: UserModel): User => ({
  id: model.id,
  email: model.email,
  displayName: model.displayName,
});

export class UserRepository {
  async findById(id: string): Promise<User | null> {
    const user = await UserModel.findByPk(id);
    return user ? toDomainUser(user) : null;
  }

  async findAll(): Promise<User[]> {
    const users = await UserModel.findAll({
      order: [["displayName", "ASC"]],
    });

    return users.map(toDomainUser);
  }

  async create(data: createUserInput): Promise<User> {
    const user = await UserModel.create(data as any);
    return toDomainUser(user);
  }

  async searchByQuery(
    query: string,
    options: { limit?: number; excludeIds?: string[] },
  ): Promise<User[]> {
    const where: WhereOptions = {
      [Op.or]: [
        { displayName: { [Op.iLike]: `%${query}%` } },
        { email: { [Op.iLike]: `%${query}%` } },
      ],
    };

    // if exceludeIds is present, not empty
    if (options.excludeIds && options.excludeIds.length > 0) {
      Object.assign(where, {
        [Op.and]: [{ id: { [Op.notIn]: options.excludeIds } }],
      });
    }

    const users = await UserModel.findAll({
      where,
      order: [["displayName", "ASC"]],
      limit: options.limit ?? 10,
    });

    return users.map(toDomainUser);
  }

  async upsertFromAuthEvent(payload: AuthUserRegisteredPayload): Promise<User> {
    //here, [user] return [userInstance, created], so to get first value user[0], we did [user]
    const [user] = await UserModel.upsert(
      {
        id: payload.id,
        email: payload.email,
        displayName: payload.displayName,
      },
      {
        returning: true,
      },
    );

    return toDomainUser(user);
  }
}

export const userRepository = new UserRepository();
