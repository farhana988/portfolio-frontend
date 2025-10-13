import { IUser } from "./user.interface";

export interface IBlog {
  id: number;
  title: string;
  description: string;
  thumbnail: string;
  admin: IUser;
  adminId: number;
  createdAt: string;
  updatedAt: string;
}
export interface BlogCardProps {
  blog: IBlog;
  showReadMore?: boolean;
  isDetailsPage?: boolean;
  isAdminInfo?: boolean;
}

export interface BlogPageProps {
  isHomePage?: boolean;
}
export interface BlogFormProps {
  blog?: IBlog;
  onSuccess?: (blog: IBlog) => void;
}
