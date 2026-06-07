export interface Skill {
  name: string;
  level: string;
  category: 'Front-End' | 'Back-End' | 'Database' | 'Security' | 'DevOps & Tools' | 'QA & Automation' | 'Engineering';
}

export const skills: Skill[] = [
  { name: "Java & OOP", level: "92%", category: "Back-End" },
  { name: "Spring Boot", level: "92%", category: "Back-End" },
  { name: "Spring MVC", level: "88%", category: "Back-End" },
  { name: "JavaScript", level: "90%", category: "Front-End" },
  { name: "ExtJS Development", level: "88%", category: "Front-End" },
  { name: "SQL Server & Stored Procs", level: "90%", category: "Database" },
  { name: "Oracle Database & PL/SQL", level: "85%", category: "Database" },
  { name: "Selenium Automation", level: "85%", category: "QA & Automation" },
  { name: "Swagger API Docs", level: "90%", category: "DevOps & Tools" },
  { name: "HashiCorp Vault", level: "82%", category: "Security" },
  { name: "Linux Administration", level: "85%", category: "DevOps & Tools" },
  { name: "Talend ETL", level: "80%", category: "DevOps & Tools" },
  { name: "Redis Caching", level: "80%", category: "DevOps & Tools" },
  { name: "Kafka Messaging", level: "83%", category: "DevOps & Tools" },
  { name: "Docker", level: "80%", category: "DevOps & Tools" }
];
