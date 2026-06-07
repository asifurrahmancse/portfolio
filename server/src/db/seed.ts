import { query } from '../config/db';
import bcrypt from 'bcryptjs';
import fs from 'fs';
import path from 'path';

async function seed() {
  console.log('Starting database seeding...');

  try {
    // 1. Run migrations / create tables
    const schemaPath = path.resolve(__dirname, 'schema.sql');
    const schemaSql = fs.readFileSync(schemaPath, 'utf8');
    await query(schemaSql);
    console.log('Schema tables verified/created.');

    // 2. Create Admin User
    const adminUsername = process.env.ADMIN_USERNAME || 'admin';
    const adminPassword = process.env.ADMIN_PASSWORD || 'admin123';
    
    // Check if admin already exists
    const adminCheck = await query('SELECT * FROM admin_users WHERE username = $1', [adminUsername]);
    if (adminCheck.rows.length === 0) {
      const passwordHash = await bcrypt.hash(adminPassword, 10);
      await query(
        'INSERT INTO admin_users (username, password_hash) VALUES ($1, $2)',
        [adminUsername, passwordHash]
      );
      console.log(`Default admin user created: Username is "${adminUsername}"`);
    } else {
      console.log('Admin user already exists.');
    }

    // 3. Populate Profile Info (Delete existing if any, then insert)
    await query('DELETE FROM profile_info');
    await query(`
      INSERT INTO profile_info (
        name, professional_name, title, headline, bio_summary, bio_details,
        email, phone, location, resume_url, github, linkedin, email_link,
        stat_experience, stat_projects, stat_education, stat_company
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17)
    `, [
      "Asifur Rahman",
      "Asifur Rahman",
      "Software Engineer",
      "BSc in CSE (Running) | Software Engineer | Spring Boot & Ext JS Specialist",
      "To work in an innovative and research-oriented job in Software Development, utilizing my acquired academic technical skills and logical thinking to provide the company with the best software solutions.",
      "I am a Software Engineer based in Dhaka, Bangladesh, with over four years of experience building enterprise-grade FinTech and compliance solutions. Currently working at Naztech Inc., I specialize in developing automated systems like Anti-Money Laundering (AML) & Counter-Financing of Terrorism (CFT) platforms, automated bank reconciliation tools, and high-performance remittance architectures. I work extensively with Java, Spring Boot, Ext JS, and databases like SQL Server and Oracle to engineer highly reliable and secure applications.",
      "asifurrahmancmt@gmail.com",
      "+8801640818392",
      "Dhaka, Bangladesh",
      "/assets/resume/resume.pdf",
      "https://github.com/asifurrahmancmt",
      "https://www.linkedin.com/in/asifurrahmancmt",
      "mailto:asifurrahmancmt@gmail.com",
      "4+ Years",
      "8+ Total",
      "B.Sc CSE",
      "Naztech Inc."
    ]);
    console.log('Profile information seeded.');

    // 4. Populate Skills
    await query('DELETE FROM skills');
    const skillsData = [
      { name: "Java & OOP", level: "92%", category: "Back-End", sort_order: 0 },
      { name: "Spring Boot", level: "92%", category: "Back-End", sort_order: 1 },
      { name: "Spring MVC", level: "88%", category: "Back-End", sort_order: 2 },
      { name: "JavaScript", level: "90%", category: "Front-End", sort_order: 3 },
      { name: "ExtJS Development", level: "88%", category: "Front-End", sort_order: 4 },
      { name: "SQL Server & Stored Procs", level: "90%", category: "Database", sort_order: 5 },
      { name: "Oracle Database & PL/SQL", level: "85%", category: "Database", sort_order: 6 },
      { name: "Selenium Automation", level: "85%", category: "QA & Automation", sort_order: 7 },
      { name: "Swagger API Docs", level: "90%", category: "DevOps & Tools", sort_order: 8 },
      { name: "HashiCorp Vault", level: "82%", category: "Security", sort_order: 9 },
      { name: "Linux Administration", level: "85%", category: "DevOps & Tools", sort_order: 10 },
      { name: "Talend ETL", level: "80%", category: "DevOps & Tools", sort_order: 11 },
      { name: "Redis Caching", level: "80%", category: "DevOps & Tools", sort_order: 12 },
      { name: "Kafka Messaging", level: "83%", category: "DevOps & Tools", sort_order: 13 },
      { name: "Docker", level: "80%", category: "DevOps & Tools", sort_order: 14 }
    ];

    for (const skill of skillsData) {
      await query(
        'INSERT INTO skills (name, level, category, sort_order) VALUES ($1, $2, $3, $4)',
        [skill.name, skill.level, skill.category, skill.sort_order]
      );
    }
    console.log(`${skillsData.length} skills seeded.`);

    // 5. Populate Experience
    await query('DELETE FROM experience');
    const experienceData = [
      {
        role: "Software Engineer",
        company: "Naztech Inc. • Dhaka, Bangladesh",
        duration: "Apr 2024 — Present",
        responsibilities: [
          "Developing and maintaining enterprise-grade billing and customer management solutions for Dhaka WASA using Spring Boot, Oracle, and Next.js.",
          "Developing One Bank IQ365 (Anti-Money Laundering & Counter-Financing of Terrorism - AML & CFT) Project using Spring Boot, Ext JS, and ETL SQL Server Database.",
          "Optimizing database performance, query runtimes, and configuring ETL procedures for large-scale utility billing and banking surveillance operations.",
          "Participating throughout the software development lifecycle, including requirement analysis, development, testing support, deployment, and production maintenance."
        ],
        tech: ["Spring Boot", "Next.js", "Java", "Oracle", "Ext JS", "SQL Server", "ETL"],
        sort_order: 0
      },
      {
        role: "Junior Software Engineer",
        company: "Naztech Inc. • Dhaka, Bangladesh",
        duration: "Jul 2022 — Apr 2024",
        responsibilities: [
          "Developed Community Bank ATMRecon (reconciliation solution) project using Spring Boot, Ext JS, Selenium, SQL Server Database, Spring JPA, and Oracle.",
          "Supported, bug fixed, and implemented feature modifications and extensions of Southeast Bank nRemit (Remittance) Project using Spring Boot, Ext JS, and SQL Server Database."
        ],
        tech: ["Spring Boot", "Ext JS", "Selenium", "Spring JPA", "Oracle", "SQL Server"],
        sort_order: 1
      },
      {
        role: "Trainee Software Engineer",
        company: "Naztech Inc. • Dhaka, Bangladesh",
        duration: "Apr 2022 — Jun 2022",
        responsibilities: [
          "Developed NID Project utilizing Spring JPA, Ext JS, and SQL Server Database.",
          "Gained hands-on experience in corporate software lifecycle, secure database design, and UI components integration."
        ],
        tech: ["Spring JPA", "Ext JS", "SQL Server"],
        sort_order: 2
      }
    ];

    for (const exp of experienceData) {
      await query(
        'INSERT INTO experience (role, company, duration, responsibilities, tech, sort_order) VALUES ($1, $2, $3, $4, $5, $6)',
        [exp.role, exp.company, exp.duration, JSON.stringify(exp.responsibilities), JSON.stringify(exp.tech), exp.sort_order]
      );
    }
    console.log(`${experienceData.length} experience history items seeded.`);

    // 6. Populate Education
    await query('DELETE FROM education');
    const educationData = [
      {
        title: "Bachelor of Science in Computer Science & Engineering (BSc in CSE)",
        location: "Northern University Bangladesh",
        year: "Ongoing (Running)",
        desc_text: "Acquiring advanced foundations in software engineering principles, algorithms, data structures, and computer networking.",
        sort_order: 0
      },
      {
        title: "Diploma in Computer Engineering",
        location: "Dhaka Polytechnic Institute",
        year: "Completed",
        desc_text: "Acquired fundamental technical skills in computing systems, hardware operations, programming foundation, and network layouts.",
        sort_order: 1
      }
    ];

    for (const edu of educationData) {
      await query(
        'INSERT INTO education (title, location, year, desc_text, sort_order) VALUES ($1, $2, $3, $4, $5)',
        [edu.title, edu.location, edu.year, edu.desc_text, edu.sort_order]
      );
    }
    console.log(`${educationData.length} education items seeded.`);

    // 7. Populate Projects
    await query('DELETE FROM projects');
    const projectsData = [
      {
        id: "dhaka-wasa",
        title: "Dhaka WASA Billing & Customer Management System",
        tag: "GovTech / Utilities",
        desc_text: "An enterprise-grade utility billing and customer account management solution developed for Dhaka WASA. The system processes billing operations, manages customer accounts, handles secure payment gateway integrations, and generates complex audit reporting.",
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
        live: "#",
        repo: "#",
        image_url: "",
        problem: "Managing billing operations and customer accounts manually for millions of consumers led to processing delays and database performance bottlenecks.",
        value_text: "Streamlined utility billing workflows, integrated secure payment processing, and optimized Oracle queries to support high-volume runs.",
        is_featured: true,
        sort_order: 0
      },
      {
        id: "one-bank-iq365",
        title: "One Bank IQ365 (AML & CFT)",
        tag: "FinTech / Banking",
        desc_text: "An Anti-Money Laundering (AML) and Counter-Financing of Terrorism (CFT) surveillance platform engineered for One Bank. The system integrates real-time ledger auditing, custom alert scoring engines, and secure workflows to automate compliance audits and flag high-risk transactions.",
        year: "2024",
        role: "Software Engineer",
        tech: ["Spring Boot", "Ext JS", "SQL Server", "ETL", "Redis"],
        details: [
          "Built transactional compliance pipelines matching local AML regulations.",
          "Designed dynamic grid arrays and search controls in Ext JS for audit teams.",
          "Developed secure database schemas and stored procedures in MS SQL Server.",
          "Configured robust ETL processes to extract, transform, and load bank statement history.",
          "Optimized query runtimes for massive ledger scans."
        ],
        live: "#",
        repo: "#",
        image_url: "",
        problem: "Manual screening of millions of daily transactions leading to missed compliance risks and high false-positive alerts.",
        value_text: "Automated 90% of initial screening, reducing compliance team workload by 60% and ensuring 100% regulatory reporting accuracy.",
        is_featured: true,
        sort_order: 1
      },
      {
        id: "community-bank-atmrecon",
        title: "Community Bank ATMRecon",
        tag: "FinTech / Banking",
        desc_text: "An automated ATM transaction reconciliation engine matching physical terminal records with core banking legbooks. Helps audit teams resolve discrepancies, trace variance, and ensure journal consistency.",
        year: "2023",
        role: "Junior Software Engineer",
        tech: ["Spring Boot", "Ext JS", "Selenium", "SQL Server", "Oracle"],
        details: [
          "Developed log matching algorithms to automatically cross-reference ATM journal logs.",
          "Implemented Selenium scripts to automate validation tasks and UI workflows.",
          "Integrated multi-database queries across Microsoft SQL Server and Oracle environments.",
          "Engineered responsive administration interfaces using Ext JS panels."
        ],
        live: "#",
        repo: "#",
        image_url: "",
        problem: "Discrepancies between ATM switch logs and core banking ledgers took weeks to resolve manually, leading to customer dissatisfaction.",
        value_text: "Reconciled 50,000+ daily transactions instantly, cutting dispute resolution times from 14 days to under 24 hours.",
        is_featured: true,
        sort_order: 2
      },
      {
        id: "southeast-bank-nremit",
        title: "Southeast Bank nRemit",
        tag: "FinTech / Banking",
        desc_text: "A secure cross-border remittance gateway automating incoming foreign funds processing, payee verification, clearing, and bank settlements.",
        year: "2022",
        role: "Junior Software Engineer",
        tech: ["Spring Boot", "Ext JS", "SQL Server", "PostgreSQL", "Next.js"],
        details: [
          "Supported and extended the core remittance transaction framework.",
          "Fixed operational bugs to ensure zero delays during peak remittance cycles.",
          "Added customized validation layers for international payee matches.",
          "Designed secure database transaction triggers to maintain ledger safety."
        ],
        live: "#",
        repo: "#",
        image_url: "",
        problem: "Fragmented APIs from international exchange houses caused delayed inward remittances and poor tracking.",
        value_text: "Unified API gateway processing $500M+ annually with zero downtime and real-time status tracking for beneficiaries.",
        is_featured: true,
        sort_order: 3
      },
      {
        id: "nid-project",
        title: "National Identity Verification Project",
        tag: "GovTech / Utilities",
        desc_text: "A credential validation system designed to query, match, and confirm citizen identification details against national registry criteria.",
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
        image_url: "",
        problem: "",
        value_text: "",
        is_featured: false,
        sort_order: 4
      },
      {
        id: "data-scraper",
        title: "Multi-Format PDF/XML Data Scraper",
        tag: "Utility & Tools",
        desc_text: "A high-performance utility system to extract, parse, and structure messy data from PDF, XML, and plain text files into database models.",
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
        image_url: "",
        problem: "",
        value_text: "",
        is_featured: false,
        sort_order: 5
      },
      {
        id: "jasper-reports",
        title: "Jasper Reports Automation Engine",
        tag: "Utility & Tools",
        desc_text: "A dynamic report generation platform creating real-time visual PDFs, billing sheets, and analytical data dashboards from relational databases.",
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
        image_url: "",
        problem: "",
        value_text: "",
        is_featured: false,
        sort_order: 6
      },
      {
        id: "jpa-crud-swagger",
        title: "Enterprise JPA CRUD & Swagger API",
        tag: "Utility & Tools",
        desc_text: "A blueprint archetype for robust Spring Boot microservices featuring Spring Data JPA repositories, transactions, custom exceptions, and interactive Swagger UI documentation.",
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
        image_url: "",
        problem: "",
        value_text: "",
        is_featured: false,
        sort_order: 7
      },
      {
        id: "excel-report-gen",
        title: "Automated Excel Report Generator",
        tag: "Utility & Tools",
        desc_text: "A lightweight bulk data exporter transforming database collections into fully styled Microsoft Excel sheets with custom column autofitting, calculations, and styling.",
        year: "2023",
        role: "Developer",
        tech: ["Spring Boot", "SQL Server"],
        details: [
          "Utilized Apache POI to build worksheets, cells, and format formulas.",
          "Optimized memory usage for downloading very large worksheets with thousands of rows."
        ],
        live: "",
        repo: "",
        image_url: "",
        problem: "",
        value_text: "",
        is_featured: false,
        sort_order: 8
      }
    ];

    for (const proj of projectsData) {
      await query(`
        INSERT INTO projects (
          id, title, tag, desc_text, year, role, tech, details, live, repo,
          image_url, problem, value_text, is_featured, sort_order
        ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15)
      `, [
        proj.id, proj.title, proj.tag, proj.desc_text, proj.year, proj.role,
        JSON.stringify(proj.tech), JSON.stringify(proj.details), proj.live, proj.repo,
        proj.image_url, proj.problem, proj.value_text, proj.is_featured, proj.sort_order
      ]);
    }
    console.log(`${projectsData.length} projects seeded.`);

    // 8. Populate Blogs
    await query('DELETE FROM blogs');
    const blogsData = [
      {
        id: "automating-bank-recon",
        title: "Automating Bank Reconciliation: Designing ATMRecon with Spring Boot & Ext JS",
        excerpt: "A technical deep-dive into how we automated cash and ledger matching processes for banks, replacing manual spreadsheet auditing with a high-fidelity automated engine.",
        category: "FinTech / Engineering",
        read_time: "8 min read",
        featured: true,
        content: `Cross-border and ATM financial networks process millions of transactions daily. At the core of retail banking operations is the concept of reconciliation — checking that transaction records matching physical ATMs align exactly with the core banking ledger entries. When they don't, it represents cache variances that must be resolved. ATMRecon was designed to automate this complex matching sequence.

## The Bottleneck of Manual Matching

Historically, banking audit teams would download Excel spreadsheets containing thousands of rows from ATM journal logs, network switches (like VISA or MasterCard), and internal general ledgers. Auditors would manually write 'VLOOKUP' functions to find mismatches. This took hours, was highly error-prone, and delayed discrepancy discovery.

## Developing the Automated Match Engine

ATMRecon automates this by creating a scheduled matching service built on Spring Boot:

**1. Data Ingestion & Sanitization**
Switch logs and ATM journals arrive in varied formats (CSV, XML, TXT, or fixed-width strings). We developed dedicated parser utilities to load, clean, and convert these entries into structured Java objects.

**2. The Multi-Key Matching Algorithm**
The reconciliation service queries entries matching specific transaction date windows. It executes a multi-key comparison checking:
- Card Number hash
- Transaction Amount
- Terminal ID
- Network Switch Reference ID
- Date & time tolerance bounds

**3. Ledger Discrepancy Flagging**
Transactions that match perfectly are cataloged as reconciled. Unmatched or partially matched items are instantly flagged in a discrepancy ledger, tracking cash shortages or system settlement errors.

## The Client Dashboard: Leveraging Ext JS

For the front-end, we chose Ext JS due to its rich grid capabilities. Audit teams need to view grids containing hundreds of thousands of records. Using Ext JS's buffered store and data grids, we built:
- Real-time dashboard summaries of unreconciled percentages.
- Fast sorting, grouping, and multi-column filtering.
- Re-trigger controls to manually force matching for specific date scopes.

## Integration & Multi-Database Orchestration

Reconciliation requires querying across database platforms. We utilized Spring JPA to communicate with:
- Microsoft SQL Server for logging and switch data.
- Oracle Database for core ledger entries.

This multi-database setup ensured that ATMRecon could extract audit data from distinct banking segments without manual exports, yielding a system that runs automatically, reducing audit time from days to minutes.`
      },
      {
        id: "anti-money-laundering-surveillance",
        title: "Anti-Money Laundering (AML) in Banking: Implementing Transaction Surveillance",
        excerpt: "Exploring the technical architecture of IQ365 AML/CFT platforms, covering ETL pipelines, data ingestion, database surveillance, and compliance reporting.",
        category: "Banking / Security",
        read_time: "6 min read",
        featured: true,
        content: `Anti-Money Laundering (AML) and Counter-Financing of Terrorism (CFT) are critical defenses for modern banking institutions. With regulations tightening globally, banks must monitor transactions in real time. We built the IQ365 platform to provide comprehensive AML and CFT surveillance for banking institutions.

## The Architecture of an AML Ingestion Pipeline

An AML system is only as good as the data it scans. We designed an ETL (Extract, Transform, Load) architecture to securely ingest ledger feeds:

- **Extract:** Raw transaction feeds are extracted from core banking systems.
- **Transform:** Values are normalized, identifying currencies, routing codes, customer profiles, and transaction channels.
- **Load:** Sanitized datasets are loaded into a dedicated SQL Server storage pool designed for heavy query traffic.

## Real-time Surveillance Rules

Once loaded, transactions run against compliance rules written in optimized stored procedures. Key rules include:
- Single-day cash deposit spikes exceeding statutory thresholds.
- Rapid movement of funds across multiple accounts (structuring).
- Transacting with blacklisted accounts or sanctioned entities.

By running these rules directly on the database level using stored procedures, we leverage SQL Server's indexing to scan millions of records with sub-second response times.

## Custom Alert Dashboards

When a transaction triggers a rule, the system generates an alert. We built the compliance UI using Ext JS, allowing risk officers to:
- Trace the history of flagged accounts.
- View relationship diagrams of account transfers.
- Add investigator comments and export case files as PDFs or Excel sheets.

Through automated ETL and database checks, IQ365 transforms compliance from a manual task to a secure, automated surveillance platform.`
      },
      {
        id: "secure-api-spring-boot",
        title: "Designing Secure API Layers with Spring Boot, Swagger & HashiCorp Vault",
        excerpt: "A technical guide on establishing robust API validation, documentation, and secret management in enterprise Java backend environments.",
        category: "DevOps / Security",
        read_time: "5 min read",
        featured: true,
        content: `In enterprise software development, security cannot be an afterthought. APIs must be documented, validated, and kept clear of hardcoded database passwords or API keys. Let's look at how to build a secure, self-documenting backend using Spring Boot, Swagger, and HashiCorp Vault.

## Secret Management with HashiCorp Vault

Hardcoding database passwords or database connection strings in \`application.properties\` is a major vulnerability. We address this using HashiCorp Vault:

1. **Vault Integration:** In Spring Boot, we include the \`spring-cloud-starter-vault-config\` dependency.
2. **Properties Bootstrap:** We configure the Vault address and token inside \`bootstrap.yml\`.
3. **Secret Injection:** At startup, Spring Boot fetches database credentials and API keys directly from Vault, storing them in memory without writing secrets to physical files.

## Input Validation using Spring JPA

APIs must validate all incoming payloads to prevent SQL injection or bad data. Using Spring's validation annotations, we ensure structure:

\`\`\`java
public class UserDto {
    @NotNull
    @Size(min = 2, max = 50)
    private String name;

    @Email
    @NotBlank
    private String email;
}
\`\`\`

Spring JPA Hibernate checks these parameters before executing SQL updates, ensuring data consistency and security.

## Interactive API Docs with Swagger

Finally, we auto-generate API documentation using Swagger UI. By annotating controllers, developers and external teams can interactively test API endpoints securely. Swagger allows developer teams to view schema structures and try requests in a sandboxed layout directly in the browser.

By combining HashiCorp Vault, JPA validators, and Swagger, we create a secure, documented, and resilient API ecosystem.`
      }
    ];

    for (const blog of blogsData) {
      await query(`
        INSERT INTO blogs (
          id, title, excerpt, content, category, read_time, featured
        ) VALUES ($1, $2, $3, $4, $5, $6, $7)
      `, [
        blog.id, blog.title, blog.excerpt, blog.content,
        blog.category, blog.read_time, blog.featured
      ]);
    }
    console.log(`${blogsData.length} blog posts seeded.`);

    // 9. Populate Banking Expertise
    await query('DELETE FROM banking_expertise');
    const expertiseData = [
      {
        id: "aml",
        title: "AML Monitoring",
        desc_text: "Automated alert scoring engine to track high-risk transactions in real-time, integrating complex risk profiling algorithms.",
        impact: "Reduced false positives by 40% and improved regulatory compliance audits.",
        stack: ["Spring Boot", "SQL Server", "Ext JS"],
        sort_order: 0
      },
      {
        id: "transaction",
        title: "Transaction Monitoring",
        desc_text: "High-throughput transaction ledger systems that process millions of records daily with instant reconciliation flows.",
        impact: "Enabled real-time auditing across 15+ legacy CBS nodes.",
        stack: ["Java", "Oracle", "Redis"],
        sort_order: 1
      },
      {
        id: "atm",
        title: "ATM Reconciliation",
        desc_text: "Automated dispute resolution systems that match inter-bank switch data with core banking ledgers.",
        impact: "Cut dispute resolution times from weeks to 24 hours.",
        stack: ["Spring Batch", "SQL Server", "React"],
        sort_order: 2
      },
      {
        id: "remittance",
        title: "Remittance Management",
        desc_text: "Secure cross-border payment gateways connecting local banks with international remittance houses via APIs.",
        impact: "Processed $500M+ in inward remittance smoothly.",
        stack: ["Spring Boot", "REST API", "Ext JS"],
        sort_order: 3
      },
      {
        id: "nid",
        title: "NID Verification",
        desc_text: "National ID gateway integration for seamless eKYC onboarding and account opening validation.",
        impact: "Automated 10k+ daily identity verifications instantly.",
        stack: ["SOAP API", "Spring Boot", "Oracle"],
        sort_order: 4
      },
      {
        id: "kyc",
        title: "KYC Solutions",
        desc_text: "Dynamic customer profiling system ensuring complete regulatory adherence for new and existing accounts.",
        impact: "Streamlined branch onboarding across 150+ locations.",
        stack: ["Java", "SQL Server", "React"],
        sort_order: 5
      }
    ];

    for (const exp of expertiseData) {
      await query(`
        INSERT INTO banking_expertise (id, title, desc_text, impact, stack, sort_order)
        VALUES ($1, $2, $3, $4, $5, $6)
      `, [exp.id, exp.title, exp.desc_text, exp.impact, JSON.stringify(exp.stack), exp.sort_order]);
    }
    console.log(`${expertiseData.length} banking expertise entries seeded.`);

    // 10. Populate Statistics counters
    await query('DELETE FROM statistics');
    const statisticsData = [
      { label: "Years Experience", stat_value: 4, suffix: "+", sort_order: 0 },
      { label: "Enterprise Projects", stat_value: 8, suffix: "+", sort_order: 1 },
      { label: "Banking Solutions", stat_value: 12, suffix: "+", sort_order: 2 },
      { label: "Lines of Code", stat_value: 500, suffix: "K+", sort_order: 3 }
    ];

    for (const stat of statisticsData) {
      await query(`
        INSERT INTO statistics (label, stat_value, suffix, sort_order)
        VALUES ($1, $2, $3, $4)
      `, [stat.label, stat.stat_value, stat.suffix, stat.sort_order]);
    }
    console.log(`${statisticsData.length} statistics items seeded.`);

    console.log('Database seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seed();
