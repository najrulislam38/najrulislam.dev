export interface ITechnologies {
  frontend: string[];
  backend?: string[];
  database?: string[];
  tools?: string[];
}

export interface IProject {
  _id?: string;
  title: string;
  slug?: string;
  description: string;
  detailedDescription?: string;
  thumbnail?: string;
  images?: string[];
  startDate?: Date;
  endDate?: Date;
  status: "PLANNING" | "IN_PROGRESS" | "COMPLETED";
  priority?: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";
  tags?: string[];
  technologies?: ITechnologies;
  repositoryUrl?: { frontend?: string; backend?: string };
  liveUrl?: { frontend?: string; backend?: string };
  projectType: "Full Stack" | "Frontend";
  budget?: number;
  spent?: number;
  client?: string;
  attachments?: string[];
  isActive?: boolean;
  views: number;
  features: string[];
  challenges: string[];
  futurePlan?: string[];
  deleteImages?: string[];
}

// export interface IProject {
//   deleteImages: string[];
//   _id: string;
//   title: string;
//   description: string;
//   detailedDescription: string;
//   thumbnail: string;
//   images: string[];
//   startDate: string; // ISO string
//   endDate: string; // ISO string
//   status: "IN_PROGRESS" | "COMPLETED" | "PENDING" | "CANCELLED"; // or customize more statuses
//   priority: "LOW" | "MEDIUM" | "HIGH" | "URGENT";
//   tags: string[];

//   technologies: {
//     frontend: string[];
//     backend: string[];
//     database: string[];
//     tools: string[];
//   };

//   repositoryUrl: {
//     frontend?: string;
//     backend?: string;
//   };

//   liveUrl: {
//     frontend?: string;
//     backend?: string;
//   };

//   projectType: string;

//   owner: {
//     _id: string;
//     name: string;
//     age?: number;
//     email: string;
//     picture?: string;
//   };

//   budget: number;
//   spent: number;
//   client: string;

//   attachments: string[];

//   isActive: boolean;
//   views: number;

//   features: string[];
//   challenges: string[];
//   futurePlan: string[];

//   createdAt: string;
//   updatedAt: string;
//   slug: string;
// }
