import { 
  FileText, 
  Building2, 
  Search, 
  ShieldCheck, 
  Briefcase, 
  CreditCard, 
  Globe, 
  Truck, 
  Zap, 
  Users, 
  Heart, 
  ShoppingBag, 
  FileCheck, 
  Award, 
  Wind, 
  Hammer, 
  HardHat, 
  Scale, 
  BadgeCheck, 
  PenTool, 
  BarChart3, 
  Gavel, 
  UserCheck 
} from 'lucide-react';
import { ServiceCategory } from './types';

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: 'tax-compliance',
    title: 'Tax & Compliance',
    description: 'Expert tax planning and compliance services to keep your business records clean and updated.',
    services: [
      { id: 'gst-reg', title: 'GST Registration', description: 'Quick and hassle-free GST registration for your business.', icon: 'FileText' },
      { id: 'gst-filing', title: 'GST Return Filing', description: 'Timely filing of monthly/quarterly GST returns.', icon: 'BarChart3' },
      { id: 'itr-prep', title: 'ITR Preparation', description: 'Accurate Income Tax Return preparation for individuals and companies.', icon: 'Search' },
      { id: 'itr-refund', title: 'ITR Refund Processing', description: 'Assistance in tracking and securing your tax refunds.', icon: 'CreditCard' },
      { id: 'accounting', title: 'Accounting & Bookkeeping', description: 'Professional management of your daily financial transactions.', icon: 'PenTool' },
      { id: 'pf-esi', title: 'PF/ESI Registration', description: 'Compliance with employee provident fund and insurance norms.', icon: 'Users' }
    ]
  },
  {
    id: 'incorporation',
    title: 'Entity Registration',
    description: 'Start your business on the right foot with proper legal structure and registrations.',
    services: [
      { id: 'pvt-ltd', title: 'Private Limited Co.', description: 'Complete incorporation services for Pvt Ltd companies.', icon: 'Building2' },
      { id: 'llp-reg', title: 'LLP Registration', description: 'Register your Limited Liability Partnership efficiently.', icon: 'Briefcase' },
      { id: 'partnership', title: 'Partnership Registration', description: 'Formation and registration of partnership deeds.', icon: 'Users' },
      { id: 'ngo-trust', title: 'NGO, Society & Trust', description: 'Registration for non-profit and charitable organizations.', icon: 'Heart' },
      { id: 'msme-udyam', title: 'MSME (Udyam) Registration', description: 'Get registered under MSME to avail government benefits.', icon: 'BadgeCheck' },
      { id: 'proprietorship', title: 'Proprietorship Firm', description: 'Easiest way to start your business as a single owner.', icon: 'UserCheck' },
      { id: 'startup-india', title: 'Startup India', description: 'DPIIT recognition to unlock tax exemptions and benefits.', icon: 'Zap' },
      { id: 'brn-reg', title: 'BRN Registration', description: 'Business Registration Number for firms and establishments.', icon: 'FileCheck' }
    ]
  },
  {
    id: 'licenses',
    title: 'Licenses & Permits',
    description: 'Navigate regulatory requirements with our comprehensive licensing support.',
    services: [
      { id: 'fssai', title: 'FSSAI License', description: 'Mandatory license for any food-related business.', icon: 'ShoppingBag' },
      { id: 'iso', title: 'ISO Certification', description: 'Global quality management standards for your brand.', icon: 'Award' },
      { id: 'iec', title: 'Import-Export (IEC)', description: 'IEC code for businesses looking to trade globally.', icon: 'Globe' },
      { id: 'pasara', title: 'PASARA License', description: 'Legal permission for private security agencies.', icon: 'ShieldCheck' },
      { id: 'factory-pollution', title: 'Pollution & Factory', description: 'Environmental and industrial compliance permits.', icon: 'Wind' },
      { id: 'contractor-lic', title: 'PWD & Electrical', description: 'Contractor licenses for govt tenders and projects.', icon: 'HardHat' },
      { id: 'lei-code', title: 'LEI Code Registration', description: 'Legal Entity Identifier for international transactions.', icon: 'FileCheck' },
      { id: 'epr-lic', title: 'EPR License', description: 'Extended Producer Responsibility for electronic waste.', icon: 'Wind' },
      { id: 'lmpc-reg', title: 'LMPC Registration', description: 'Legal Metrology Packaged Commodities registration.', icon: 'ShieldCheck' },
      { id: 'shop-est', title: 'Shop & Establishment', description: 'Mandatory license for shops and commercial establishments.', icon: 'Building2' }
    ]
  },
  {
    id: 'growth-support',
    title: 'Growth & Operational',
    description: 'Support services to help your business scale and manage daily operations.',
    services: [
      { id: 'loans', title: 'Secured/Unsecured Loans', description: 'Assistance in obtaining business and personal capital.', icon: 'CreditCard' },
      { id: 'project-report', title: 'Project & CMA Reports', description: 'Detailed reports for bank loans and business planning.', icon: 'BarChart3' },
      { id: 'tenders', title: 'Tender Support', description: 'Guidance for central and state government tenders.', icon: 'Gavel' },
      { id: 'msme-recovery', title: 'MSME Debt Recovery', description: 'Settle delayed payments under MSME Samadhaan.', icon: 'Scale' },
      { id: 'website', title: 'Website Creation', description: 'Professional digital presence for your growing brand.', icon: 'Globe' },
      { id: 'swiggy-zomato', title: 'Swiggy/Zomato onboarding', description: 'Get your restaurant listed on top food platforms.', icon: 'Truck' },
      { id: 'dsc', title: 'Class-3 DSC', description: 'Digital signatures for secure online transactions.', icon: 'PenTool' },
      { id: 'ngo-darpan', title: 'NGO Darpan', description: 'Registration on the portal for NGO transparent functioning.', icon: 'Heart' },
      { id: 'csr-reg', title: 'CSR Registration', description: 'Registration for undertaking CSR activities in India.', icon: 'Award' }
    ]
  }
];

export const ICON_MAP = {
  FileText, Building2, Search, ShieldCheck, Briefcase, CreditCard, 
  Globe, Truck, Zap, Users, Heart, ShoppingBag, FileCheck, Award, 
  Wind, Hammer, HardHat, Scale, BadgeCheck, PenTool, BarChart3, 
  Gavel, UserCheck
};
