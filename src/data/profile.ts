export interface Profile {
  name: string;
  professionalName: string;
  title: string;
  headline: string;
  bioSummary: string;
  bioDetails: string;
  email: string;
  phone: string;
  location: string;
  resumeUrl: string;
  socials: {
    github: string;
    linkedin: string;
    email: string;
  };
}

export const profile: Profile = {
  name: "Asifur Rahman",
  professionalName: "Asifur Rahman",
  title: "Software Engineer",
  headline: "BSc in CSE (Running) | Software Engineer | Spring Boot & Ext JS Specialist",
  bioSummary: "To work in an innovative and research-oriented job in Software Development, utilizing my acquired academic technical skills and logical thinking to provide the company with the best software solutions.",
  bioDetails: "I am a Software Engineer based in Dhaka, Bangladesh, with over four years of experience building enterprise-grade FinTech and compliance solutions. Currently working at Naztech Inc., I specialize in developing automated systems like Anti-Money Laundering (AML) & Counter-Financing of Terrorism (CFT) platforms, automated bank reconciliation tools, and high-performance remittance architectures. I work extensively with Java, Spring Boot, Ext JS, and databases like SQL Server and Oracle to engineer highly reliable and secure applications.",
  email: "asifurrahmancmt@gmail.com",
  phone: "+8801640818392",
  location: "Dhaka, Bangladesh",
  resumeUrl: "/assets/resume/resume.pdf",
  socials: {
    github: "https://github.com/asifurrahmancmt",
    linkedin: "https://www.linkedin.com/in/asifurrahmancmt",
    email: "mailto:asifurrahmancmt@gmail.com"
  }
};
