import { Types } from "mongoose";

export interface IPersonalInfo {
  fullname: string;
  email: string;
  mobile: string;
  location: string;
  linkedIn?: string;
  github?: string;
  portfolio?: string;
}

export interface IWorkExperience {
  company: string;
  position: string;
  startDate: string;
  endDate?: string;
  description?: string;
}

export interface IProject {
  title: string;
  description: string;
  githubUrl?: string;
  techStack: string[];
  liveUrl?: string;
}

export interface IEducation {
  institute: string;
  degree: string;
  startDate: string;
  endDate?: string;
}


export interface IResume {
    _id: string;
    userId: Types.ObjectId;
    title: string;
    summary: string;
    personalInfo: IPersonalInfo;
    workExperiences?: IWorkExperience[];
    projects: IProject[];
    skills: string[];
    education: IEducation[];
    certifications: string[];
    createdAt?: Date;
    updatedAt?: Date;
}
