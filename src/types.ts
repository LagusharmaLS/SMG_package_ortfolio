export type PackageType = 'standard' | 'pro';

export interface PackageDetail {
  id: PackageType;
  name: string;
  subtitle: string;
  colorTheme: 'gold' | 'blue';
  features: {
    website: boolean;
    application: boolean;
    software: boolean;
    maintenance: boolean;
  };
  devPaymentPercentage: number;
  maintenancePaymentPercentage?: number;
  description: string;
}

export interface Inquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  message: string;
  selectedPackage: PackageType;
  projectCost: number;
  teamSize: number;
  status: 'draft' | 'submitted' | 'reviewed';
  createdAt: string;
}

export interface PortfolioProject {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  tags: string[];
  client: string;
  packageType: PackageType;
}
