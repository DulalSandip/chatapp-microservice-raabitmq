import { getMongoClient } from "@/clients-connection/mongo.client";
import { UserCreatedPayload } from "@chatapp/common/src/events/user-events";
import { ObjectId } from "mongodb";

const COLLECTION_NAME = "users";

const getCollection = async () => {
  const client = await getMongoClient();
  return client.db().collection(COLLECTION_NAME);
};

export const userRepository = {
  async upsertUser(payload: UserCreatedPayload) {
    const collection = await getCollection();

    await collection.updateOne(
      { _id: new ObjectId(payload.id) },
      {
        $set: {
          _id: new ObjectId(payload.id),
          email: payload.email,
          displayName: payload.displayName,
        },
      },
      {
        upsert: true,
      },
    );
  },

  async findUserById(id: string) {
    const collection = await getCollection();

    return await collection.findOne({ _id: new ObjectId(id) });
  },
};
