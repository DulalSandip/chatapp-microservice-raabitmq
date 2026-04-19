import { DataTypes, Model, UUIDV4 } from "sequelize";
import { sequelize } from "@/db/sequelize";

export class UserModel extends Model {
  declare id: string;
  declare email: string;
  declare displayName: string;
}

UserModel.init(
  {
    id: {
      type: DataTypes.UUID,
      primaryKey: true,
      allowNull: false,
      defaultValue: UUIDV4,
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: {
        isEmail: true,
      },
    },

    displayName: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  },
  {
    sequelize,
    timestamps: true,
    tableName: "user",
  },
);
