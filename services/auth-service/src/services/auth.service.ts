import { sequelize } from "@/db/sequelize";
import { publishUserRegistered } from "@/message_broker/event-publishing";
import { RefreshToken, UserCredentials } from "@/models";
import {
  AuthResponse,
  AuthTokens,
  LoginInput,
  RegisterInput,
} from "@/types/auth.types";
import { logger } from "@/utils/logger";
import {
  hashPassword,
  signAccessToken,
  signRefreshToken,
  verifyPassword,
  verifyRefreshToken,
} from "@/utils/token";
import { HttpError } from "@chatapp/common";
import { Op, Transaction } from "sequelize";

const REFRESH_TOKEN_TTL_DAYS = 30;

export const register = async (input: RegisterInput): Promise<AuthResponse> => {
  const existing = await UserCredentials.findOne({
    where: {
      email: { [Op.eq]: input.email },
    },
  });

  if (existing) {
    throw new HttpError(409, "User with email already exists");
  }

  const transaction = await sequelize.transaction();

  try {
    const passwordHash = await hashPassword(input.password);

    const user = await UserCredentials.create(
      {
        email: input.email,
        displayName: input.displayName,
        password: passwordHash,
      },
      {
        transaction,
      },
    );
    const refreshTokenRecord = await createRefreshToken(user.id, transaction);

    await transaction.commit();

    const accessToken = signAccessToken({ sub: user.id, email: user.email });
    const refreshToken = signRefreshToken({
      sub: user.id,
      tokenId: refreshTokenRecord.tokenId,
    });

    const userData = {
      id: user.id,
      email: user.email,
      displayName: user.displayName,
    };

    publishUserRegistered(userData);

    return {
      accessToken,
      refreshToken,
      user: userData,
    };
  } catch (error) {
    await transaction.rollback();
    throw error;
  }
};

export const login = async (input: LoginInput): Promise<AuthTokens> => {
  const user = await UserCredentials.findOne({
    where: {
      email: { [Op.eq]: input.email },
    },
  });

  if (!user) {
    throw new HttpError(401, "Invalid Credentials");
  }
  const valid = await verifyPassword(input.password, user.passwordHash);
  if (!valid) {
    throw new HttpError(401, "Invalid Credentials");
  }

  const refreshTokenRecord = await createRefreshToken(user.id);
  const accessToken = await signAccessToken({
    sub: user.id,
    email: user.email,
  });

  const refreshToken = await signRefreshToken({
    sub: user.id,
    tokenId: refreshTokenRecord.tokenId,
  });

  return {
    accessToken,
    refreshToken,
  };
};

// frontend calls refresh endpoint only if access token is expired. If expired then refresh token is destroyed and create new access and refresh token, so there is no automatic logout for user.
export const refreshTokens = async (token: string): Promise<AuthTokens> => {
  const payload = await verifyRefreshToken(token);
  const tokenRecord = await RefreshToken.findOne({
    where: {
      tokenId: payload.tokenId,
      userId: payload.sub,
    },
  });

  if (!tokenRecord) {
    throw new HttpError(401, "Invalid refresh token");
  }

  if (tokenRecord.expiresAt.getTime() < Date.now()) {
    await tokenRecord.destroy();
    throw new HttpError(401, "Refresh token has expired");
  }

  // destory the old refresh token if access token is expired and refresh token is still valid
  await tokenRecord.destroy();

  // checking if user id matches with tokens user id(sub) or not
  const user = await UserCredentials.findByPk(payload.sub);

  if (!user) {
    logger.warn({ userId: payload.sub }, "User missing for refresh token");
    throw new HttpError(401, "Invalid refresh token");
  }

  const newTokenRecord = await createRefreshToken(user.id);

  const accessToken = signAccessToken({ sub: user.id, email: user.email });
  const refreshToken = signRefreshToken({
    sub: user.id,
    tokenId: newTokenRecord.tokenId,
  });

  return {
    accessToken,
    refreshToken,
  };
};

export const revokeRefreshToken = async (userId: string) => {
  await RefreshToken.destroy({
    where: { userId },
  });
};

const createRefreshToken = async (
  userId: string,
  transaction?: Transaction,
) => {
  const expiresAt = new Date();
  expiresAt.setDate(expiresAt.getDate() + REFRESH_TOKEN_TTL_DAYS);

  const tokenId = crypto.randomUUID();

  const record = RefreshToken.create(
    {
      userId,
      tokenId,
      expiresAt,
    },
    {
      transaction,
    },
  );

  return record;
};
