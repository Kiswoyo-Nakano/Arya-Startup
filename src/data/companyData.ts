import {
  NavItem,
  MetricItem,
  ServiceItem,
  ProductItem,
  CaseStudy,
  TeamMember,
  JobOpening,
  BlogPost,
  Testimonial,
  OfficeLocation,
  FaqItem,
} from '../types';

export const COMPANY_INFO = {
  name: 'Arya Startup',
  legalName: 'PT Arya Teknologi Nusantara',
  taglineId: 'Inovasi Teknologi Cerdas & Solusi Digital Skala Global',
  taglineEn: 'Next-Gen Enterprise Digital & AI Solutions for Global Scale',
  establishedYear: 2021,
  employeesCount: '140+ Talenta Teknologi',
  headquarters: 'Jl. Cinta lama bersemi, Gedung mertua Indah, lantai mana aja',
  contactEmail: 'contact@aryastartup.com',
  businessEmail: 'enterprise@aryastartup.com',
  careerEmail: 'careers@aryastartup.com',
  phone: '+62 813 1609 7732',
  whatsapp: '+62 813 1609 7732',
  fundingStage: 'Series A ($12.5M - Led by Alpha Tech Ventures)',
  certifications: ['ISO 27001:2022', 'SOC 2 Type II', 'PCI-DSS Compliant', 'AWS Premier Partner', 'Google Cloud Premier Partner', 'NVIDIA Inception Member'],
};

export const NAV_ITEMS: NavItem[] = [
  { id: 'hero', labelId: 'Beranda', labelEn: 'Home', href: '#hero' },
  { id: 'about', labelId: 'Tentang Kami', labelEn: 'About Us', href: '#about' },
  { id: 'management', labelId: 'Profil Manajemen', labelEn: 'Management Profile', href: '#management' },
  { id: 'projects', labelId: 'Proyek', labelEn: 'Projects', href: '#projects' },
  { id: 'testimonials', labelId: 'Testimoni', labelEn: 'Testimonials', href: '#testimonials' },
];

export const KEY_METRICS: MetricItem[] = [
  {
    value: '160+',
    suffix: '',
    labelId: 'Enterprise & Scale-Up Klien',
    labelEn: 'Enterprise & Scale-Up Clients',
    descriptionId: 'Dipercaya oleh perbankan, logistik, telco, dan unicorn di Asia Pasifik.',
    descriptionEn: 'Trusted by banking, logistics, telco, and unicorns across APAC.',
  },
  {
    value: '99.98%',
    suffix: '',
    labelId: 'SLA Availability & Uptime',
    labelEn: 'SLA Availability & Uptime',
    descriptionId: 'Infrastruktur cloud berkecepatan tinggi dengan jaminan reliabilitas maksimal.',
    descriptionEn: 'High-speed cloud infrastructure with guaranteed maximum reliability.',
  },
  {
    value: '$52M+',
    suffix: '',
    labelId: 'Nilai Efisiensi Klien',
    labelEn: 'Client Efficiency Value Generated',
    descriptionId: 'Total biaya operasional berhasil dihemat melalui automasi AI dan cloud modern.',
    descriptionEn: 'Total operational costs saved through AI automation and modern cloud architecture.',
  },
  {
    value: '12+',
    suffix: 'Negara',
    labelId: 'Jangkauan Operasi Global',
    labelEn: 'Global Operating Markets',
    descriptionId: 'Layanan aktif di Indonesia, Singapura, Malaysia, Australia, hingga Jepang.',
    descriptionEn: 'Active deployments in Indonesia, Singapore, Malaysia, Australia, to Japan.',
  },
];

export const CLIENT_LOGOS = [
  { name: 'Bank Nusantara Digital', tag: 'Fintech Tier 1' },
  { name: 'Telco Global Asia', tag: 'Telecommunications' },
  { name: 'LogisNex Cargo', tag: 'Supply Chain' },
  { name: 'Medika AI Health', tag: 'HealthTech' },
  { name: 'Nusantara Retail Corp', tag: 'Enterprise Commerce' },
  { name: 'Fintech Capital Asia', tag: 'Venture & Wealth' },
  { name: 'Inovasi Finansial Utama', tag: 'WealthTech' },
  { name: 'Aero Trans Global', tag: 'Aviation Logistics' },
];

export const PRODUCTS_DATA: ProductItem[] = [
  {
    id: 'arya-ai-matrix',
    name: 'AryaAI Matrix™',
    badge: 'Enterprise AI Agent Platform',
    taglineId: 'Orkestrasi AI Otonom untuk Otomasi Alur Kerja Skala Korporasi',
    taglineEn: 'Autonomous AI Orchestration for Enterprise-Grade Workflow Automation',
    descId: 'Platform engine multi-agent yang menghubungkan LLM tercanggih, data internal terenkripsi, dan automasi proses bisnis tanpa celah keamanan.',
    descEn: 'A state-of-the-art multi-agent engine connecting enterprise LLMs, encrypted proprietary data, and seamless business process automation.',
    metrics: [
      { labelId: 'Kecepatan Respons', labelEn: 'Response Speed', value: '< 240ms' },
      { labelId: 'Akurasi Ekstraksi', labelEn: 'Extraction Accuracy', value: '99.4%' },
      { labelId: 'Konektor API', labelEn: 'Ready Connectors', value: '80+ Apps' },
    ],
    keyFeaturesId: [
      'Self-healing Multi-Agent Decision Tree',
      'Zero-Data Retention & On-Premises LLM Deploy Option',
      'Real-time RAG (Retrieval-Augmented Generation) Terdistribusi',
      'Audit Trail Kepatuhan Regulasi & Human-in-the-Loop Safeguards',
    ],
    keyFeaturesEn: [
      'Self-healing Multi-Agent Decision Tree',
      'Zero-Data Retention & On-Premises LLM Deploy Option',
      'Distributed Real-Time RAG (Retrieval-Augmented Generation)',
      'Regulatory Compliance Audit Trails & Human-in-the-Loop Safeguards',
    ],
    architecturePreview: [
      'Layer 1: Enterprise Data Ingestion (Kafka + PostgreSQL CDC)',
      'Layer 2: Semantic Vector Engine (HNSW + Qdrant Cluster)',
      'Layer 3: Cognitive Agent Reasoning (MoE LLM Router)',
      'Layer 4: Action Dispatcher & SOC2 Security Sandbox',
    ],
    codeSnippet: `// AryaAI Matrix Agent Orchestration SDK
import { AryaMatrixAgent, VectorPipeline } from '@arya/matrix-core';

const matrixAgent = new AryaMatrixAgent({
  tenantId: 'enterprise-bank-prod',
  securityLevel: 'military-zero-trust',
  llmRouter: 'hybrid-reasoning-v3',
});

const response = await matrixAgent.executeWorkflow({
  task: 'fraud_detection_and_auto_triage',
  payload: { transactionId: 'TXN-909241', amountUSD: 145000 },
  requireComplianceApproval: false,
});`,
    iconName: 'Cpu',
    targetMarketId: 'Perbankan, Asuransi, E-Commerce, dan Layanan Publik',
    targetMarketEn: 'Banking, Insurance, E-Commerce, and Public Sector',
  },
  {
    id: 'arya-scale-cloud',
    name: 'AryaScale Cloud™',
    badge: 'Multi-Cloud FinOps & Mesh',
    taglineId: 'Orkestrasi Kubernetes & FinOps Cloud Otomatis Hemat Biaya hingga 45%',
    taglineEn: 'Automated Multi-Cloud Kubernetes & FinOps Engine Saving up to 45% Infra Costs',
    descId: 'Sistem manajemen klaster cerdas yang secara otonom memprediksi lonjakan trafik, mengoptimalkan alokasi spot instance, dan menjaga 0-downtime.',
    descEn: 'An intelligent cluster management system that autonomously predicts traffic surges, optimizes spot instance provisioning, and ensures zero downtime.',
    metrics: [
      { labelId: 'Penghematan Biaya', labelEn: 'Average Cost Reduction', value: '38-45%' },
      { labelId: 'Deploy Latency', labelEn: 'Deployment Latency', value: '45 Detik' },
      { labelId: 'Disaster Failover', labelEn: 'Auto Failover', value: '< 3.2 Detik' },
    ],
    keyFeaturesId: [
      'Predictive Auto-Scaling berbasis Machine Learning',
      'Multi-Cloud Traffic Shifting (AWS, GCP, Azure, On-Prem)',
      'Real-time FinOps Cost Leak Detection & Recommendations',
      'GitOps Continuous Delivery dengan Automated Rollback',
    ],
    keyFeaturesEn: [
      'Machine Learning-Driven Predictive Auto-Scaling',
      'Seamless Multi-Cloud Traffic Shifting (AWS, GCP, Azure, On-Prem)',
      'Real-time FinOps Cost Leak Detection & Optimization',
      'GitOps Continuous Delivery with Instant Automated Rollback',
    ],
    architecturePreview: [
      'Control Plane: Global Anycast eBPF Load Balancer',
      'Worker Mesh: Distributed Cilium Service Mesh',
      'Intelligence: FinOps Heuristic Optimizer Daemon',
      'Telemetry: High-throughput Prometheus + Grafana Agent',
    ],
    codeSnippet: `// AryaScale FinOps Cluster Optimizer
import { AryaCluster, AutoScalePolicy } from '@arya/scale-mesh';

const cluster = new AryaCluster({
  regions: ['ap-southeast-1', 'ap-southeast-3'],
  targetBudgetUSD: 12000,
  maxSurgeTraffic: '10x-baseline',
});

await cluster.applyOptimizationRule(AutoScalePolicy.SPOT_SURGE_BALANCE);`,
    iconName: 'CloudLightning',
    targetMarketId: 'SaaS Platform, Unicorn Tech, High-Volume E-Commerce',
    targetMarketEn: 'SaaS Platforms, Tech Unicorns, High-Volume E-Commerce',
  },
  {
    id: 'arya-shield-cyber',
    name: 'AryaShield Cyber™',
    badge: 'Next-Gen Cybersecurity',
    taglineId: 'Proteksi Ancaman Siber Real-Time dengan Arsitektur Zero-Trust Cerdas',
    taglineEn: 'Real-Time Cyber Threat Defense with Intelligent Zero-Trust Architecture',
    descId: 'Solusi pertahanan siber terpadu dengan deteksi anomali AI, enkripsi kuantum-ready, dan kepatuhan otomatis UU Perlindungan Data Pribadi (PDP).',
    descEn: 'Unified cybersecurity defense featuring AI anomaly detection, quantum-ready encryption, and automated Indonesian PDP/GDPR compliance.',
    metrics: [
      { labelId: 'Deteksi Ancaman', labelEn: 'Threat Detection Time', value: '< 150ms' },
      { labelId: 'False Positive', labelEn: 'False Positive Rate', value: '0.002%' },
      { labelId: 'Sertifikasi Kepatuhan', labelEn: 'Compliance Ready', value: '100%' },
    ],
    keyFeaturesId: [
      'Behavioral AI WAF (Web Application Firewall) Adaptif',
      'Automated Vulnerability Scanner & Penetration Testing',
      'End-to-End Field-Level Encryption & Tokenization',
      'Modul Kepatuhan UU PDP (Data Privacy) & ISO 27001 Terintegrasi',
    ],
    keyFeaturesEn: [
      'Adaptive Behavioral AI WAF (Web Application Firewall)',
      'Continuous Vulnerability Scanner & Automated Pen-Testing',
      'End-to-End Field-Level Encryption & Tokenization',
      'Integrated Indonesian PDP Act & ISO 27001 Compliance Dashboard',
    ],
    architecturePreview: [
      'Edge Defense: Global DDoS Mitigation Shield',
      'Behavior Engine: Real-time Neural Threat Classifier',
      'Identity Vault: Zero-Trust MFA & Hardware Key FIDO2',
      'SIEM Connector: Splunk, Datadog & Custom Syslog Feeds',
    ],
    codeSnippet: `// AryaShield Threat Interceptor
import { AryaShield, SecurityPolicy } from '@arya/shield-core';

export const shield = new AryaShield({
  mode: SecurityPolicy.STRICT_ZERO_TRUST,
  enablePDPDataSanitization: true,
  blockMaliciousBotScoreThreshold: 0.85,
});

shield.onThreatDetected((event) => {
  console.log('Mitigated cyber anomaly:', event.ip, event.threatType);
});`,
    iconName: 'ShieldCheck',
    targetMarketId: 'Institusi Finansial, Pemerintahan, Korporasi Multinasional',
    targetMarketEn: 'Financial Institutions, Government, Multinational Corporations',
  },
  {
    id: 'arya-flow-erp',
    name: 'AryaFlow Core™',
    badge: 'Composable ERP & API Engine',
    taglineId: 'Mesin Transaksi & Operasional Bisnis Headless Berkecepatan Tinggi',
    taglineEn: 'Headless High-Throughput Business Operations & Transaction Core',
    descId: 'Backend ERP modular untuk mengelola rantai pasok, multi-warehouse, invoicing terintegrasi faktur pajak elektronik, dan analitik pendapatan real-time.',
    descEn: 'Modular headless ERP engine managing supply chain, multi-warehouse, electronic tax integration, and real-time revenue analytics.',
    metrics: [
      { labelId: 'Throughput Transaksi', labelEn: 'Transaction Throughput', value: '25K TPS' },
      { labelId: 'Sinkronisasi Data', labelEn: 'Data Sync Latency', value: '< 100ms' },
      { labelId: 'Modul Siap Pakai', labelEn: 'Prebuilt Modules', value: '45+ Modul' },
    ],
    keyFeaturesId: [
      'Headless API-First Architecture (GraphQL & REST)',
      'Otomasi E-Faktur Pajak & Integrasi Perbankan Host-to-Host',
      'Smart Multi-Warehouse Routing dengan Prediksi Stok',
      'Real-time Financial Ledger dengan Double-Entry Otomatis',
    ],
    keyFeaturesEn: [
      'Headless API-First Architecture (GraphQL & REST)',
      'Automated E-Invoicing & Host-to-Host Banking Connectivity',
      'Smart Multi-Warehouse Routing with AI Demand Forecasting',
      'Real-time Double-Entry Financial Ledger',
    ],
    architecturePreview: [
      'Ingress: High-Speed Event Bus (RabbitMQ + Apache Flink)',
      'Core Engine: Rust & Go Microservices Architecture',
      'Database: Distributed Aurora PostgreSQL Cluster',
      'Integration: Prebuilt Connectors for SAP, Oracle, Xero',
    ],
    codeSnippet: `// AryaFlow Headless Order & Ledger Pipeline
import { AryaFlowLedger, InvoiceGenerator } from '@arya/flow-core';

const orderPipeline = new AryaFlowLedger();
await orderPipeline.processEnterpriseOrder({
  orderId: 'PO-883192',
  warehouseSource: 'WH-JAKARTA-01',
  autoGenerateTaxInvoice: true,
  syncToBankHostToHost: true,
});`,
    iconName: 'Layers',
    targetMarketId: 'Distributor Skala Besar, Ritel Terpadu, Manufaktur Modern',
    targetMarketEn: 'Large-scale Distributors, Integrated Retail, Modern Manufacturing',
  },
];

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'custom-software',
    titleId: 'Rekayasa Perangkat Lunak & SaaS Enterprise',
    titleEn: 'Enterprise Software & Custom SaaS Engineering',
    shortDescId: 'Pengembangan aplikasi web, backend microservices, dan sistem mission-critical tangguh dengan arsitektur modern.',
    shortDescEn: 'Development of robust web applications, microservices backends, and mission-critical systems with modern architecture.',
    fullDescId: 'Kami merancang dan membangun platform digital berskala besar yang siap menangani jutaan pengguna harian. Mengedepankan clean architecture, domain-driven design (DDD), dan pengujian otomatis ketat untuk stabilitas 24/7.',
    fullDescEn: 'We architect and build high-scale digital platforms ready for millions of daily active users. Prioritizing clean architecture, domain-driven design (DDD), and rigorous automated testing.',
    iconName: 'Code2',
    category: 'engineering',
    featuresId: [
      'Full-Stack Web & Mobile App Development (React, Next.js, Flutter, React Native)',
      'Microservices & Event-Driven Architecture (Go, Node.js, Rust, Kafka)',
      'Legacy Modernization & Database Migration Tanpa Downtime',
      'Penerapan Clean Code & Comprehensive Unit/E2E Testing',
    ],
    featuresEn: [
      'Full-Stack Web & Mobile App Development (React, Next.js, Flutter, React Native)',
      'Microservices & Event-Driven Architecture (Go, Node.js, Rust, Kafka)',
      'Zero-Downtime Legacy Modernization & Database Migration',
      'Clean Code Practices & Comprehensive Automated Testing',
    ],
    techStack: ['TypeScript', 'React', 'Go', 'Rust', 'PostgreSQL', 'Redis', 'Docker'],
    deliverablesId: ['Source Code Lengkap (Hak Cipta 100% Klien)', 'Dokumentasi Arsitektur & API Swagger', 'CI/CD Pipeline Otomatis', 'Garansi SLA Pemeliharaan 12 Bulan'],
    deliverablesEn: ['Full Source Code (100% Client IP Ownership)', 'Complete Architecture & Swagger API Specs', 'Automated CI/CD Deployment Pipelines', '12-Month Maintenance SLA Warranty'],
  },
  {
    id: 'ai-machine-learning',
    titleId: 'Kecerdasan Buatan (AI) & Machine Learning Terapan',
    titleEn: 'Applied AI & Enterprise Machine Learning',
    shortDescId: 'Solusi generative AI, RAG kustom, computer vision, dan predictive analytics yang terintegrasi langsung ke proses bisnis Anda.',
    shortDescEn: 'Custom generative AI solutions, private RAG pipelines, computer vision, and predictive analytics integrated into your business.',
    fullDescId: 'Mentransformasi data mentah korporasi menjadi keunggulan kompetitif. Kami membangun model AI yang aman, akurat, dan patuh terhadap privasi data tanpa membocorkan rahasia dagang ke publik LLM.',
    fullDescEn: 'Transforming corporate raw data into sustained competitive advantage. We build secure, accurate, and privacy-compliant AI models without exposing intellectual property to public models.',
    iconName: 'Sparkles',
    category: 'ai',
    featuresId: [
      'Custom LLM Fine-Tuning & Private Enterprise RAG Architecture',
      'Autonomous Business Workflow Agents & Semantic Search Engines',
      'Computer Vision untuk Quality Control & Pengenalan Objek',
      'Predictive Analytics untuk Churn Prediction & Peramalan Permintaan',
    ],
    featuresEn: [
      'Custom LLM Fine-Tuning & Private Enterprise RAG Architecture',
      'Autonomous Business Workflow Agents & Semantic Search Engines',
      'Computer Vision for Industrial Quality Control & Object Detection',
      'Predictive Analytics for Churn Prediction & Demand Forecasting',
    ],
    techStack: ['Python', 'PyTorch', 'LangChain', 'Qdrant', 'HuggingFace', 'FastAPI'],
    deliverablesId: ['Model AI Terlatih & Terverifikasi', 'API Gateway AI dengan Enkripsi', 'Dashboard Monitoring Model & Drift Detection', 'Pelatihan Internal Tim Klien'],
    deliverablesEn: ['Trained & Benchmarked AI Models', 'Encrypted AI Inference API Gateway', 'Real-time Model Monitoring & Drift Dashboards', 'Comprehensive Internal Staff Training'],
  },
  {
    id: 'cloud-devops',
    titleId: 'Infrastruktur Cloud, DevOps & FinOps',
    titleEn: 'Cloud Infrastructure, DevOps & FinOps Optimization',
    shortDescId: 'Arsitektur cloud resilien, otomatisasi CI/CD, Kubernetes orchestration, dan optimasi efisiensi pengeluaran server.',
    shortDescEn: 'Resilient cloud architecture, CI/CD automation, Kubernetes orchestration, and cloud cost efficiency optimization.',
    fullDescId: 'Sebagai partner resmi AWS dan Google Cloud, kami membantu perusahaan mendesain infrastruktur yang tahan terhadap lonjakan trafik ekstrem, hemat biaya, dan memiliki sistem pemulihan bencana (DR) seketika.',
    fullDescEn: 'As premier AWS and Google Cloud partners, we help enterprises design infrastructure resilient to traffic surges, highly cost-effective, and equipped with instant disaster recovery.',
    iconName: 'Server',
    category: 'cloud',
    featuresId: [
      'Multi-Cloud & Hybrid Cloud Architecture (AWS, GCP, Azure, Alibaba)',
      'Infrastructure as Code (Terraform, Pulumi, Ansible)',
      'Kubernetes Deployment, GitOps (ArgoCD), & Service Mesh (Istio)',
      'Cloud FinOps Audit: Mengurangi Pemborosan Biaya hingga 40%',
    ],
    featuresEn: [
      'Multi-Cloud & Hybrid Cloud Architecture (AWS, GCP, Azure, Alibaba)',
      'Infrastructure as Code (Terraform, Pulumi, Ansible)',
      'Kubernetes Deployment, GitOps (ArgoCD), & Service Mesh (Istio)',
      'Cloud FinOps Audit: Eliminating Infra Waste by up to 40%',
    ],
    techStack: ['Kubernetes', 'Terraform', 'AWS', 'GCP', 'ArgoCD', 'Prometheus'],
    deliverablesId: ['IaC Repository Siap Deploy', 'Arsitektur Multi-Region Active-Active', 'Disaster Recovery Plan Dokumen', '24/7 Monitoring Alerting System'],
    deliverablesEn: ['Production-ready IaC Repositories', 'Multi-Region Active-Active Setup', 'Disaster Recovery Protocol Documentation', '24/7 Real-Time Alerting Integration'],
  },
  {
    id: 'cybersecurity-audit',
    titleId: 'Keamanan Siber, Pentest & Kepatuhan Regulasi',
    titleEn: 'Cybersecurity, Pen-Testing & Regulatory Compliance',
    shortDescId: 'Audit keamanan menyeluruh, penetration testing aplikasi/infrastruktur, dan pendampingan sertifikasi ISO 27001 & UU PDP.',
    shortDescEn: 'Holistic security audits, full penetration testing, and ISO 27001 / Indonesian PDP Act compliance assistance.',
    fullDescId: 'Melindungi aset digital paling berharga perusahaan Anda dari serangan siber modern, ransomware, dan kebocoran data dengan metodologi pertahanan berlapis (defense-in-depth).',
    fullDescEn: 'Protecting your most valuable digital assets from modern cyber attacks, ransomware, and data breaches with defense-in-depth methodologies.',
    iconName: 'ShieldAlert',
    category: 'security',
    featuresId: [
      'Comprehensive Web, Mobile & Network Penetration Testing (Blackbox & Graybox)',
      'Source Code Security Review & Static Application Security Testing (SAST)',
      'Pendampingan Kepatuhan UU Perlindungan Data Pribadi (PDP) & GDPR',
      'Penyusunan Security Operations Center (SOC) & Incident Response SOP',
    ],
    featuresEn: [
      'Comprehensive Web, Mobile & Network Penetration Testing',
      'Source Code Security Review & SAST/DAST Analysis',
      'Full Compliance Advisory for Indonesian PDP Act & GDPR',
      'Security Operations Center (SOC) Setup & Incident Response SOPs',
    ],
    techStack: ['BurpSuite Pro', 'SonarQube', 'Wazuh', 'Trivy', 'HashiCorp Vault'],
    deliverablesId: ['Laporan Audit Keamanan Lengkap & Solusi Remediasi', 'Sertifikat Bebas Kerentanan Kritis (VAPT Certificate)', 'Template Kebijakan Keamanan Internal', 'Sesi Rekomendasi Tim Manajemen'],
    deliverablesEn: ['Detailed Security Audit & Remediation Guide', 'Official Clean Penetration Testing Certificate', 'Internal Security Governance Policy Templates', 'Executive Remediation Debrief Session'],
  },
  {
    id: 'ui-ux-product-design',
    titleId: 'Desain Produk Digital, UI/UX & Design System',
    titleEn: 'Digital Product Design, UI/UX & Design Systems',
    shortDescId: 'Riset pengguna mendalam, antarmuka intuitif berkonversi tinggi, dan sistem desain modular yang mempercepat pengembangan produk.',
    shortDescEn: 'In-depth user research, high-converting intuitive UI/UX, and modular design systems that accelerate product delivery.',
    fullDescId: 'Menggabungkan keindahan visual dengan kenyamanan pengguna. Kami memastikan setiap pixel memiliki tujuan bisnis yang terukur, dari onboarding yang mulus hingga retensi pengguna yang tinggi.',
    fullDescEn: 'Blending visual craftsmanship with frictionless user experience. We ensure every pixel serves a measurable business goal, from seamless onboarding to high user retention.',
    iconName: 'Palette',
    category: 'design',
    featuresId: [
      'User Research, User Journey Mapping & Usability Testing',
      'High-Fidelity Wireframes, Interactive Prototyping di Figma',
      'Scalable Design System Terintegrasi dengan Komponen Kode Frontend',
      'Optimasi Konversi UI (CRO) & Accessibility (WCAG 2.1 AA)',
    ],
    featuresEn: [
      'User Research, User Journey Mapping & Usability Testing',
      'High-Fidelity Wireframes & Interactive Prototyping in Figma',
      'Scalable Design System Synced with Frontend Code Components',
      'Conversion Rate Optimization (CRO) & WCAG 2.1 AA Accessibility',
    ],
    techStack: ['Figma', 'Tokens Studio', 'Storybook', 'Tailwind', 'Hotjar'],
    deliverablesId: ['File Figma Master Rapi & Berstruktur', 'Design System Library Komprehensif', 'Dokumentasi Hand-off Developer', 'Prototipe Interaktif Siap Uji Pengguna'],
    deliverablesEn: ['Structured Master Figma Design Files', 'Comprehensive Design System Library', 'Developer Hand-off Documentation', 'Clickable Interactive Prototype for User Testing'],
  },
  {
    id: 'data-analytics-bi',
    titleId: 'Big Data Pipeline & Business Intelligence Dashboard',
    titleEn: 'Big Data Pipelines & Business Intelligence Dashboards',
    shortDescId: 'Arsitektur data lakehouse modern, pipeline ETL berkecepatan tinggi, dan dashboard analitik eksekutif real-time.',
    shortDescEn: 'Modern data lakehouse architecture, high-speed ETL pipelines, and real-time executive analytics dashboards.',
    fullDescId: 'Menyatukan silo data yang terfragmentasi di berbagai sistem menjadi Single Source of Truth. Membantu jajaran manajemen mengambil keputusan strategis berdasarkan data yang akurat dalam hitungan detik.',
    fullDescEn: 'Unifying fragmented data silos across different systems into a reliable Single Source of Truth. Empowering leadership with accurate data-driven decisions in seconds.',
    iconName: 'BarChart3',
    category: 'data',
    featuresId: [
      'Modern Data Stack Architecture (Snowflake, BigQuery, ClickHouse)',
      'Real-Time ETL / ELT Streaming Pipelines (dbt, Apache Airflow, Kafka)',
      'Interactive Executive Dashboards & Custom KPI Trackers',
      'Customer 360 Data Modeling & Cohort Retention Analytics',
    ],
    featuresEn: [
      'Modern Data Stack Architecture (Snowflake, BigQuery, ClickHouse)',
      'Real-Time ETL / ELT Streaming Pipelines (dbt, Apache Airflow, Kafka)',
      'Interactive Executive Dashboards & Custom KPI Trackers',
      'Customer 360 Data Modeling & Cohort Retention Analytics',
    ],
    techStack: ['ClickHouse', 'BigQuery', 'dbt', 'Airflow', 'Apache Superset', 'Tableau'],
    deliverablesId: ['Arsitektur Data Warehouse Terpusat', 'Dashboard BI Interaktif Siap Pakai', 'Pipeline Sinkronisasi Otomatis', 'Katalog Data & Kamus Metrik Bisnis'],
    deliverablesEn: ['Centralized Data Warehouse Infrastructure', 'Production Interactive BI Dashboards', 'Automated Synchronization Pipelines', 'Data Catalog & Metric Governance Dictionary'],
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'bank-digital-nusantara',
    client: 'Bank Digital Nusantara (BDN)',
    industryId: 'Perbankan & FinTech',
    industryEn: 'Banking & FinTech',
    category: 'fintech',
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&auto=format&fit=crop&q=80',
    logo: 'BDN',
    titleId: 'Transformasi Core Transaksi Mikro & Sistem Anti-Fraud AI untuk 4.5 Juta Nasabah',
    titleEn: 'Micro-Transaction Core Modernization & AI Anti-Fraud System for 4.5M Customers',
    summaryId: 'Arya Startup membangun ulang sistem pemrosesan transaksi berlatensi rendah dan menerapkan model deteksi penipuan real-time berbasis graf.',
    summaryEn: 'Arya Startup re-engineered low-latency transaction processing and deployed a graph-based real-time fraud detection engine.',
    problemId: 'Sistem perbankan lama mengalami lonjakan latensi hingga 3.8 detik saat tanggal gajian nasional, mengakibatkan transaksi gagal 4.2% dan keluhan nasabah meningkat tajam.',
    problemEn: 'Legacy banking systems experienced latency spikes up to 3.8s during national payday peaks, causing 4.2% failed transactions and customer friction.',
    solutionId: 'Mengimplementasikan microservices berbasis Go + Rust dengan event streaming Kafka berkinerja tinggi, didukung AryaAI Matrix untuk skoring anomali real-time di bawah 80 milidetik.',
    solutionEn: 'Deployed high-performance Go + Rust microservices with Kafka event streaming, powered by AryaAI Matrix for real-time fraud scoring under 80ms.',
    results: [
      { metric: '78%', labelId: 'Penurunan Latensi Transaksi', labelEn: 'Transaction Latency Reduction' },
      { metric: '99.99%', labelId: 'Uptime saat Lonjakan Gajian', labelEn: 'Uptime During Peak Paydays' },
      { metric: 'Rp 28 M', labelId: 'Potensi Kerugian Fraud Dicegah', labelEn: 'Potential Fraud Loss Prevented' },
      { metric: '4.8x', labelId: 'Peningkatan Kapasitas TPS', labelEn: 'Increase in Peak TPS Capacity' },
    ],
    techStack: ['Go', 'Rust', 'Apache Kafka', 'Redis Enterprise', 'PostgreSQL Cluster', 'Kubernetes'],
    testimonial: {
      quoteId: 'Kerjasama dengan Arya Startup adalah keputusan teknologi terbaik kami dalam 3 tahun terakhir. Arsitektur yang mereka bangun tidak hanya super cepat, tetapi sangat stabil menghadapi lonjakan trafik ratusan ribu transaksi per menit.',
      quoteEn: 'Partnering with Arya Startup was our best tech decision in the past 3 years. The architecture they built is blazing fast and rock-solid during peak traffic surges.',
      author: 'Ir. Hendra Kusuma, M.Kom',
      role: 'Chief Technology Officer (CTO) - Bank Digital Nusantara',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80',
    },
  },
  {
    id: 'logisnex-global-cargo',
    client: 'LogisNex Supply Chain',
    industryId: 'Logistik & Rantai Pasok',
    industryEn: 'Logistics & Supply Chain',
    category: 'logistics',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&auto=format&fit=crop&q=80',
    logo: 'LogisNex',
    titleId: 'Otomasi Rute Armada AI & Visibilitas Pengiriman Real-Time di 34 Provinsi',
    titleEn: 'AI Fleet Route Optimization & Real-Time Shipment Visibility Across 34 Provinces',
    summaryId: 'Pengembangan platform manajemen transportasi cerdas (TMS) dengan algoritma Vehicle Routing Problem (VRP) yang menghemat ribuan liter bahan bakar setiap hari.',
    summaryEn: 'Development of an intelligent TMS with dynamic Vehicle Routing Problem (VRP) algorithms saving thousands of liters of fuel daily.',
    problemId: 'Penjadwalan 2.400 truk kargo dilakukan secara manual dan terpisah, menyebabkan inefisiensi rute, keterlambatan pengiriman 18%, dan pembengkakan biaya solar armada.',
    problemEn: 'Dispatching 2,400 cargo trucks manually caused routing inefficiencies, 18% delivery delays, and inflated operational fuel expenditures.',
    solutionId: 'Membangun AryaFlow TMS terintegrasi GPS telemetry IoT, optimasi rute dinamis berbasis kondisi cuaca dan lalu lintas real-time, serta aplikasi driver offline-first.',
    solutionEn: 'Built AryaFlow TMS integrating IoT GPS telemetry, dynamic weather/traffic route optimization, and an offline-first mobile driver application.',
    results: [
      { metric: '34.5%', labelId: 'Penghematan Biaya Bahan Bakar', labelEn: 'Fuel Cost Savings' },
      { metric: '96.8%', labelId: 'On-Time Delivery Rate', labelEn: 'On-Time Delivery Rate' },
      { metric: '2.400+', labelId: 'Truk Terhubung Real-Time', labelEn: 'Fleet Trucks Connected' },
      { metric: '1.2 Jam', labelId: 'Pangkas Waktu Perjalanan / Rute', labelEn: 'Travel Time Saved per Route' },
    ],
    techStack: ['TypeScript', 'Flutter', 'Python FastAPI', 'ClickHouse', 'Google Maps Fleet API', 'Docker'],
    testimonial: {
      quoteId: 'Arya Startup memahami kompleksitas logistik maritim dan darat di Indonesia. Penghematan biaya operasional sebesar 34% terasa nyata sejak kuartal pertama implementasi.',
      quoteEn: 'Arya Startup truly understands Indonesian logistics complexity. The 34% operational cost saving was felt immediately from the very first quarter.',
      author: 'Bambang Wijanarko, S.T., MBA',
      role: 'Chief Operating Officer (COO) - LogisNex Global',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80',
    },
  },
  {
    id: 'medika-ai-health',
    client: 'MedikaHealth Nusantara',
    industryId: 'Kesehatan & Telemedisin',
    industryEn: 'Healthcare & Telemedicine',
    category: 'health',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&auto=format&fit=crop&q=80',
    logo: 'MedikaAI',
    titleId: 'Platform Triase Pasien Otomatis & Rekam Medis Elektronik Terenkripsi',
    titleEn: 'Automated Patient Triage Platform & Encrypted Electronic Health Records',
    summaryId: 'Solusi AI asisten klinis terintegrasi standar SatuSehat Kemenkes dengan enkripsi zero-knowledge untuk melindungi privasi pasien.',
    summaryEn: 'AI clinical assistant platform compliant with Indonesian SatuSehat ministry standards and zero-knowledge privacy encryption.',
    problemId: 'Antrean IGD dan poliklinik rumah sakit membludak, dokter menghabiskan 40% waktu untuk entri data manual ketimbang merawat pasien.',
    problemEn: 'Emergency room and clinic queues were overwhelmed, with physicians spending 40% of their time on manual administrative documentation.',
    solutionId: 'Menerapkan AryaAI Voice-to-Clinical Notes dan sistem triase cerdas yang memprioritaskan tingkat kegawatan pasien secara otomatis sesuai panduan medis terakreditasi.',
    solutionEn: 'Deployed AryaAI Voice-to-Clinical Notes and intelligent automated triage prioritizing patient acuity in full compliance with clinical standards.',
    results: [
      { metric: '65%', labelId: 'Pangkas Waktu Administrasi Dokter', labelEn: 'Doctor Admin Time Saved' },
      { metric: '1.8 Juta', labelId: 'Pasien Terlayani Cepat', labelEn: 'Patients Served Seamlessly' },
      { metric: '100%', labelId: 'Kepatuhan Regulasi SatuSehat', labelEn: 'SatuSehat Compliance Score' },
      { metric: '4.9/5.0', labelId: 'Kepuasan Pasien & Nakes', labelEn: 'Patient & Doctor Satisfaction' },
    ],
    techStack: ['Python', 'React Next.js', 'WebRTC', 'PostgreSQL with Row-Level Security', 'HL7 FHIR API'],
    testimonial: {
      quoteId: 'Sistem rekam medis dan triase AI dari Arya Startup membantu ribuan dokter kami fokus pada hal terpenting: menyembuhkan pasien dengan data yang akurat.',
      quoteEn: 'Arya Startup EHR and AI triage systems freed our thousands of doctors to focus on what matters most: caring for patients with accurate data.',
      author: 'dr. Farah Anggraini, Sp.A, M.Kes',
      role: 'Head of Clinical Innovation - MedikaHealth',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&auto=format&fit=crop&q=80',
    },
  },
  {
    id: 'nusantara-retail-omnichannel',
    client: 'Nusantara Retail Group',
    industryId: 'Ritel & E-Commerce',
    industryEn: 'Retail & E-Commerce',
    category: 'ecommerce',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&auto=format&fit=crop&q=80',
    logo: 'NusantaraRetail',
    titleId: 'Modernisasi Omnichannel E-Commerce & Sinkronisasi Stok 350 Toko Fisik',
    titleEn: 'Omnichannel Commerce Modernization & Stock Sync Across 350 Physical Stores',
    summaryId: 'Integrasi platform belanja online headless dengan POS di ratusan gerai fisik dengan latensi update inventaris di bawah 1 detik.',
    summaryEn: 'Headless commerce integration with in-store POS across hundreds of retail outlets with sub-second inventory synchronization.',
    problemId: 'Sering terjadi over-selling dan selisih stok antara aplikasi online dengan toko fisik, merusak reputasi brand dan menyebabkan pembatalan pesanan 6.5%.',
    problemEn: 'Frequent over-selling and stock discrepancies between mobile apps and physical outlets caused brand friction and 6.5% order cancellation rates.',
    solutionId: 'Membangun arsitektur headless commerce berbasis microservices dengan Event Mesh, modul Flash Sale resilien, dan sistem loyalti berbasis AI.',
    solutionEn: 'Constructed a headless commerce microservices engine with Event Mesh, resilient flash sale protection, and an AI personalization loyalty engine.',
    results: [
      { metric: '3.2x', labelId: 'Pertumbuhan Transaksi Online (GMV)', labelEn: 'Online GMV Growth' },
      { metric: '0.2%', labelId: 'Tingkat Pembatalan (Turun Drastis)', labelEn: 'Order Cancellation Rate (Dropped)' },
      { metric: '< 500ms', labelId: 'Sinkronisasi Stok Real-Time', labelEn: 'Real-Time Stock Sync Speed' },
      { metric: '42%', labelId: 'Kenaikan Repeat Order Pelanggan', labelEn: 'Customer Repeat Order Surge' },
    ],
    techStack: ['Next.js', 'Go', 'GraphQL Mesh', 'Elasticsearch', 'Redis Cluster', 'AWS Fargate'],
    testimonial: {
      quoteId: 'Kampanye tanggal kembar 11.11 dan 12.12 kami berjalan tanpa kendala sedikitpun berkat infrastruktur tangguh dari Arya Startup.',
      quoteEn: 'Our mega 11.11 and 12.12 shopping festival campaigns ran flawlessly with zero downtime thanks to Arya Startup resilient infrastructure.',
      author: 'Kevin Setiawan, B.Com',
      role: 'VP of Digital Commerce - Nusantara Retail Group',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&auto=format&fit=crop&q=80',
    },
  },
];

export const COMPANY_MILESTONES = [
  {
    year: '2021',
    titleId: 'Kelahiran Arya Startup & Pendanaan Awal',
    titleEn: 'Founding of Arya Startup & Seed Funding',
    descId: 'Didirikan di Jakarta oleh 4 insinyur senior alumni Silicon Valley dan unicorn regional, mendapatkan $1.8M pendanaan awal.',
    descEn: 'Founded in Jakarta by 4 veteran engineers from Silicon Valley and regional unicorns, securing $1.8M seed round.',
  },
  {
    year: '2023',
    titleId: 'Series A $12.5M & Peluncuran AryaScale Cloud',
    titleEn: 'Series A $12.5M & AryaScale Cloud Launch',
    descId: 'Ekspansi tim menjadi 70+ orang, meluncurkan platform FinOps Cloud pertama di Indonesia, dan meraih sertifikasi ISO 27001.',
    descEn: 'Team expansion to 70+ members, launching Indonesia first native Cloud FinOps engine and obtaining ISO 27001 accreditation.',
  },
  {
    year: '2024',
    titleId: 'Peluncuran AryaAI Matrix & Ekspansi Asia Tenggara',
    titleEn: 'AryaAI Matrix Release & Southeast Asia Expansion',
    descId: 'Membuka kantor regional di Singapura, menandatangani kontrak strategis dengan 20+ bank besar dan korporasi multinasional.',
    descEn: 'Opened Singapore regional hub, signing enterprise transformation contracts with 20+ leading banks and multinational conglomerates.',
  },
  {
    year: '2025',
    titleId: 'Skala 150+ Enterprise Klien & Inovasi Zero-Trust',
    titleEn: 'Scale to 150+ Enterprise Clients & Zero-Trust Innovation',
    descId: 'Merilis AryaShield Cyber™ dengan proteksi kepatuhan UU PDP terdepan dan volume transaksi tahunan menembus Rp 50 Triliun.',
    descEn: 'Unveiled AryaShield Cyber™ with market-leading Indonesian PDP Act compliance and annual processed volume exceeding $3.2B.',
  },
  {
    year: '2026',
    titleId: 'Era AI Autonomous Enterprise & Global Scale',
    titleEn: 'Autonomous Enterprise AI Era & Global Footprint',
    descId: 'Memperluas layanan ke 12 negara dengan ekosistem 4 produk flagship terpadu dan tim riset AI mutakhir.',
    descEn: 'Expanding across 12 countries with 4 integrated flagship enterprise products and advanced AI frontier research labs.',
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'arya-pratama',
    name: 'Arya Pratama, M.Sc.',
    roleId: 'Founder & Chief Executive Officer (CEO)',
    roleEn: 'Founder & Chief Executive Officer (CEO)',
    bioId: 'Praktisi teknologi dengan 14+ tahun pengalaman memimpin transformasi digital skala besar di Silicon Valley dan Asia Tenggara.',
    bioEn: 'Technology leader with 14+ years experience driving large-scale digital transformations across Silicon Valley and Southeast Asia.',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80',
    credentials: ['Ex-Staff Engineer Google Cloud', 'Stanford MS Computer Science', 'Endeavor Entrepreneur'],
    social: { linkedin: 'https://linkedin.com', github: 'https://github.com', twitter: 'https://twitter.com' },
  },
  {
    id: 'dimas-suryo',
    name: 'Dimas Suryo, Ph.D.',
    roleId: 'Co-Founder & Chief Technology Officer (CTO)',
    roleEn: 'Co-Founder & Chief Technology Officer (CTO)',
    bioId: 'Pakar arsitektur sistem terdistribusi dan komputasi awan. Penulis beberapa publikasi internasional IEEE tentang microservices.',
    bioEn: 'Distributed systems and cloud computing expert. Author of multiple IEEE publications on low-latency microservices.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=80',
    credentials: ['Ex-Principal Architect Grab', 'PhD Distributed Systems ITB', 'AWS Community Hero'],
    social: { linkedin: 'https://linkedin.com', github: 'https://github.com' },
  },
  {
    id: 'clarissa-wijaya',
    name: 'Clarissa Wijaya, B.Eng.',
    roleId: 'VP of Artificial Intelligence Research',
    roleEn: 'VP of Artificial Intelligence Research',
    bioId: 'Memimpin tim riset AI Arya Startup dalam rekayasa LLM agentik, multimodal neural network, dan keamanan data enterprise.',
    bioEn: 'Leads Arya AI research team in agentic LLM engineering, multimodal neural networks, and zero-leak enterprise security.',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&auto=format&fit=crop&q=80',
    credentials: ['Ex-AI Lead Shopee AI Lab', 'NTU Singapore First Class Honours', 'Kaggle Grandmaster'],
    social: { linkedin: 'https://linkedin.com', github: 'https://github.com' },
  },
  {
    id: 'reza-aditya',
    name: 'Reza Aditya, S.Kom.',
    roleId: 'VP of Enterprise Engineering',
    roleEn: 'VP of Enterprise Engineering',
    bioId: 'Spesialis rekayasa keandalan situs (SRE), Kubernetes mesh, dan arsitektur perbankan berlatensi mikro.',
    bioEn: 'Site Reliability Engineering (SRE) specialist, Kubernetes mesh architect, and micro-latency banking infrastructure veteran.',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&auto=format&fit=crop&q=80',
    credentials: ['Ex-Lead SRE Tokopedia', 'Certified Kubernetes Security Specialist (CKS)', '10+ Years in Fintech'],
    social: { linkedin: 'https://linkedin.com', github: 'https://github.com' },
  },
  {
    id: 'anissa-nurul',
    name: 'Anissa Nurul, M.Des.',
    roleId: 'Head of Product Experience & UI/UX',
    roleEn: 'Head of Product Experience & UI/UX',
    bioId: 'Berpengalaman mendesain produk digital yang digunakan oleh lebih dari 20 juta pengguna aktif di seluruh Indonesia.',
    bioEn: 'Expertise designing digital products used by over 20 million active users across Southeast Asia.',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&auto=format&fit=crop&q=80',
    credentials: ['Ex-Senior Product Designer Gojek', 'RMIT Master of Design', 'Red Dot Design Awardee'],
    social: { linkedin: 'https://linkedin.com' },
  },
  {
    id: 'satria-wibowo',
    name: 'Satria Wibowo, LL.M, CISSP',
    roleId: 'Head of Cyber Defense & Compliance',
    roleEn: 'Head of Cyber Defense & Compliance',
    bioId: 'Praktisi keamanan siber bersertifikasi CISSP dengan spesialisasi kepatuhan UU PDP, regulasi Bank Indonesia, dan OJK.',
    bioEn: 'Certified CISSP cybersecurity practitioner specializing in Indonesian PDP Act, Bank Indonesia, and OJK compliance.',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&auto=format&fit=crop&q=80',
    credentials: ['CISSP & CEH Certified', 'Consultant for Indonesian Cyber Agency (BSSN)', 'Ex-PwC Cybersecurity Senior'],
    social: { linkedin: 'https://linkedin.com' },
  },
];

export const JOB_OPENINGS: JobOpening[] = [
  {
    id: 'senior-ai-agent-engineer',
    title: 'Senior AI / LLM Agent Engineer',
    departmentId: 'Riset AI & Machine Learning',
    departmentEn: 'AI Research & Machine Learning',
    locationId: 'Jakarta / Hybrid atau Remote',
    locationEn: 'Jakarta / Hybrid or Remote',
    type: 'Full-time',
    experienceId: '4+ Tahun Pengalaman',
    experienceEn: '4+ Years Experience',
    salaryRange: 'Rp 28.000.000 - Rp 45.000.000 + Stock Option',
    tags: ['Python', 'LangChain', 'FastAPI', 'Qdrant', 'RAG'],
    descriptionId: 'Kami mencari insinyur AI berbakat untuk mengembangkan platform AryaAI Matrix, merancang sistem multi-agent otonom, dan mengoptimalkan inferensi model pada infrastruktur enterprise terenkripsi.',
    descriptionEn: 'We are looking for a talented AI Engineer to build AryaAI Matrix, design autonomous multi-agent reasoning, and optimize model inference on encrypted enterprise infrastructure.',
    requirementsId: [
      'Pengalaman mendalam dengan Python, PyTorch, LangChain / LlamaIndex, dan Vector Databases (Qdrant/Pinecone).',
      'Memahami teknik fine-tuning (LoRA/QLoRA), function calling, dan evaluasi RAG benchmark.',
      'Familiar dengan deployment model menggunakan vLLM, TensorRT-LLM, atau Triton Inference Server.',
      'Kemampuan komunikasi yang baik dan berorientasi pada pemecahan masalah nyata.',
    ],
    requirementsEn: [
      'Deep hands-on experience with Python, PyTorch, LangChain / LlamaIndex, and Vector Databases.',
      'Solid understanding of fine-tuning techniques (LoRA/QLoRA), function calling, and RAG benchmarks.',
      'Familiarity with high-throughput inference engines like vLLM, TensorRT-LLM, or Triton Server.',
      'Strong problem-solving aptitude and clear collaborative communication skills.',
    ],
    benefitsId: [
      'Kompensasi kompetitif di atas rata-rata industri + Alokasi Saham Karyawan (ESOP)',
      'Asuransi Kesehatan Lengkap (Rawat Inap, Rawat Jalan, Gigi, Kacamata) untuk Anda & Keluarga',
      'Tunjangan Kerja Fleksibel (Laptop MacBook Pro M3/M4 Max + Setup Kantor Rumah)',
      'Budget Pelatihan & Sertifikasi Tahunan sebesar Rp 15.000.000',
    ],
    benefitsEn: [
      'Competitive compensation above market rate + Employee Stock Ownership Plan (ESOP)',
      'Comprehensive health insurance (Inpatient, Outpatient, Dental, Optical) for you and dependents',
      'Flexible remote/hybrid work setup + high-spec MacBook Pro workstation',
      'Annual personal learning & certification budget of IDR 15,000,000',
    ],
  },
  {
    id: 'staff-backend-golang-rust',
    title: 'Staff Backend Engineer (Go / Rust)',
    departmentId: 'Core Engineering',
    departmentEn: 'Core Engineering',
    locationId: 'Jakarta HQ (SCBD) / Hybrid',
    locationEn: 'Jakarta HQ (SCBD) / Hybrid',
    type: 'Full-time',
    experienceId: '5+ Tahun Pengalaman',
    experienceEn: '5+ Years Experience',
    salaryRange: 'Rp 30.000.000 - Rp 50.000.000 + ESOP',
    tags: ['Go', 'Rust', 'Kafka', 'PostgreSQL', 'Microservices'],
    descriptionId: 'Pimpin arsitektur backend sistem transaksi keuangan dan event streaming berkecepatan tinggi yang menangani puluhan ribu permintaan per detik dengan jaminan konsistensi data mutlak.',
    descriptionEn: 'Lead backend architecture for high-throughput transaction engines and event streaming handling tens of thousands requests/sec with strict data consistency.',
    requirementsId: [
      'Keahlian tinggi dalam Go (Golang) dan/atau Rust untuk aplikasi sistem terdistribusi.',
      'Pengalaman arsitektur message broker tingkat lanjut (Apache Kafka, RabbitMQ, NATS).',
      'Penguasaan optimasi database relasional (PostgreSQL) dan caching distributed (Redis).',
      'Familiar dengan prinsip Domain-Driven Design (DDD) dan sistem zero-downtime deploy.',
    ],
    requirementsEn: [
      'Strong mastery in Go (Golang) and/or Rust for distributed high-load applications.',
      'Deep experience with distributed message brokers (Apache Kafka, RabbitMQ, NATS).',
      'Mastery of relational database query optimization (PostgreSQL) and distributed caching (Redis).',
      'Familiarity with Domain-Driven Design (DDD) and zero-downtime deployment patterns.',
    ],
    benefitsId: [
      'Gaji & Bonus Tahunan berbasis Kinerja',
      'Kerja Fleksibel di kantor SCBD prestisius dengan fasilitas gym & catering siang',
      'BPJS Ketenagakerjaan & Asuransi Swasta Kelas 1',
      'Program cuti tahunan 18 hari + Cuti Ulang Tahun',
    ],
    benefitsEn: [
      'Top-tier salary + Performance-based Annual Bonuses',
      'Flexible hybrid schedule at premium SCBD office with gym & lunch perks',
      'Full private Tier 1 healthcare coverage',
      '18 Days annual paid leave + Birthday special leave',
    ],
  },
  {
    id: 'lead-devops-cloud-architect',
    title: 'Lead DevOps & Cloud Platform Architect',
    departmentId: 'Cloud & Infrastructure',
    departmentEn: 'Cloud & Infrastructure',
    locationId: 'Bandung Tech Hub / Remote',
    locationEn: 'Bandung Tech Hub / Remote',
    type: 'Full-time',
    experienceId: '5+ Tahun Pengalaman',
    experienceEn: '5+ Years Experience',
    salaryRange: 'Rp 28.000.000 - Rp 46.000.000',
    tags: ['Kubernetes', 'Terraform', 'AWS', 'GCP', 'ArgoCD'],
    descriptionId: 'Mendesain dan memelihara infrastruktur multi-cloud multi-region untuk ratusan klien enterprise, mengotomasi pipeline GitOps, dan memimpin inisiatif FinOps efisiensi cloud.',
    descriptionEn: 'Design and operate multi-cloud multi-region infrastructure for enterprise tenants, automate GitOps pipelines, and drive cloud FinOps cost efficiency.',
    requirementsId: [
      'Sertifikasi aktif AWS Certified Solutions Architect Professional atau CKA/CKS.',
      'Pengalaman mengelola klaster Kubernetes berskala besar di production.',
      'Penguasaan Terraform / OpenTofu dan GitOps workflows dengan ArgoCD.',
      'Familiar dengan observability stack (Prometheus, Grafana, Loki, OpenTelemetry).',
    ],
    requirementsEn: [
      'Active AWS Solutions Architect Pro or CKA/CKS certification.',
      'Proven experience operating large production Kubernetes clusters.',
      'Mastery of Terraform / OpenTofu and GitOps workflows via ArgoCD.',
      'Deep knowledge of observability stacks (Prometheus, Grafana, OpenTelemetry).',
    ],
    benefitsId: [
      'Paket kompensasi menarik + Tunjangan Internet & Remote',
      'Peluang perjalanan riset teknologi ke kantor regional Singapura',
      'Asuransi Rawat Inap & Rawat Jalan Mandiri Inhealth Platinum',
    ],
    benefitsEn: [
      'Attractive package + Home Internet and Remote Allowance',
      'Tech exchange opportunities to Singapore regional office',
      'Platinum Tier Private Healthcare Coverage',
    ],
  },
  {
    id: 'senior-frontend-react-engineer',
    title: 'Senior Frontend Engineer (React / Next.js / TypeScript)',
    departmentId: 'Core Engineering',
    departmentEn: 'Core Engineering',
    locationId: 'Jakarta / Remote',
    locationEn: 'Jakarta / Remote',
    type: 'Full-time',
    experienceId: '3+ Tahun Pengalaman',
    experienceEn: '3+ Years Experience',
    salaryRange: 'Rp 20.000.000 - Rp 34.000.000',
    tags: ['React', 'Next.js', 'TypeScript', 'Tailwind', 'State'],
    descriptionId: 'Membangun antarmuka dashboard interaktif yang responsif, cepat, dan elegan untuk ekosistem produk SaaS Arya Startup dengan standar performa web vitals maksimal.',
    descriptionEn: 'Build responsive, fast, and elegant interactive dashboard interfaces for Arya SaaS ecosystem with maximum Core Web Vitals performance.',
    requirementsId: [
      'Keahlian mendalam dalam TypeScript, modern React 18/19, Next.js App Router, dan Tailwind CSS.',
      'Memahami optimasi performa frontend (bundle splitting, server components, virtualized lists).',
      'Pengalaman integrasi WebSockets / Server-Sent Events untuk data visualisasi real-time.',
      'Pemahaman kuat tentang UI/UX micro-interactions dan aksesibilitas web (a11y).',
    ],
    requirementsEn: [
      'Deep proficiency in TypeScript, React 18/19, Next.js, and Tailwind CSS.',
      'Understanding of frontend performance tuning (bundle splitting, RSC, virtualization).',
      'Experience with WebSockets / SSE for real-time live data visualization.',
      'Eye for micro-interactions, clean design systems, and web accessibility standards.',
    ],
    benefitsId: [
      'Jadwal kerja fleksibel dengan kultur kerja tanpa micromanagement',
      'Perangkat kerja Apple MacBook Pro',
      'Asuransi kesehatan lengkap dan tunjangan wellness mingguan',
    ],
    benefitsEn: [
      'Flexible schedule with autonomous, high-trust engineering culture',
      'Top-tier Apple MacBook Pro workstation',
      'Comprehensive medical insurance & weekly wellness stipends',
    ],
  },
  {
    id: 'enterprise-cybersecurity-specialist',
    title: 'Enterprise Cybersecurity & Penetration Tester',
    departmentId: 'Cyber Defense & Security',
    departmentEn: 'Cyber Defense & Security',
    locationId: 'Jakarta SCBD',
    locationEn: 'Jakarta SCBD',
    type: 'Full-time',
    experienceId: '3+ Tahun Pengalaman',
    experienceEn: '3+ Years Experience',
    salaryRange: 'Rp 22.000.000 - Rp 38.000.000',
    tags: ['Pentest', 'BurpSuite', 'ISO 27001', 'SIEM', 'PDP'],
    descriptionId: 'Melakukan penetration testing aplikasi web, API, dan infrastruktur cloud, menyusun laporan audit keamanan, serta membantu klien mematuhi standar UU PDP & ISO 27001.',
    descriptionEn: 'Perform penetration testing on web apps, APIs, and cloud setups, author comprehensive remediation reports, and guide enterprise PDP/ISO 27001 audits.',
    requirementsId: [
      'Memiliki sertifikasi keamanan yang diakui (OSCP, CEH, CRTP, atau CISSP).',
      'Pengalaman dalam manual vulnerability assessment pada aplikasi web & mobile.',
      'Kemampuan menulis laporan teknis yang jelas untuk tim engineering maupun eksekutif.',
      'Memahami regulasi privasi data (UU PDP Indonesia, GDPR).',
    ],
    requirementsEn: [
      'Recognized security credentials (OSCP, CEH, CRTP, or CISSP).',
      'Hands-on experience in manual vulnerability assessments on web & mobile apps.',
      'Ability to write clear technical and executive remediation reports.',
      'Familiarity with data protection laws (Indonesian PDP Act, GDPR).',
    ],
    benefitsId: [
      'Budget sertifikasi keamanan bergengsi (OSCP/OSWE) ditanggung penuh perusahaan',
      'Asuransi kesehatan lengkap',
      'Bonus tahunan performa audit',
    ],
    benefitsEn: [
      'Full coverage for elite cybersecurity certifications (OSCP/OSWE)',
      'Comprehensive private health coverage',
      'Annual performance and audit bonuses',
    ],
  },
  {
    id: 'enterprise-account-executive',
    title: 'Enterprise Account Executive (Tech Solutions)',
    departmentId: 'Sales & Growth',
    departmentEn: 'Sales & Growth',
    locationId: 'Jakarta HQ',
    locationEn: 'Jakarta HQ',
    type: 'Full-time',
    experienceId: '3+ Tahun B2B Tech Sales',
    experienceEn: '3+ Years B2B Tech Sales',
    salaryRange: 'Rp 18.000.000 - Rp 30.000.000 + Uncapped Commission',
    tags: ['B2B Sales', 'Enterprise', 'Cloud SaaS', 'Negotiation'],
    descriptionId: 'Mengelola hubungan strategis dengan para pengambil keputusan C-Level (CIO, CTO, CEO) di korporasi tier-1 dan memimpin kesepakatan transformasi digital bernilai tinggi.',
    descriptionEn: 'Manage strategic executive relationships with C-Suite leaders (CIO, CTO, CEO) at tier-1 corporations and close high-value digital transformation deals.',
    requirementsId: [
      'Rekam jejak terbukti dalam penjualan B2B enterprise software / cloud / IT solutions.',
      'Jaringan relasi luas di sektor perbankan, telekomunikasi, logistik, atau ritel besar.',
      'Keahlian presentasi konsultatif dan negosiasi kontrak korporasi.',
      'Fasih berbahasa Indonesia dan Inggris secara profesional.',
    ],
    requirementsEn: [
      'Proven track record closing B2B enterprise software / cloud / tech consulting deals.',
      'Strong executive network in banking, telco, logistics, or large retail.',
      'Consultative presentation and enterprise contract negotiation skills.',
      'Fluent in professional Indonesian and English.',
    ],
    benefitsId: [
      'Skema komisi tanpa batas (Uncapped Commission) dengan potensi penghasilan 9 digit',
      'Tunjangan transportasi & representasi klien eksekutif',
      'Asuransi kesehatan eksekutif untuk keluarga',
    ],
    benefitsEn: [
      'Uncapped commission structure with high earning potential',
      'Executive client entertainment and transportation allowances',
      'Executive healthcare coverage for family',
    ],
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'enterprise-rag-architecture-2026',
    titleId: 'Membangun Arsitektur Enterprise RAG yang Aman Tanpa Kebocoran Data',
    titleEn: 'Building Secure Enterprise RAG Architecture Without Data Leakage Risks',
    excerptId: 'Panduan teknis mendalam tentang implementasi Retrieval-Augmented Generation menggunakan enkripsi homomorfik dan vector isolation untuk perbankan.',
    excerptEn: 'Deep technical guide on implementing enterprise RAG using homomorphic encryption and vector isolation for tier-1 banking institutions.',
    contentId: `## Mengapa RAG Standar Masih Berisiko untuk Korporasi?

Banyak perusahaan yang terburu-buru mengadopsi Retrieval-Augmented Generation (RAG) hanya dengan mengunggah dokumen internal ke penyedia embedding publik. Pendekatan ini menyimpan celah keamanan signifikan:

1. **Vector Poisoning & Prompt Injection**: Dokumen berbahaya dapat memanipulasi keluaran AI.
2. **Pelanggaran Hak Akses (Role-Based Access Control / RBAC)**: RAG naif seringkali menyajikan informasi rahasia gaji direksi kepada staf umum karena pencarian semantik tidak memeriksa ACL (Access Control List).
3. **Kepatuhan UU Perlindungan Data Pribadi (UU PDP)**: Data nasabah atau NIK yang masuk ke prompt embedding tanpa sanitasi melanggar hukum.

### Solusi Arsitektur AryaAI Matrix

Di Arya Startup, kami menerapkan pendekatan **Zero-Trust Semantic Isolation**:

- **Metadata Guarding**: Setiap vektor yang disimpan di cluster Qdrant diberi label token otentikasi JWT yang membatasi query hanya pada ruang izin dokumen milik pengguna.
- **On-the-Fly PII Sanitization Engine**: Sebelum teks dikirim ke model inferensi, engine kami secara otomatis mengganti NIK, nama lengkap, dan nomor rekening dengan token acak yang hanya dapat di-dekripsi di sisi browser pengguna.

Hasilnya: Kecepatan temu kembali informasi tetap di bawah **180 milidetik**, sementara keamanan data terlindungi 100%.`,
    contentEn: `## Why Standard RAG Architecture Poses Serious Corporate Risks

Many enterprises rushing into Retrieval-Augmented Generation (RAG) simply upload private documents into public embedding services. This introduces severe vulnerabilities:

1. **Vector Poisoning & Prompt Injection**: Malicious documents can manipulate system outputs.
2. **Access Control (RBAC) Breaches**: Naive vector search frequently reveals executive salary data to general staff because semantic searches bypass classical ACLs.
3. **Regulatory Privacy Violations**: PII injected into prompt vectors without masking violates national data regulations.

### The AryaAI Matrix Architectural Approach

At Arya Startup, we implement **Zero-Trust Semantic Isolation**:

- **Metadata Guarding**: Every vector stored in our isolated clusters carries cryptographically signed JWT ACL filters.
- **On-the-Fly PII Sanitization**: Prior to model inference, all sensitive identifiers are pseudonymized and only decrypted in the client application sandbox.`,
    category: 'Artificial Intelligence',
    author: {
      name: 'Clarissa Wijaya, B.Eng.',
      role: 'VP of AI Research',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    },
    date: '24 Februari 2026',
    readTime: '6 Menit Baca',
    tags: ['AI & LLM', 'RAG', 'Cybersecurity', 'Enterprise Tech'],
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80',
  },
  {
    id: 'finops-kubernetes-cost-reduction',
    titleId: 'Strategi FinOps: Bagaimana Kami Memangkas Biaya Cloud Klien Sebesar 42%',
    titleEn: 'FinOps Strategies: How We Cut Client Cloud Infrastructure Bills by 42%',
    excerptId: 'Studi kasus empiris optimasi Kubernetes multi-cloud: pemanfaatan Spot Instances terorkestrasi, right-sizing dinamis, dan penghapusan zombie resources.',
    excerptEn: 'Empirical case study on multi-cloud Kubernetes optimization: spot instance orchestration, dynamic right-sizing, and eliminating zombie resources.',
    contentId: `## Fenomena Pembengkakan Tagihan Cloud (Cloud Bill Shock)

Ketika perusahaan melakukan migrasi ke cloud, seringkali mereka membayar untuk kapasitas komputasi yang tidak pernah digunakan. Rata-rata utilisasi CPU pada klaster Kubernetes korporasi hanya berada di angka **12% hingga 18%**.

### 4 Pilar Optimasi AryaScale Cloud:

1. **ML-Based Predictive Pod Autoscaling**: Menggantikan Horizontal Pod Autoscaler (HPA) standar dengan model peramalan deret waktu yang menaikkan kapasitas 2 menit sebelum lonjakan trafik tiba, bukan setelah sistem melambat.
2. **Smart Spot Instance Shifting**: Menggabungkan On-Demand Instances (30%) untuk beban dasar dengan Spot Instances (70%) yang dilindungi failover otomatis seketika jika terjadi interupsi provider.
3. **Egress Traffic Compression**: Mengarahkan trafik antar-microservice melalui jaringan privat terenkripsi WireGuard, memangkas biaya cross-AZ data transfer hingga 60%.
4. **Storage Tiering Otomatis**: Memindahkan log audit ke cold storage S3 Glacier setelah 14 hari tanpa intervensi manual.

Penerapan 4 pilar ini di salah satu unicorn e-commerce berhasil menghemat **Rp 480 Juta setiap bulan** tanpa ada penurunan kinerja atau insiden uptime.`,
    contentEn: `## The Cloud Bill Shock Phenomenon

During cloud migrations, companies frequently overpay for idle computing headroom. Average CPU utilization on enterprise Kubernetes clusters hovers between **12% and 18%**.

### 4 Pillars of AryaScale Cloud Optimization:

1. **Predictive Pod Autoscaling**: Replaces standard reactive HPA with predictive time-series models provisioning pods 2 minutes prior to traffic surges.
2. **Smart Spot Orchestration**: Balancing 30% On-Demand baseline with 70% Spot Instances backed by instant sub-second failover.
3. **Egress Traffic Compression**: Routing inter-service communications through optimized WireGuard mesh, cutting cross-AZ transfer bills by 60%.
4. **Automated Lifecycle Tiering**: Transitioning cold logs to Glacier storage after 14 days.`,
    category: 'Cloud & Infrastructure',
    author: {
      name: 'Dimas Suryo, Ph.D.',
      role: 'CTO Arya Startup',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    },
    date: '18 Februari 2026',
    readTime: '8 Menit Baca',
    tags: ['Cloud', 'Kubernetes', 'FinOps', 'DevOps'],
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&auto=format&fit=crop&q=80',
  },
  {
    id: 'uu-pdp-compliance-tech-guide',
    titleId: 'Panduan Teknis Kepatuhan UU PDP untuk Startup & Korporasi Digital',
    titleEn: 'Technical Guide to Indonesian PDP Act Compliance for Digital Enterprises',
    excerptId: 'Langkah-langkah teknis menerapkan enkripsi field-level, manajemen persetujuan (consent), dan hak penghapusan data (Right to be Forgotten).',
    excerptEn: 'Actionable technical steps to implement field-level encryption, granular consent management, and data erasure rights.',
    contentId: `## Menghadapi Pemberlakuan Penuh UU Perlindungan Data Pribadi

UU No. 27 Tahun 2022 tentang Perlindungan Data Pribadi (UU PDP) mewajibkan seluruh pengelola data digital untuk menjamin kerahasiaan data pribadi pengguna. Sanksi denda maksimal dapat mencapai 2% dari total pendapatan tahunan.

### Checklist Kesiapan Teknis yang Wajib Diterapkan:

- **Enkripsi Data At-Rest & In-Transit**: Kunci enkripsi (KMS) harus dipisahkan dari database tempat data tersimpan.
- **Audit Logging Terisolasi**: Setiap aksi pembacaan (SELECT) data pribadi sensitif (KTP, No. HP, Rekening) harus tercatat dalam log audit yang tidak dapat diubah (immutable).
- **Mekanisme Otomatis 'Right to be Forgotten'**: Sistem backend harus memiliki API endpoint terpadu untuk menghapus atau menganonimkan data pengguna di database utama, replica, backup, maupun data warehouse analitik.

Modul **AryaShield Cyber™** kami telah dirancang secara khusus untuk memfasilitasi seluruh kepatuhan ini secara plug-and-play ke sistem yang sudah berjalan.`,
    contentEn: `## Navigating Indonesian Personal Data Protection (PDP) Act Enforcement

Law No. 27 of 2022 (UU PDP) strictly mandates robust technical controls for all digital data controllers. Fines can reach up to 2% of annual gross revenues for non-compliance.

### Key Technical Compliance Checklist:

- **Separate Key Management**: KMS keys must be isolated from storage nodes.
- **Immutable Read Auditing**: All access to sensitive identifiers must be logged immutably.
- **Automated Data Erasure**: Unified API hooks to purge or pseudonymize data across replicas, backups, and analytical lakes.`,
    category: 'Cybersecurity & Governance',
    author: {
      name: 'Satria Wibowo, LL.M, CISSP',
      role: 'Head of Cyber Defense',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80',
    },
    date: '10 Februari 2026',
    readTime: '5 Menit Baca',
    tags: ['Cybersecurity', 'UU PDP', 'Compliance', 'Privacy'],
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&auto=format&fit=crop&q=80',
  },
  {
    id: 'rust-microservices-fintech-performance',
    titleId: 'Mengapa Kami Memilih Rust untuk Sistem Pembayaran Skala Jutaan TPS',
    titleEn: 'Why We Chose Rust for Multi-Million TPS Payment Core Systems',
    excerptId: 'Benchmark komparasi performa memori, zero-cost abstractions, dan pencegahan race condition antara Rust, Go, dan Java dalam ekosistem fintech.',
    excerptEn: 'Performance benchmarks comparing memory footprint, zero-cost abstractions, and concurrency safety across Rust, Go, and Java.',
    contentId: `## Tantangan Konsistensi pada Sistem Pembayaran

Pada sistem transaksi finansial berskala tinggi, jeda waktu Garbage Collector (GC pause) sekecil 50 milidetik dapat menyebabkan timeout cascade pada jutaan transaksi yang sedang mengantre.

### Hasil Benchmark Internal Arya Startup:

- **P99.9 Latency**: Rust mencatatkan latensi konsisten di angka **1.4ms**, dibandingkan Go (8.2ms) dan Java (19.4ms saat GC cycle aktif).
- **Penggunaan Memori**: Mesin transaksi AryaFlow Core yang ditulis dalam Rust hanya membutuhkan 120MB RAM per worker instance untuk melayani 30.000 request per detik.
- **Keamanan Memori (Memory Safety)**: Fitur ownership dan borrow checker Rust mengeliminasi 100% bug race conditions dan memory leaks sebelum kode sampai ke tahap testing.

Inilah alasan mengapa seluruh engine kritis Arya Startup dibangun di atas fondasi Rust dan Go yang sangat solid.`,
    contentEn: `## The Zero-Latency Imperative in Modern Fintech

In ultra high-frequency transaction systems, even a 50ms Garbage Collection pause can trigger timeout cascades across queuing transactions.

### Arya Internal Benchmark Results:

- **P99.9 Latency**: Rust delivered consistent **1.4ms** latencies, compared to Go (8.2ms) and Java (19.4ms under GC cycles).
- **Memory Footprint**: AryaFlow Core in Rust required only 120MB RAM per instance serving 30,000 req/s.
- **Strict Concurrency Safety**: Compile-time borrow checks eliminate concurrency leaks entirely before code hits production.`,
    category: 'Engineering & Architecture',
    author: {
      name: 'Arya Pratama, M.Sc.',
      role: 'CEO Arya Startup',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    },
    date: '28 Januari 2026',
    readTime: '7 Menit Baca',
    tags: ['Rust', 'Fintech', 'Performance', 'Engineering'],
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&auto=format&fit=crop&q=80',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't-1',
    name: 'Budi Santoso',
    role: 'Chief Information Officer (CIO)',
    company: 'PT Telekomunikasi Nusantara Tbk',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    rating: 5,
    contentId: 'Arya Startup menghadirkan standar rekayasa perangkat lunak kelas dunia. Tim mereka berkolaborasi secara transparan, tanggap, dan berhasil menyelesaikan proyek modernisasi cloud kami 2 bulan lebih cepat dari target waktu.',
    contentEn: 'Arya Startup delivers world-class software engineering standards. Their team is transparent, highly agile, and delivered our cloud modernization project 2 months ahead of schedule.',
    verified: true,
  },
  {
    id: 't-2',
    name: 'Stephanie Hartono',
    role: 'Managing Director',
    company: 'Alpha Capital Venture Partners',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80',
    rating: 5,
    contentId: 'Kami mempercayakan seluruh portofolio unicorn kami untuk diaudit keamanannya dan dioptimalkan arsitektur AI-nya oleh Arya Startup. Kualitas deliverables dan integritas mereka tidak tertandingi di Asia Tenggara.',
    contentEn: 'We trust our entire portfolio of high-growth tech companies with Arya Startup for cybersecurity audits and AI infrastructure optimization.',
    verified: true,
  },
  {
    id: 't-3',
    name: 'Rudi Hartono, MBA',
    role: 'President Director',
    company: 'Mega Trans Expressindo',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    rating: 5,
    contentId: 'Efisiensi biaya operasional armada kami turun hingga 35% berkat sistem routing cerdas yang dibangun tim Arya. ROI proyek ini tercapai hanya dalam waktu 5 bulan pertama.',
    contentEn: 'Our fleet operational costs dropped by 35% thanks to the intelligent routing system developed by Arya Startup. Full project ROI was achieved within 5 months.',
    verified: true,
  },
];

export const OFFICE_LOCATIONS: OfficeLocation[] = [
  {
    city: 'Jakarta (Headquarters)',
    badgeId: 'Kantor Pusat & Pusat Inovasi',
    badgeEn: 'Headquarters & Innovation Lab',
    address: 'Jl. Cinta lama bersemi, Gedung mertua Indah, lantai mana aja',
    phone: '+62 813 1609 7732',
    email: 'jakarta@aryastartup.com',
    hoursId: 'Senin - Jumat: 08:30 - 18:00 WIB',
    hoursEn: 'Mon - Fri: 08:30 - 18:00 WIB (GMT+7)',
    latLngText: 'Gedung Mertua Indah (-6.2255, 106.8095)',
  },
  {
    city: 'Singapore (Regional Hub)',
    badgeId: 'Hub Ekspansi Asia Pasifik',
    badgeEn: 'APAC Regional Expansion Hub',
    address: 'Marina Bay Financial Centre Tower 1, Level 11, 8 Marina Blvd, Singapore 018981',
    phone: '+65 6800 9200',
    email: 'singapore@aryastartup.com',
    hoursId: 'Senin - Jumat: 09:00 - 18:00 SGT',
    hoursEn: 'Mon - Fri: 09:00 - 18:00 SGT (GMT+8)',
    latLngText: 'Marina Bay Financial Centre (1.2798, 103.8542)',
  },
  {
    city: 'Bandung (Engineering Lab)',
    badgeId: 'Laboratorium Riset & Rekayasa Perangkat Lunak',
    badgeEn: 'R&D Center & Engineering Hub',
    address: 'Dago Tech Valley Building, Lt. 4, Jl. Ir. H. Juanda No. 185, Coblong, Bandung, Jawa Barat 40135',
    phone: '+62 22 250 8899',
    email: 'bandung@aryastartup.com',
    hoursId: 'Senin - Jumat: 09:00 - 17:30 WIB',
    hoursEn: 'Mon - Fri: 09:00 - 17:30 WIB (GMT+7)',
    latLngText: 'Dago Bandung (-6.8856, 107.6135)',
  },
];

export const FAQ_DATA: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'general',
    questionId: 'Apa yang membedakan Arya Startup dari software house atau vendor IT konvensional?',
    questionEn: 'What differentiates Arya Startup from traditional software agencies or IT vendors?',
    answerId: 'Arya Startup bukan sekadar vendor koding lepas, melainkan strategic technology partner. Kami memiliki ekosistem produk proprietary (AryaAI, AryaScale, AryaShield), insinyur level senior mantan tech leaders global, jaminan SLA ketersediaan 99.98%, dan garansi kepemilikan 100% hak kekayaan intelektual (IP) bagi klien.',
    answerEn: 'Arya Startup is a strategic technology partner. We provide proprietary battle-tested products (AryaAI, AryaScale, AryaShield), senior veteran engineers, 99.98% SLA guarantees, and 100% complete IP ownership for clients.',
  },
  {
    id: 'faq-2',
    category: 'tech',
    questionId: 'Bagaimana Arya Startup menjamin keamanan data rahasia dan privasi korporasi?',
    questionEn: 'How does Arya Startup guarantee corporate confidential data privacy and security?',
    answerId: 'Kami tersertifikasi ISO 27001:2022, SOC 2 Type II, dan mematuhi penuh UU Perlindungan Data Pribadi (UU PDP). Seluruh proyek dilindungi Non-Disclosure Agreement (NDA) ketat, enkripsi end-to-end (AES-256 dan TLS 1.3), opsi isolasi On-Premises / Private VPC, dan pemindaian keamanan berkala.',
    answerEn: 'We are ISO 27001:2022 and SOC 2 Type II certified and fully compliant with national data privacy regulations. Projects are protected under strict bilateral NDAs, end-to-end encryption (AES-256 & TLS 1.3), and private VPC isolation options.',
  },
  {
    id: 'faq-3',
    category: 'pricing',
    questionId: 'Bagaimana model kerjasama dan struktur biaya di Arya Startup?',
    questionEn: 'What engagement models and pricing structures does Arya Startup offer?',
    answerId: 'Kami menawarkan 3 model kerjasama fleksibel: 1) Dedicated Engineering Squad (tim insinyur berdedikasi per bulan), 2) Fixed-Scope Milestone Project (pembayaran bertahap sesuai pencapaian deliverable), dan 3) Enterprise SaaS Licensing untuk produk AryaAI & AryaScale.',
    answerEn: 'We offer 3 flexible engagement structures: 1) Dedicated Engineering Squads, 2) Milestone-Based Fixed Scope Projects, and 3) Enterprise SaaS Licensing for Arya proprietary platforms.',
  },
  {
    id: 'faq-4',
    category: 'security',
    questionId: 'Apakah hak cipta dan seluruh source code menjadi milik penuh perusahaan kami?',
    questionEn: 'Does our company retain 100% ownership of the developed source code and intellectual property?',
    answerId: 'Ya, 100%. Semua kode sumber, skema database, dokumentasi arsitektur, dan aset desain yang dikembangkan secara kustom untuk proyek Anda dialihkan kepemilikannya secara penuh ke pihak klien tanpa royalti tersembunyi.',
    answerEn: 'Yes, 100%. All source code, database architectures, documentation, and design systems developed for your project are fully transferred to your company with zero hidden royalties.',
  },
  {
    id: 'faq-5',
    category: 'tech',
    questionId: 'Berapa lama rata-rata waktu yang dibutuhkan untuk memulai sebuah proyek enterprise?',
    questionEn: 'How quickly can a new enterprise engagement kick off?',
    answerId: 'Setelah sesi konsultasi awal dan penandatanganan NDA, tim Technical Architect kami dapat menyajikan blueprint arsitektur dan proposal detail dalam 3-5 hari kerja. Tim insinyur dapat mulai on-boarding dan sprint pertama dalam kurun waktu 7-10 hari kerja.',
    answerEn: 'Following our initial consultation and NDA execution, our Technical Architects produce complete blueprint proposals within 3-5 business days. Engineering squads can initiate Sprint 1 within 7-10 business days.',
  },
  {
    id: 'faq-6',
    category: 'general',
    questionId: 'Apakah Arya Startup menyediakan dukungan dan pemeliharaan (maintenance) pasca peluncuran?',
    questionEn: 'Does Arya Startup provide post-launch operational support and maintenance SLAs?',
    answerId: 'Tentu. Setiap proyek mencakup masa garansi pemeliharaan gratis serta opsi paket Enterprise SLA 24/7 dengan respons insiden kritis di bawah 15 menit, monitoring performa proaktif, pembaruan keamanan, dan backup harian terverifikasi.',
    answerEn: 'Absolutely. Every delivery includes comprehensive warranty periods and optional 24/7 Enterprise SLAs with sub-15 minute critical response times, proactive telemetry, and verified automated backups.',
  },
];
