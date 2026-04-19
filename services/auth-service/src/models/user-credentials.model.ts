import { DataTypes, Model, type Optional } from "sequelize";
import { sequelize } from "@/db/sequelize";

export class UserCredentials extends Model {
  declare id: string;
  declare email: string;
  declare displayName: string;
  declare passwordHash: string;
}

UserCredentials.init(
  {
    id: {
      type: DataTypes.UUID,
      primaryKey: true,
      defaultValue: DataTypes.UUIDV4,
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: { isEmail: true },
    },
    passwordHash: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    displayName: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  },
  {
    sequelize,
    tableName: "user_credentials",
    timestamps: true, //auto adds createdAt and updatedAt
  },
);
