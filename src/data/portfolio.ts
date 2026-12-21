export const personalInfo = {
  name: "Syed Ibrahim",
  title: "Senior Software Engineer",
  company: "Wayfair",
  location: "Bengaluru, Karnataka, India",
  tagline:
    "Built data movement at Wayfair — now focused on data platform architecture, streaming systems & data lineage at scale",
  summary:
    "Senior Software Engineer at Wayfair, where I built data movement and now focus on data platform architecture: streaming systems, metadata management, and hybrid data lineage. Previously an SRE at PhonePe. Known for combining deep technical knowledge with a practical focus on scalability, reliability, and operational excellence.",
  linkedin: "https://www.linkedin.com/in/s-ibrahim/",
  github: "https://github.com/syedibrahim",
  email: "hi.syedibrahim@gmail.com",
};

export interface Skill {
  name: string;
  category: string;
}

export const skillCategories = [
  {
    title: "Data & Streaming",
    icon: "database",
    skills: [
      "Apache Beam",
      "Apache Kafka",
      "Apache Flink",
      "Google Dataflow",
      "Google Dataproc",
      "CDC Architectures",
    ],
  },
  {
    title: "Data Governance",
    icon: "shield",
    skills: [
      "DataHub",
      "Google Dataplex",
      "Data Lineage",
      "Metadata Management",
      "Data Quality Frameworks",
      "LineageScript DSL",
    ],
  },
  {
    title: "Cloud & Infrastructure",
    icon: "cloud",
    skills: [
      "Google Cloud Platform",
      "Kubernetes",
      "Docker",
      "CI/CD Pipelines",
      "Infrastructure as Code",
      "Cloud-Native Engineering",
    ],
  },
  {
    title: "Languages & Tools",
    icon: "code",
    skills: [
      "Python",
      "Java",
      "SQL",
      "YAML/JSON Specs",
      "Terraform",
      "Git",
    ],
  },
];

export interface Project {
  title: string;
  description: string;
  techStack: string[];
  highlights: string[];
  icon: string;
}

export const projects: Project[] = [
  {
    title: "Hybrid Data Lineage Architecture & LineageScript DSL",
    description:
      "Authored the RFC for Wayfair's hybrid data lineage strategy: end-to-end table- and column-level lineage across the data ecosystem, where uncurated Dataplex graphs inflate ~247 critical tables into 100K–150K nodes and column lineage silently drops on partition swaps across hundreds of GCP projects. The Active Hybrid design combines passive log/code parsing with push-based OpenLineage runtime events, reconciled in DataHub, to support data governance and automated data-contract enforcement. Also designed LineageScript, a DSL with declarative YAML/JSON specs transforming raw lineage into architectural lineage.",
    techStack: [
      "Custom DSL",
      "YAML",
      "JSON",
      "Python",
      "Data Lineage",
    ],
    highlights: [
      "~247 critical tables vs 100K–150K uncurated graph nodes",
      "Active Hybrid: passive parsing + OpenLineage push, reconciled in DataHub",
      "Governance, quality risk profiling & data-contract enforcement",
      "LineageScript DSL: raw lineage to architectural lineage",
    ],
    icon: "git-branch",
  },
  {
    title: "Large-Scale Data Platform",
    description:
      "Built and owned critical systems for data movement and processing at Wayfair, contributing to significant infrastructure cost savings and platform modernization initiatives.",
    techStack: [
      "Apache Beam",
      "Dataflow",
      "Kafka",
      "GCP",
      "Python",
      "Java",
    ],
    highlights: [
      "Significant infrastructure cost savings",
      "Platform modernization at scale",
      "Improved reliability and performance",
    ],
    icon: "layers",
  },
  {
    title: "Metadata & Data Governance",
    description:
      "Developed comprehensive metadata management and data governance capabilities, including data quality frameworks and lineage tracking across the data ecosystem.",
    techStack: [
      "DataHub",
      "Dataplex",
      "Metadata APIs",
      "Data Quality",
    ],
    highlights: [
      "End-to-end data lineage tracking",
      "Automated data quality checks",
      "Governance at enterprise scale",
    ],
    icon: "shield-check",
  },
  {
    title: "Kubernetes Queue Infrastructure",
    description:
      "Designed scalable Kubernetes-based systems to manage custom queues, structuring environments to handle high volumes of heavy API-driven tasks with reliability and efficiency.",
    techStack: [
      "Kubernetes",
      "Docker",
      "Custom Queue System",
      "API Infrastructure",
    ],
    highlights: [
      "High-volume task processing",
      "Custom queue management",
      "Scalable infrastructure design",
    ],
    icon: "server",
  },
  {
    title: "Streaming & CDC Pipelines",
    description:
      "Architected and implemented real-time streaming and Change Data Capture pipelines enabling near real-time data movement across distributed systems.",
    techStack: [
      "Kafka",
      "Flink",
      "CDC",
      "Dataproc",
      "Beam",
    ],
    highlights: [
      "Real-time data movement",
      "CDC architecture design",
      "Distributed system integration",
    ],
    icon: "activity",
  },
];

export interface Experience {
  role: string;
  company: string;
  period: string;
  location: string;
  description: string;
  achievements: string[];
}

export const experiences: Experience[] = [
  {
    role: "Senior Software Engineer (Software Engineer III)",
    company: "Wayfair",
    period: "Present",
    location: "Bengaluru, India",
    description:
      "Owning critical data platform systems and influencing broader architectural decisions across data engineering, streaming, and governance domains.",
    achievements: [
      "Led platform modernization initiatives delivering significant infrastructure cost savings",
      "Designed and built LineageScript DSL for transforming raw data lineage into architectural lineage",
      "Built data movement at Wayfair as a senior engineer; now focused on data platform architecture",
      "Influenced architectural decisions across data engineering and governance domains",
      "Built expertise across Apache Beam, Dataflow, Kafka, Flink, DataHub, and cloud-native engineering",
    ],
  },
  {
    role: "Site Reliability Engineer 2",
    company: "PhonePe",
    period: "Jul 2023 – 2023+",
    location: "Bengaluru, India",
    description:
      "Built and operated Azure cloud environments and network architecture for PhonePe, including Insurance and Stockbroking platforms.",
    achievements: [
      "Designed multi-hub hub-spoke architecture in Azure, separating data-centre and third-party/external connectivity",
      "Built custom BGP route advertisement for spoke routes to external vendors using Azure Route Server and FRR",
      "Automated infrastructure deployment and configuration with Terraform, Ansible, and SaltStack",
      "Pioneered single-click subscription provisioning using Azure Blueprints, deploying core infrastructure within minutes",
      "Worked extensively on Aerospike across environments, including topology evaluation and custom monitoring",
      "Led SRE coordination for a planned disaster-recovery drill for Insurance",
    ],
  },
  {
    role: "Site Reliability Engineer",
    company: "PhonePe",
    period: "Jul 2020 – Jun 2023",
    location: "Bengaluru, India",
    description:
      "Built internal platforms and automation for reliability, network operations, and access management.",
    achievements: [
      "Built a User Management System with FastAPI, React, and MySQL — system design, database design, and backend development",
      "Automated VPN provisioning with F5 BIG-IP, Ansible, and Python, integrated with the User Management System",
      "Developed NetOps/SRE tooling for automation, reliability, DCIM, IPAM, and monitoring",
      "Automated network fabric bootstrap and deployment with Python, Ansible, DCIM/IPAM, and LibreNMS",
      "Worked across JunOS firewalls, Cumulus OS switches, and BGP with FRRouting",
    ],
  },
];

export const philosophyPoints = [
  {
    title: "Systems Thinking",
    description:
      "Evaluating solutions through cost, performance, maintainability, scalability, and business impact.",
    icon: "brain",
  },
  {
    title: "Data-Driven Decisions",
    description:
      "Analytical by nature, preferring informed decisions backed by data and measurable outcomes.",
    icon: "bar-chart-3",
  },
  {
    title: "Operational Excellence",
    description:
      "Combining deep technical knowledge with practical focus on reliability and scalability.",
    icon: "target",
  },
  {
    title: "Continuous Growth",
    description:
      "Pursuing objectives with discipline across career, technical skills, and personal development.",
    icon: "trending-up",
  },
];
