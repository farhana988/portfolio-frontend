export interface IProjects {
  id: number;
  name: string;
  thumbnail: string;
  technologies: string[];
  features: string[];
  description: string;
  liveLink: string;
  githubLink: string;
  challenges: string[];
  futurePlans?: string[];
  createdAt: string;
  updatedAt: string;
}
export interface ProjectCardProps {
  project: IProjects;
}
export interface ProjectFormInput {
  id: number;
  name: string;
  thumbnail: string;
  description: string;
  liveLink: string;
  githubLink: string;
  technologies: string;
  features: string;
  challenges: string;
  createdAt: string;
  updatedAt: string;
}

export interface ProjectFormProps {
  project?: IProjects;
  onSuccess?: (project: IProjects) => void;
}
