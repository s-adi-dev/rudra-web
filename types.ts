export enum ProjectType {
  RESIDENTIAL = 'Residential',
  COMMERCIAL = 'Commercial',
  TOWNSHIP = 'Township',
}

export enum ProjectStatus {
  ONGOING = 'Ongoing',
  COMPLETED = 'Completed',
  LAUNCHING_SOON = 'Launching Soon',
}

export interface Project {
  id: string;
  title: string;
  location: string;
  type: ProjectType;
  status: ProjectStatus;
  priceStart: string;
  coverImage?: string;
  image: string;
  images?: string[];
  imageFolderUrl?: string;
  imageAlt?: string;
  description: string;
  seoTitle?: string;
  seoDescription?: string;
  bhk?: string[];
  bhkPricing?: {
    [key: string]: string;
  };
  projectDetails?: {
    reraNumber?: string;
    plotArea?: string;
    elevation?: string;
    stageOfConstruction?: string;
  };
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}
