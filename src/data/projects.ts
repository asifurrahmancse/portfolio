import { Project } from '@/types/project';

export const projects: Project[] = [
  {
    id: "dhaka-wasa",
    title: "Dhaka WASA Billing & Customer Management System",
    tag: "GovTech / Utilities",
    desc: "An enterprise-grade utility billing and customer account management solution developed for Dhaka WASA. The system processes billing operations, manages customer accounts, handles secure payment gateway integrations, and generates complex audit reporting.",
    year: "2025",
    role: "Software Engineer",
    tech: ["Spring Boot", "Java", "Next.js", "Oracle", "REST APIs", "Spring Data JPA"],
    details: [
      "Developed and maintained core billing calculation engines and customer account management services.",
      "Contributed to payment processing flows, database optimization, and high-performance system integrations.",
      "Collaborated with WASA business stakeholders to translate operational utility rules into scalable backend architectures.",
      "Optimized query performance and database indexing in Oracle to handle high-throughput billing transactions.",
      "Participated throughout the full SDLC, ensuring secure deployments and reliable production maintenance."
    ],
    live: "",
    repo: "",
    sortOrder: 0
  },
  {
    id: "one-bank-iq365",
    title: "One Bank IQ365 (AML & CFT)",
    tag: "FinTech / Banking",
    desc: "An Anti-Money Laundering (AML) and Counter-Financing of Terrorism (CFT) surveillance platform engineered for One Bank. The system integrates real-time ledger auditing, custom alert scoring engines, and secure workflows to automate compliance audits and flag high-risk transactions.",
    year: "2024",
    role: "Software Engineer",
    tech: ["Spring Boot", "Ext JS", "SQL Server", "ETL"],
    details: [
      "Built transactional compliance pipelines matching local AML regulations.",
      "Designed dynamic grid arrays and search controls in Ext JS for audit teams.",
      "Developed secure database schemas and stored procedures in MS SQL Server.",
      "Configured robust ETL processes to extract, transform, and load bank statement history.",
      "Optimized query runtimes for massive ledger scans."
    ],
    live: "",
    repo: "",
    sortOrder: 1
  },
  {
    id: "community-bank-atmrecon",
    title: "Community Bank ATMRecon",
    tag: "FinTech / Banking",
    desc: "An automated ATM transaction reconciliation engine matching physical terminal records with core banking legbooks. Helps audit teams resolve discrepancies, trace variance, and ensure journal consistency.",
    year: "2023",
    role: "Junior Software Engineer",
    tech: ["Spring Boot", "Ext JS", "Selenium", "SQL Server", "Oracle"],
    details: [
      "Developed log matching algorithms to automatically cross-reference ATM journal logs.",
      "Implemented Selenium scripts to automate validation tasks and UI workflows.",
      "Integrated multi-database queries across Microsoft SQL Server and Oracle environments.",
      "Engineered responsive administration interfaces using Ext JS panels."
    ],
    live: "",
    repo: "",
    sortOrder: 2
  },
  {
    id: "southeast-bank-nremit",
    title: "Southeast Bank nRemit",
    tag: "FinTech / Banking",
    desc: "A secure cross-border remittance gateway automating incoming foreign funds processing, payee verification, clearing, and bank settlements.",
    year: "2022",
    role: "Junior Software Engineer",
    tech: ["Spring Boot", "Ext JS", "SQL Server"],
    details: [
      "Supported and extended the core remittance transaction framework.",
      "Fixed operational bugs to ensure zero delays during peak remittance cycles.",
      "Added customized validation layers for international payee matches.",
      "Designed secure database transaction triggers to maintain ledger safety."
    ],
    live: "",
    repo: "",
    sortOrder: 3
  },
  {
    id: "nid-project",
    title: "National Identity Verification Project",
    tag: "GovTech / Utilities",
    desc: "A credential validation system designed to query, match, and confirm citizen identification details against national registry criteria.",
    year: "2022",
    role: "Trainee Software Engineer",
    tech: ["Spring JPA", "Ext JS", "SQL Server"],
    details: [
      "Developed secure API routes for checking credential records.",
      "Formulated structural data models using Spring JPA Hibernate relations.",
      "Created clean lookup dashboards in Ext JS."
    ],
    live: "",
    repo: "",
    sortOrder: 4
  },
  {
    id: "data-scraper",
    title: "Multi-Format PDF/XML Data Scraper",
    tag: "Utility & Tools",
    desc: "A high-performance utility system to extract, parse, and structure messy data from PDF, XML, and plain text files into database models.",
    year: "2024",
    role: "Developer",
    tech: ["Spring Boot", "SQL Server"],
    details: [
      "Implemented parsing libraries to programmatically read layout coordinates of PDFs.",
      "Built XML schema validation and mapping rules for automated cataloging.",
      "Wrote bulk inserts into Microsoft SQL Server."
    ],
    live: "",
    repo: "",
    sortOrder: 5
  },
  {
    id: "jasper-reports",
    title: "Jasper Reports Automation Engine",
    tag: "Utility & Tools",
    desc: "A dynamic report generation platform creating real-time visual PDFs, billing sheets, and analytical data dashboards from relational databases.",
    year: "2023",
    role: "Developer",
    tech: ["Spring Boot", "Jasper Studio", "MySQL"],
    details: [
      "Designed customized templates in Jasper Studio supporting charts and dynamic tables.",
      "Created REST endpoints in Spring Boot to download reports in PDF or XLS format on demand.",
      "Wrote complex database queries in MySQL to populate templates with live stats."
    ],
    live: "",
    repo: "",
    sortOrder: 6
  },
  {
    id: "jpa-crud-swagger",
    title: "Enterprise JPA CRUD & Swagger API",
    tag: "Utility & Tools",
    desc: "A blueprint archetype for robust Spring Boot microservices featuring Spring Data JPA repositories, transactions, custom exceptions, and interactive Swagger UI documentation.",
    year: "2023",
    role: "Developer",
    tech: ["Spring JPA", "MySQL", "Swagger UI"],
    details: [
      "Implemented proper transaction isolation and lazy-loading boundaries.",
      "Documented all API responses and schemas using Swagger/OpenAPI specifications.",
      "Created reusable generic controller interfaces to speed up project starts."
    ],
    live: "",
    repo: "",
    sortOrder: 7
  },
  {
    id: "excel-report-gen",
    title: "Automated Excel Report Generator",
    tag: "Utility & Tools",
    desc: "A lightweight bulk data exporter transforming database collections into fully styled Microsoft Excel sheets with custom column autofitting, calculations, and styling.",
    year: "2023",
    role: "Developer",
    tech: ["Spring Boot", "SQL Server"],
    details: [
      "Utilized Apache POI to build worksheets, cells, and format formulas.",
      "Optimized memory usage for downloading very large worksheets with thousands of rows."
    ],
    live: "",
    repo: "",
    sortOrder: 8
  }
];
