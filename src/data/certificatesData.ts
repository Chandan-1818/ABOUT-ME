export type CertificateCategory = 'professional' | 'cloud' | 'ai';

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  issueDate: string;
  category: CertificateCategory;
  categoryLabel: string;
  details?: string;
  credentialId?: string;
  imageUrl: string;
  verifyUrl?: string;
}

export const certificatesData: Certificate[] = [
  {
    id: 'tcs-ion-career-edge-young-professional',
    title: 'TCS iON Career Edge – Young Professional',
    issuer: 'Tata Consultancy Services (TCS iON)',
    issueDate: 'December 2026',
    category: 'professional',
    categoryLabel: 'Career & Professional',
    details:
      'Communication, Presentation, Soft Skills, Problem-Solving, IT Foundational Skills & Overview of AI',
    credentialId: 'Certificate ID: 272697-33109387-1016',
    imageUrl: '/CERTIFICATES/TCS.jpg',
  },
  {
    id: 'yuva-ai-for-all',
    title: 'YUVA AI for All',
    issuer: 'India AI, powered by TCS iON (Tata Consultancy Services)',
    issueDate: 'December 5, 2026',
    category: 'ai',
    categoryLabel: 'AI & Data Training',
    details: 'Certificate of Completion — YUVA AI for All program offered by India AI',
    credentialId: 'Certificate ID: 16137-33109387-1016',
    imageUrl: '/CERTIFICATES/YUVA AI TCS.jpeg',
  },
  {
    id: 'cloud-application-developer',
    title: 'Cloud Application Developer',
    issuer: 'NASSCOM / IT-ITeS Sector Skill Council (Recognised by NCVET)',
    issueDate: 'August 12, 2025',
    category: 'cloud',
    categoryLabel: 'Cloud & Serverless',
    details: '510 Hours · 17 Credits · NCrF/NSQF Level 5 · Grade B',
    credentialId: 'AEKAA0021QG-05-IT-00504-2023-V1.1-NASSCOM-130170',
    imageUrl: '/CERTIFICATES/CLOUD APPLICATION DEVELOPER.png',
    verifyUrl: 'https://admin.skillindiadigital.gov.in/documentverification.nsdcindia',
  },
  {
    id: 'ai-ml-geodata-analytics',
    title: 'AI/ML for Geodata Analytics',
    issuer: 'Indian Institute of Remote Sensing (IIRS), ISRO, Dehradun',
    issueDate: 'September 7, 2026',
    category: 'ai',
    categoryLabel: 'AI & Data Training',
    details: 'Online Course (03–14 August 2026 · 10 Hours)',
    credentialId: 'UID: bjLppczhH3 · Enrolment: 2026235003659',
    imageUrl: '/CERTIFICATES/Screenshot 2026-09-07 162624.png',
    verifyUrl: 'https://isrolms.iirs.gov.in/mod/customcert/verify_certificate.php',
  },
  {
    id: 'aws-cloud-practitioner',
    title: 'AWS Cloud Practitioner Essentials',
    issuer: 'AWS Training & Certification',
    issueDate: 'July 10, 2025',
    category: 'cloud',
    categoryLabel: 'Cloud & Serverless',
    details: 'Completion Certificate',
    imageUrl: '/CERTIFICATES/AWS CLOUD PARCTITIONER ESSENTIALS.png',
  },
  {
    id: 'aws-cloud-essentials',
    title: 'Getting Started with AWS Cloud Essentials',
    issuer: 'AWS Training & Certification',
    issueDate: 'July 21, 2025',
    category: 'cloud',
    categoryLabel: 'Cloud & Serverless',
    details: 'Completion Certificate',
    imageUrl: '/CERTIFICATES/GETTING STARTED WITH AWS CLOUD ESSENTIALS.png',
  },
  {
    id: 'aws-lambda-foundations',
    title: 'AWS Lambda Foundations',
    issuer: 'AWS Training & Certification',
    issueDate: 'May 22, 2026',
    category: 'cloud',
    categoryLabel: 'Cloud & Serverless',
    details: 'Completion Certificate',
    imageUrl: '/CERTIFICATES/AWS LAMBDA FOUNDATIONS.png',
  },
  {
    id: 'serverless-mindset',
    title: 'Getting into the Serverless Mindset',
    issuer: 'AWS Training & Certification',
    issueDate: 'May 22, 2026',
    category: 'cloud',
    categoryLabel: 'Cloud & Serverless',
    details: 'Completion Certificate',
    imageUrl: '/CERTIFICATES/GETTING INTO SERVERLESS MINDSET.png',
  },
  {
    id: 'introduction-to-containers',
    title: 'Introduction to Containers',
    issuer: 'AWS Training & Certification',
    issueDate: 'May 22, 2026',
    category: 'cloud',
    categoryLabel: 'Cloud & Serverless',
    details: 'Completion Certificate',
    imageUrl: '/CERTIFICATES/INTRODUCTION TO CONTAINERS.png',
  },
  {
    id: 'introduction-to-serverless-development',
    title: 'Introduction to Serverless Development',
    issuer: 'AWS Training & Certification',
    issueDate: 'May 22, 2026',
    category: 'cloud',
    categoryLabel: 'Cloud & Serverless',
    details: 'Completion Certificate',
    imageUrl: '/CERTIFICATES/Screenshot 2026-06-05 225435.png',
  },
  {
    id: 'build-with-ai-agent-builder-camp',
    title: 'Build with AI Agent Builder Camp',
    issuer: 'GeeksforGeeks × Google for Developers',
    issueDate: '2026',
    category: 'ai',
    categoryLabel: 'AI & Data Training',
    details: 'Certificate of Participation',
    imageUrl: '/CERTIFICATES/Screenshot 2026-06-05 225606.png',
  },
];
