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
export interface BlogCardProps {
  blog: IBlog;
  showReadMore?: boolean;
}

export interface BlogDetailsProps {
  params: {
    id: string;
  };
}
export interface BlogPageProps {
  isHomePage?: boolean;
}
