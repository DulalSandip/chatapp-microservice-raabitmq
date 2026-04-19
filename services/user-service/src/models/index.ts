import { sequelize } from "@/db/sequelize";

export * from "@/db/sequelize";
export * from "@/models/user.model";

export const initModels = async () => {
  await sequelize.sync();
};
