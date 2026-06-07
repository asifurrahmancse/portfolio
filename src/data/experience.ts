import { WorkExperience, Education } from '@/types/experience';

export const experiences: WorkExperience[] = [
  {
    title: "Software Engineer",
    location: "Naztech Inc. • Dhaka, Bangladesh",
    date: "Apr 2024 — Present",
    tasks: [
      "Developing and maintaining enterprise-grade billing and customer management solutions for Dhaka WASA using Spring Boot, Oracle, and Next.js.",
      "Developing One Bank IQ365 (Anti-Money Laundering & Counter-Financing of Terrorism - AML & CFT) Project using Spring Boot, Ext JS, and ETL SQL Server Database.",
      "Optimizing database performance, query runtimes, and configuring ETL procedures for large-scale utility billing and banking surveillance operations.",
      "Participating throughout the software development lifecycle, including requirement analysis, development, testing support, deployment, and production maintenance."
    ]
  },
  {
    title: "Junior Software Engineer",
    location: "Naztech Inc. • Dhaka, Bangladesh",
    date: "Jul 2022 — Apr 2024",
    tasks: [
      "Developed Community Bank ATMRecon (reconciliation solution) project using Spring Boot, Ext JS, Selenium, SQL Server Database, Spring JPA, and Oracle.",
      "Supported, bug fixed, and implemented feature modifications and extensions of Southeast Bank nRemit (Remittance) Project using Spring Boot, Ext JS, and SQL Server Database."
    ]
  },
  {
    title: "Trainee Software Engineer",
    location: "Naztech Inc. • Dhaka, Bangladesh",
    date: "Apr 2022 — Jun 2022",
    tasks: [
      "Developed NID Project utilizing Spring JPA, Ext JS, and SQL Server Database.",
      "Gained hands-on experience in corporate software lifecycle, secure database design, and UI components integration."
    ]
  }
];

export const education: Education[] = [
  {
    title: "Bachelor of Science in Computer Science & Engineering (BSc in CSE)",
    location: "Northern University Bangladesh",
    year: "Ongoing (Running)",
    desc: "Acquiring advanced foundations in software engineering principles, algorithms, data structures, and computer networking."
  },
  {
    title: "Diploma in Computer Engineering",
    location: "Dhaka Polytechnic Institute",
    year: "Completed",
    desc: "Acquired fundamental technical skills in computing systems, hardware operations, programming foundation, and network layouts."
  }
];
