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
export interface ProjectDetailsProps {
  params: {
    id: string;
  };
}
