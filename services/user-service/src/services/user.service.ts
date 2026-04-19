import { publishUserCreatedEvent } from "@/message_broker/event-publisher";
import {
  userRepository,
  UserRepository,
} from "@/repositories/user.repositories";
import { createUserInput, User } from "@/types/user.types";
import { AuthUserRegisteredPayload, HttpError } from "@chatapp/common";
import { UniqueConstraintError } from "sequelize";

class UserService {
  constructor(private readonly repository: UserRepository) {}

  async syncFromAuthUser(payload: AuthUserRegisteredPayload): Promise<User> {
    const user = await this.repository.upsertFromAuthEvent(payload);

    // publish user created event to message broker for chat-service to consume and create corresponding user profile
    publishUserCreatedEvent({
      id: user.id,
      email: user.email,
      displayName: user.displayName,
    });

    return user;
  }

  async createuser(input: createUserInput): Promise<User> {
    try {
      const user = await this.repository.create(input);

      // publish user created event to message broker for chat-service to consume and create corresponding user profile
      publishUserCreatedEvent({
        id: user.id,
        email: user.email,
        displayName: user.displayName,
      });

      return user;
    } catch (error) {
      if (error instanceof UniqueConstraintError) {
        throw new HttpError(409, "User already exists");
      }
      throw error;
    }
  }

  async getAllUsers(): Promise<User[]> {
    return this.repository.findAll();
  }

  async getUserById(id: string): Promise<User> {
    const user = await this.repository.findById(id);
    if (!user) {
      throw new HttpError(404, "User not found");
    }
    return user;
  }

  async searchUsers(params: {
    query: string;
    limit?: number;
    excludeIds?: string[];
  }): Promise<User[]> {
    const query = params.query.trim();
    if (query.length === 0) {
      return [];
    }

    return this.repository.searchByQuery(query, {
      limit: params.limit,
      excludeIds: params.excludeIds,
    });
  }
}

export const userService = new UserService(userRepository);
