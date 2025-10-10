import { IUser } from "./user.interface";

export interface IBlog {
  id: number;
  title: string;
  description: string;
  admin: IUser;
  adminId: number;
  createdAt: string;
  updatedAt: string;
}
