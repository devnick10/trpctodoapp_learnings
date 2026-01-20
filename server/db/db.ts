import mongoose, { Schema, model, models, Model, Document } from "mongoose";

export async function connectDb() {
  mongoose.connection.on('connected', () => console.log('Database connected'));
  mongoose.connection.on('open', () => console.log('connection open'));
  mongoose.connection.on('disconnected', () => console.log('Databse disconnected'));
  mongoose.connection.on('close', () => console.log('connection close'));
  const db = await mongoose.connect("mongodb://localhost:27017", { dbName: "trpctodo" });
}

//User
export interface IUser extends Document {
  email: string;
  password: string;
}

const userSchema = new Schema<IUser>({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
});

export const User: Model<IUser> =
  models.User || model<IUser>("User", userSchema);

// TODO
export interface ITodo extends Document {
  title: string;
  userId: mongoose.Types.ObjectId;
}

const todoSchema = new Schema<ITodo>({
  title: { type: String, required: true },
  userId: { type: Schema.Types.ObjectId, ref: "User" },
});

export const Todo: Model<ITodo> =
  models.Todo || model<ITodo>("Todo", todoSchema);
