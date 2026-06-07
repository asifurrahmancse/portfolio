export interface Blog {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  readTime: string;
  featured: boolean;
  createdAt: string;
}

export const blogs: Blog[] = [
  {
    id: "automating-bank-recon",
    title: "Automating Bank Reconciliation: Designing ATMRecon with Spring Boot & Ext JS",
    excerpt: "A technical deep-dive into how we automated cash and ledger matching processes for banks, replacing manual spreadsheet auditing with a high-fidelity automated engine.",
    category: "FinTech / Engineering",
    readTime: "8 min read",
    featured: true,
    createdAt: "2026-05-10T12:00:00.000Z",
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
    readTime: "6 min read",
    featured: true,
    createdAt: "2026-05-02T10:30:00.000Z",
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
    readTime: "5 min read",
    featured: true,
    createdAt: "2026-04-20T15:00:00.000Z",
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
