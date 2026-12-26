// Facts shared by every option, copied from the live page so the options differ only in design.
const ME = {
  name: 'Abhishek Oli', role: 'Lead Data Engineer', place: 'Greater Noida',
  email: 'oliabhi2016@gmail.com', phone: '',
  linkedin: 'https://linkedin.com/in/oliabhi', github: 'https://github.com/oliabhi'
};
const ROLES = [
  { id: 'webbee', year: 2019, title: 'Associate Software Engineer', co: 'WebBee Global', client: '',
    does: 'Where I started: APIs and reporting automation.', n: '2', unit: 'commerce platforms',
    pts: ['Built RESTful APIs for Shopify and BigCommerce', 'Automated financial reporting for e-commerce clients on NetSuite'] },
  { id: 'wipro', year: 2019, title: 'Associate Software Engineer', co: 'Wipro', client: 'ICICI Bank',
    does: 'I developed Finacle workflows for core international banking.', n: '14+', unit: 'geographies',
    pts: ['Workflows used across 14+ geographies', 'Data modeling and ETL for banking modules', 'Built internal tracking tools'] },
  { id: 'vuclip', year: 2021, title: 'Associate Data Engineer', co: 'Vuclip', client: 'VIU OTT',
    does: 'I built the clickstream pipelines behind the dashboards for millions of users.', n: '60%', unit: 'less manual effort',
    pts: ['Built Apache Beam batch and streaming pipelines in Python, SQL and Java', 'Powered Tableau dashboards for DAU, MAU and video views', 'Cut BigQuery costs by 30%; Airflow DAGs improved SLA adherence'] },
  { id: 'blackbuck', year: 2022, title: 'Senior Data Engineer', co: 'Blackbuck Insights', client: '',
    does: 'Promoted from Data Engineer. I built the analytics platform, the ingestion layer and the governance around it.', n: '25%', unit: 'better decision accuracy',
    pts: ['Built an ML-driven analytics platform that improved decision accuracy by 25%', 'Designed PySpark ingestion on Serverless Spark, Dataproc and Data Fusion, orchestrated with Airflow and CI/CD', 'Cut dataset onboarding by 50% with reusable ETL frameworks; added Dataplex governance and GenAI web apps'] },
  { id: 'incedo', year: 2024, title: 'Lead Data Engineer', co: 'Incedo', client: 'Leading U.S. bank',
    does: 'I architect, deliver and operate the lending data platform that risk teams use for analytics.', n: '2TB+', unit: 'processed per day',
    pts: ['Built 15+ Python/PySpark and SQL pipelines on Hive and HDFS', 'Made ETL fault-tolerant and idempotent, with retries and alerting', 'Lead 4+ engineers and analysts through design and code reviews'] }
];
const TOOLS = [
  { id: 'dagforge', name: 'DagForge', does: 'Builds scalable Airflow DAGs from a YAML file.',
    more: 'Describe a pipeline in YAML and pick steps from a catalog of 30 templates. DagForge generates the DAG and tests it, with audit, lineage and data quality checks built in.' },
  { id: 'datasentinel', name: 'DataSentinel', does: 'Answers data quality questions with AI.',
    more: 'It watches your tables for completeness, freshness and drift, finds the root cause, and shows what breaks downstream when one goes bad.' },
  { id: 'atlasai', name: 'AtlasAI', does: 'Reads repos, maps lineage, speeds up onboarding.',
    more: 'It explains what a codebase does, establishes data lineage, and writes the access report a newly whitelisted user needs.' }
];
const SAAS = 'SaaS I am developing';
const SKILLS = [
  { id: 'spark', name: 'PySpark', n: '40%', unit: 'faster Spark workloads', how: 'Partitioning, parallelism, resource tuning and data-layout design across 15+ pipelines.', with: 'Spark, PySpark, Python, SQL' },
  { id: 'hadoop', name: 'Hadoop and Hive', n: '50+', unit: 'datasets on one platform', how: 'Architecture, delivery and production operations for a leading U.S. bank.', with: 'Hadoop, Hive, HDFS, data modeling' },
  { id: 'bigquery', name: 'BigQuery', n: '30%', unit: 'lower BigQuery cost', how: 'Partitioning and clustering at Vuclip.', with: 'BigQuery, Analytics Hub, warehousing' },
  { id: 'stream', name: 'Batch and stream', n: 'Millions', unit: 'of users’ clickstream', how: 'Apache Beam batch and streaming, plus high-volume geo and transactional data at Blackbuck.', with: 'Dataproc, Dataflow, Pub/Sub, Data Fusion' },
  { id: 'dataplex', name: 'Dataplex', n: 'Governed', unit: 'data on GCP', how: 'Governance that improved traceability and compliance.', with: 'Dataplex, governance, data quality' },
  { id: 'airflow', name: 'Airflow and CI/CD', n: '60%', unit: 'less manual effort', how: 'Automated reporting, and DAGs that improved SLA adherence.', with: 'Airflow, Jenkins, Git, Bitbucket' },
  { id: 'genai', name: 'GenAI', n: 'Ask', unit: 'internal data in plain language', how: 'Web apps I built on the data warehouse.', with: 'GenAI, web apps, warehouse' },
  { id: 'team', name: 'Leading a team', n: '4+', unit: 'engineers and analysts', how: 'I set technical direction, run design and code reviews, and partner with stakeholders.', with: 'Mentoring, design reviews, stakeholders' }
];
const EDU = ['PG Diploma, Big Data Analytics, C-DAC ACTS, 2021', 'B.Tech, Computer Science, NIET, 2019'];
