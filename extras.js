window.CSE423_DATA = window.CSE423_DATA || {};
window.CSE423_DATA.AWS_INTRO = {
  "whatIsAws": "Amazon Web Services (AWS) is the world’s largest cloud computing platform by Amazon. Instead of buying physical servers, hard drives, and networking cables, you rent virtual compute, storage, databases, and security tools over the internet and pay only for what you use.",
  "whatIsAwsHinglish": "AWS (Amazon Web Services) duniya ka sabse bada Cloud Computing platform hai. Apne ghar ya office mein mehnga server room banane ke bajaye aap internet ke through Amazon ke super-computers, storage, aur databases rent par use kar sakte ho aur sirf utna pay karte ho jitna use kiya!",
  "whyCompaniesUseAws": [
    "Zero huge upfront hardware expense (switch CapEx to OpEx pay-as-you-go).",
    "Launch servers anywhere in the world in minutes instead of waiting weeks for hardware delivery.",
    "Automatic elasticity to handle sudden spikes (like Netflix premieres or Flipkart Big Billion Days).",
    "Enterprise-grade physical security, 11 9s durability, and global Edge Locations for fast speed."
  ],
  "whyCompaniesUseAwsHinglish": [
    "Shuru karne ke liye lakhon ke servers kharidne nahi padte—pay-as-you-go model milta hai.",
    "Duniya ke kisi bhi kone mein minutes mein servers chalu kar sakte ho.",
    "Bheed badhne par (jaise Flipkart sale ya Netflix premiere) servers apne aap badh jaate hain.",
    "Data center security, backups, aur global Edge speed pehle se milti hai."
  ]
};
window.CSE423_DATA.AWS_SERVICES = [
  {
    "id": "aws-iam",
    "name": "AWS IAM (Identity & Access Management)",
    "category": "Security & Identity",
    "tagline": "Free global gatekeeper controlling WHO can access WHAT in AWS",
    "whatIsIt": "IAM manages authentication (who is logging in) and authorization (which AWS services and actions they are allowed or denied to use).",
    "whyUsed": "Prevents sharing the dangerous Root Account password and enforces Least Privilege across developers, apps, and EC2 servers.",
    "howItWorks": [
      "Create individual IAM Users and place them inside IAM Groups (Admins, Developers, Testers).",
      "Attach JSON IAM Policies stating Allow/Deny rules on specific Actions and Resources.",
      "Evaluation always checks Explicit Deny -> Explicit Allow -> Default Implicit Deny.",
      "Create IAM Roles to hand temporary credentials to AWS services like EC2 or Lambda."
    ],
    "realLifeExample": "An office security desk issuing employee badges (Users), department access levels (Groups), rulebooks (Policies), and 30-minute visitor passes (Roles).",
    "whenToUse": [
      "Every single AWS account from Day 1 before launching any resource.",
      "Whenever an EC2 instance or Lambda function needs permission to read S3 or DynamoDB."
    ],
    "keyFeatures": [
      "100% Free & Global",
      "MFA support",
      "JSON Policies",
      "Temporary Role Credentials"
    ],
    "advantages": [
      "Eliminates hardcoded passwords in code",
      "Fine-grained resource control",
      "Integrates with CloudTrail auditing"
    ],
    "differenceFromSimilar": "IAM manages access INSIDE your AWS account (admin/developers/services), whereas Amazon Cognito manages sign-up/login for END-USERS of your mobile/web app, and AWS Organizations/SCPs limit multiple AWS accounts.",
    "easyEnglish": "IAM is AWS’s free global security system using Users, Groups, JSON Policies, and temporary Roles so only authorized people and services touch your resources.",
    "hinglish": "IAM aapke AWS account ka free global security guard hai. Isme Users, Groups, Policies aur Roles hote hain taaki har kisi ko sirf utni hi permission mile jitni zarurat hai (Least Privilege)."
  },
  {
    "id": "aws-ec2",
    "name": "Amazon EC2 & AMI",
    "category": "Compute",
    "tagline": "Resizable virtual machines (IaaS) launched from AMI templates",
    "whatIsIt": "Amazon Elastic Compute Cloud (EC2) provides virtual servers in the cloud, created from pre-configured OS templates called Amazon Machine Images (AMIs).",
    "whyUsed": "Gives complete control over Windows or Linux operating systems, custom software, firewalls (Security Groups), and scaling without buying physical hardware.",
    "howItWorks": [
      "Pick an AMI (Quick Start, My AMIs, Marketplace, Community) and an Instance Type (e.g., `t3.micro`).",
      "Configure VPC Subnet, optional IAM Role, User Data startup script, EBS storage, Tags, Security Group firewall ports (22/80/3389), and Key Pair (`.pem`).",
      "Control instance lifecycle: pending -> running -> stopping -> stopped (EBS-backed only) -> terminated."
    ],
    "realLifeExample": "Renting a customizable apartment where you pick the floorplan (AMI + Instance Type), put your own lock on the door (Security Group), and keep the key (`.pem`).",
    "whenToUse": [
      "Hosting web, app, game, or legacy servers needing full OS-level control.",
      "Running custom databases or persistent long-running workloads."
    ],
    "keyFeatures": [
      "5 Instance Families (T/M, C, R/X, P/G, I/D)",
      "On-Demand, Reserved, Savings Plans, Spot, Dedicated Hosts",
      "Auto Scaling & CloudWatch"
    ],
    "advantages": [
      "Launches in minutes",
      "Full Guest OS control",
      "Up to 90% savings via Spot Instances"
    ],
    "differenceFromSimilar": "EC2 is raw IaaS VMs where you manage OS patches; Elastic Beanstalk is PaaS where AWS manages servers for your web code; Lambda is serverless for <=15-min event functions; Lightsail is a simple fixed-monthly-price VPS.",
    "easyEnglish": "EC2 gives you virtual computers in the cloud launched from AMI templates, protected by Security Groups and Key Pairs, with flexible pricing from On-Demand to Spot.",
    "hinglish": "EC2 AWS mein virtual computer (VM) deta hai jisme OS ka poora control aapke paas hota hai. AMI OS ka template hota hai, Security Group firewall hai, aur Key Pair login chabhi."
  },
  {
    "id": "aws-lambda",
    "name": "AWS Lambda",
    "category": "Compute",
    "tagline": "Serverless event-driven code execution — pay ₹0 when idle",
    "whatIsIt": "AWS Lambda lets you run code functions automatically in response to triggers or schedules without provisioning or managing any servers.",
    "whyUsed": "Ideal when code only needs to run for seconds or minutes upon an event (like resizing an uploaded image or stopping dev servers at 7 PM).",
    "howItWorks": [
      "Upload function code + dependencies + Execution IAM Role.",
      "Connect an Event Source (S3 upload, API Gateway, DynamoDB, SNS/SQS, CloudWatch schedule).",
      "AWS runs your code only when triggered (up to 15 min timeout, 10,240 MB RAM) and bills per millisecond."
    ],
    "realLifeExample": "Motion-sensor hallway lights that switch on ONLY when someone walks by and turn off automatically—zero electricity wasted when empty!",
    "whenToUse": [
      "Image/thumbnail processing on S3 upload, serverless REST APIs, scheduled automation scripts (<= 15 min)."
    ],
    "keyFeatures": [
      "Zero server admin",
      "15-min max timeout",
      "10,240 MB max memory",
      "1,000 concurrent limit (soft)"
    ],
    "advantages": [
      "No charge when idle",
      "Automatic scaling & fault tolerance",
      "Supports many languages"
    ],
    "differenceFromSimilar": "Lambda stops at 15 minutes max; for 2-hour batch jobs use AWS Batch. Unlike EC2, you never patch an OS or pay for idle uptime.",
    "easyEnglish": "Lambda runs small pieces of code automatically when events happen, scaling by itself and charging only for actual execution time.",
    "hinglish": "Lambda serverless compute hai—koi server nahi banana padta. Jab event aaye tabhi code chalta hai (max 15 min) aur sirf chalne ka bill lagta hai!"
  },
  {
    "id": "aws-containers-beanstalk",
    "name": "Elastic Beanstalk & Containers (ECS, EKS, Fargate, ECR)",
    "category": "Compute",
    "tagline": "PaaS web app deployment & Docker/Kubernetes orchestration",
    "whatIsIt": "Elastic Beanstalk automates web app deployment (PaaS), while ECR (registry), ECS (AWS orchestrator), EKS (Kubernetes), and Fargate (serverless container runner) manage Docker containers.",
    "whyUsed": "Beanstalk saves developers from configuring load balancers/EC2 manually, while Containers solve \"works on my laptop, fails on server\" by bundling apps + libraries lightly.",
    "howItWorks": [
      "Beanstalk: Upload app code -> AWS provisions EC2, Load Balancer, Auto Scaling & monitoring for free (pay only for underlying resources).",
      "Containers: Build Docker image -> Store in ECR -> Orchestrate with ECS or EKS -> Run on EC2 or serverlessly on AWS Fargate."
    ],
    "realLifeExample": "Beanstalk is hiring a wedding planner (hand over theme, they arrange hall & catering). Containers are uniform shipping containers that run identically on any ship/truck.",
    "whenToUse": [
      "Beanstalk: Fast standard web apps (Node, Python, Java, PHP, .NET, Docker).",
      "ECS + Fargate: Microservices in Docker without managing EC2 servers; EKS: Existing Kubernetes workloads."
    ],
    "keyFeatures": [
      "Beanstalk = Free PaaS layer",
      "ECR = Private Docker registry",
      "Fargate = Serverless containers"
    ],
    "advantages": [
      "Faster boot & less RAM than VMs",
      "Consistent dev-to-prod environments",
      "Reduced ops work"
    ],
    "differenceFromSimilar": "Containers share the OS kernel (megabytes, seconds to boot), unlike EC2 VMs which each load a full Guest OS. ECS is AWS-native; EKS runs open-source Kubernetes.",
    "easyEnglish": "Elastic Beanstalk deploys web code automatically for no extra fee, while ECR, ECS, EKS, and Fargate store, orchestrate, and serverlessly run lightweight Docker containers.",
    "hinglish": "Elastic Beanstalk mein seedha web code upload karo aur AWS khud servers set kar dega. Containers ke liye: ECR mein image rakho, ECS/EKS se manage karo, aur Fargate se bina server chalao!"
  },
  {
    "id": "aws-ebs",
    "name": "Amazon EBS (Elastic Block Store)",
    "category": "Storage",
    "tagline": "Persistent block hard drives attached to a single EC2 in the same AZ",
    "whatIsIt": "Durable, detachable block-level storage volumes for EC2 instances, backed up via incremental Snapshots to S3.",
    "whyUsed": "Provides fast persistent boot drives and database storage for EC2 that survive stopping and restarting the instance.",
    "howItWorks": [
      "Create an SSD (General Purpose or Provisioned IOPS) or HDD (Throughput-Optimized or Cold) volume up to 16 TiB in the same AZ as your EC2.",
      "Attach it as a virtual hard drive; AWS auto-replicates within that AZ.",
      "Take incremental Snapshots to S3 (1st = baseline, later = changes only)."
    ],
    "realLifeExample": "An external SSD hard drive plugged directly into one laptop—fast for editing single blocks of a huge database file.",
    "whenToUse": [
      "EC2 OS boot drives (SSD only)",
      "Databases hosted on EC2",
      "Frequent small edits inside large files"
    ],
    "keyFeatures": [
      "4 Volume Types (SSD/HDD)",
      "Free encryption",
      "Live dynamic resizing",
      "Incremental S3 Snapshots"
    ],
    "advantages": [
      "Low latency block edits",
      "Persists after EC2 stop",
      "Cross-Region snapshot DR copy"
    ],
    "differenceFromSimilar": "EBS attaches to 1 EC2 in 1 AZ (block storage); EFS shares across thousands of Linux EC2s in multiple AZs (file storage); S3 is URL object storage.",
    "easyEnglish": "EBS acts like a fast virtual hard drive for one EC2 instance in the same Availability Zone, supporting live resizing, free encryption, and incremental backups.",
    "hinglish": "EBS ek EC2 ki persistent hard disk hai (same AZ mein). Isme sirf SSD boot ho sakti hai, HDD nahi. Backup ko Snapshot kehte hain jo S3 mein save hota hai."
  },
  {
    "id": "aws-s3",
    "name": "Amazon S3 & S3 Glacier",
    "category": "Storage",
    "tagline": "Unlimited URL-accessible Object Storage (11 9s durability) & Ultra-Low-Cost Cold Archive",
    "whatIsIt": "Amazon S3 stores files as Objects (up to 5 TB) inside globally unique Buckets; S3 Glacier & Deep Archive store long-term cold archives (up to 40 TB) at rock-bottom cost.",
    "whyUsed": "Store unlimited images, videos, backups, static websites, and 7–10 year regulatory archives without managing disks or servers.",
    "howItWorks": [
      "Create a globally unique bucket in a Region; S3 automatically replicates across >=3 facilities (11 9s durability).",
      "Pick from 6 storage classes (Standard, Intelligent-Tiering, Standard-IA, One Zone-IA, Glacier, Glacier Deep Archive) and automate transitions via Lifecycle Policies.",
      "Glacier retrieves Archives from Vaults in Expedited (1–5m), Standard (3–5h), or Bulk (5–12h) speeds, with Vault Lock compliance."
    ],
    "realLifeExample": "S3 is an infinite Google Drive for apps & static websites; Glacier is a cheap sealed bank vault in a basement where pulling boxes out takes a few hours.",
    "whenToUse": [
      "S3: Static websites, user media, data lakes, backups.",
      "Glacier: 7–10 year medical/bank records, magnetic tape replacement."
    ],
    "keyFeatures": [
      "11 9s durability",
      "Transfer IN is FREE",
      "Lifecycle Policies",
      "SSE-S3/C/KMS encryption (Glacier AES-256 by default)"
    ],
    "advantages": [
      "Scales infinitely",
      "No server management",
      "Huge cost savings with IA/Glacier tiers"
    ],
    "differenceFromSimilar": "S3 (5 TB max, ms latency, optional SSE) serves active objects via URL; Glacier (40 TB max, min/hr retrieval, default AES-256) serves cold archives; EBS is block disk for EC2.",
    "easyEnglish": "S3 stores unlimited objects up to 5 TB in globally unique buckets with 11 9s durability and free uploads, while S3 Glacier archives items up to 40 TB at minimal cost with minute-to-hour retrieval.",
    "hinglish": "S3 unlimited Object Storage hai jahan upload (IN) FREE hai aur file size 5 TB tak ho sakta hai. Glacier saalon purane cold data (40 TB tak) ko saste mein rakhne ke liye hai jahan retrieval mein 1-5 min se 5-12 ghante lagte hain."
  },
  {
    "id": "aws-efs",
    "name": "Amazon EFS (Elastic File System)",
    "category": "Storage",
    "tagline": "Shared NFSv4 cloud file system scaling automatically to Petabytes",
    "whatIsIt": "Fully managed shared Linux file storage (NFSv4.0/4.1) mounted concurrently by thousands of EC2 instances across multiple Availability Zones.",
    "whyUsed": "When multiple web/analytics EC2 servers across different AZs must share and update the exact same files at once.",
    "howItWorks": [
      "Create an EFS file system in your VPC.",
      "Add Mount Targets in subnets across Availability Zones.",
      "Mount via NFSv4 on Linux EC2s; capacity grows and shrinks automatically from GBs to Petabytes."
    ],
    "realLifeExample": "A shared college network drive mounted simultaneously on 100 lab computers across 3 campus buildings.",
    "whenToUse": [
      "Shared web/CMS assets, big data analytics, home directories across multiple Linux EC2s."
    ],
    "keyFeatures": [
      "NFSv4.0 & 4.1",
      "Multi-AZ Mount Targets",
      "Elastic GB-to-PB scaling",
      "Pay only for used GB"
    ],
    "advantages": [
      "No upfront capacity sizing",
      "Concurrent multi-AZ access",
      "Strong consistency & file locking"
    ],
    "differenceFromSimilar": "EFS shares files across many Linux EC2s in multiple AZs; EBS attaches to only 1 EC2 in 1 AZ; S3 uses HTTP URLs instead of OS filesystem mounts.",
    "easyEnglish": "EFS is a shared elastic NFS file system that thousands of Linux EC2 instances across multiple AZs can mount at once, paying only for space actually used.",
    "hinglish": "EFS ek shared Linux folder (NFS) hai jise multiple AZs ke hazaron EC2 instances ek saath mount karke use kar sakte hain—size apne aap GB se PB tak badhta hai."
  },
  {
    "id": "aws-rds-aurora",
    "name": "Amazon RDS & Amazon Aurora",
    "category": "Database",
    "tagline": "Managed SQL databases (RDS) & ultra-fast cloud-native MySQL/Postgres (Aurora)",
    "whatIsIt": "Amazon RDS automates MySQL, PostgreSQL, MariaDB, Oracle, SQL Server, and IBM DB2; Amazon Aurora is AWS’s high-speed cloud-native MySQL (5x) & PostgreSQL (3x) relational database.",
    "whyUsed": "Eliminates manual OS patching, database backups, and failover setup while delivering Multi-AZ high availability and Read Replicas.",
    "howItWorks": [
      "RDS runs inside a VPC Private Subnet; Multi-AZ keeps a synchronous standby in another AZ for auto-failover; Read Replicas asynchronously offload read traffic.",
      "Aurora stores redundant copies across multiple AZs with continuous S3 backup, up to 15 Read Replicas, and <60-second crash recovery."
    ],
    "realLifeExample": "RDS is hiring a professional kitchen crew to manage, clean, and back up your restaurant; Aurora is upgrading that kitchen with an F1 engine 5x faster than standard MySQL.",
    "whenToUse": [
      "RDS: Standard relational SQL apps (up to ~30k IOPS).",
      "Aurora: High-performance enterprise MySQL/PostgreSQL apps needing instant recovery & up to 15 replicas."
    ],
    "keyFeatures": [
      "6 RDS engines",
      "Multi-AZ synchronous failover",
      "Aurora 5x MySQL / 3x Postgres",
      "15 Aurora Read Replicas"
    ],
    "advantages": [
      "Automated patching & backups (100% active DB backup free in RDS)",
      "Zero-downtime failover DNS",
      "No hardware admin"
    ],
    "differenceFromSimilar": "RDS/Aurora are SQL (Relational) with fixed schemas; DynamoDB is NoSQL; Redshift is a columnar Data Warehouse for BI analytics; EC2 DBs give full OS customization.",
    "easyEnglish": "RDS manages six SQL engines with Multi-AZ failover and Read Replicas, while Aurora delivers 3x–5x faster cloud-native MySQL/PostgreSQL with 15 replicas and under-60-second crash recovery.",
    "hinglish": "RDS 6 SQL databases (MySQL, Postgres, Oracle, etc.) ko khud manage aur backup karta hai (Multi-AZ failover ke saath). Aurora MySQL se 5x aur Postgres se 3x fast cloud-native SQL DB hai jisme 15 Read Replicas aur <60s recovery milti hai."
  },
  {
    "id": "aws-dynamodb-redshift",
    "name": "Amazon DynamoDB & Amazon Redshift",
    "category": "Database",
    "tagline": "Millisecond NoSQL (DynamoDB) vs Petabyte MPP Data Warehouse (Redshift)",
    "whatIsIt": "DynamoDB is a serverless NoSQL key-value/document database with single-digit millisecond latency; Redshift is a fully managed petabyte-scale columnar Data Warehouse for analytics.",
    "whyUsed": "DynamoDB handles millions of fast app reads/writes with flexible schemas; Redshift runs heavy 5-year historical BI queries in seconds without slowing live apps.",
    "howItWorks": [
      "DynamoDB stores SSD-backed Items with dynamic Attributes inside Tables using Partition Keys (or Partition + Sort Keys) — use Query (fast) over Scan (slow).",
      "Redshift uses a Leader Node to split SQL queries across parallel Compute Nodes with Columnar Storage (+ Redshift Spectrum to query S3 directly)."
    ],
    "realLifeExample": "DynamoDB is an ultra-fast live shopping-cart cash counter; Redshift is the corporate analytics room crunching 10 years of sales receipts into executive charts.",
    "whenToUse": [
      "DynamoDB: Shopping carts, gaming leaderboards, IoT, >100k writes/sec, flexible JSON attributes.",
      "Redshift: Enterprise Data Warehouse, Tableau/QuickSight BI analytics across petabytes."
    ],
    "keyFeatures": [
      "DynamoDB: <10ms, Global Tables, TTL",
      "Redshift: MPP Leader+Compute nodes, Columnar, Spectrum on S3"
    ],
    "advantages": [
      "DynamoDB scales horizontally effortlessly",
      "Redshift runs petabyte analytics at low cost via JDBC/ODBC"
    ],
    "differenceFromSimilar": "DynamoDB is NoSQL for real-time app transactions (OLTP); Redshift is SQL Columnar Warehouse for analytics (OLAP); RDS/Aurora are row-based relational OLTP databases.",
    "easyEnglish": "DynamoDB is a serverless SSD NoSQL database for single-digit millisecond app queries at any scale, while Redshift is a parallel columnar data warehouse built for fast petabyte BI analytics.",
    "hinglish": "DynamoDB bina fixed schema wala NoSQL database hai jo millisecond mein app traffic (shopping carts, gaming) sambhalta hai (Query use karo, Scan nahi!). Redshift ek Data Warehouse hai jo Leader + Compute nodes aur Columnar storage se Petabytes data par BI analytics seconds mein chalata hai."
  }
];
window.CSE423_DATA.PRACTICALS = [
  {
    "id": 1,
    "title": "Practical 1: Install VMware Workstation, Create a VM & Configure NAT, Bridged & Host-Only Networking",
    "category": "VMware",
    "objective": "Install VMware Workstation Pro (or VMware Fusion Pro on Mac), create an Ubuntu Linux Virtual Machine by allocating vCPU, RAM, and virtual disk storage, and test NAT, Bridged, and Host-Only networking modes.",
    "requirements": [
      "Host PC/Laptop with 8+ GB RAM, Intel VT-x / AMD-V enabled in BIOS/UEFI, and 30+ GB free disk space.",
      "VMware Workstation Pro installer (Windows/Linux) or VMware Fusion Pro (macOS).",
      "Ubuntu Desktop/Server `.iso` image file."
    ],
    "conceptsRequired": [
      "Type 2 (Hosted) Hypervisor & Guest OS (Unit I)",
      "Virtual Resources: vCPU, vRAM, Virtual Hard Disk, vNIC",
      "Virtual Switches: VMnet8 (NAT), VMnet0 (Bridged), VMnet1 (Host-Only)"
    ],
    "steps": [
      {
        "stepNumber": 1,
        "title": "Enable Hardware Virtualization & Install VMware Workstation",
        "detail": "Verify Intel VT-x / AMD-V is enabled in Task Manager -> Performance -> CPU (\"Virtualization: Enabled\"). Run the VMware Workstation Pro installer with default settings and reboot if prompted.",
        "hinglishHint": "Sabse pehle Task Manager mein check karo ki Virtualization Enabled hai, phir VMware Workstation install karo."
      },
      {
        "stepNumber": 2,
        "title": "Create a New Virtual Machine",
        "detail": "Open VMware -> Click \"Create a New Virtual Machine\" -> Choose \"Typical\" -> Select your Ubuntu `.iso` file -> Enter VM name and storage path.",
        "hinglishHint": "New VM wizard kholo, apni downloaded Ubuntu `.iso` file select karo aur VM ka naam do."
      },
      {
        "stepNumber": 3,
        "title": "Allocate CPU, RAM & Virtual Disk Storage",
        "detail": "Customize Hardware: Assign 2 vCPUs (processors), 2048 MB–4096 MB (2–4 GB) RAM, and a 20–25 GB virtual hard disk (\"Store virtual disk as a single file\" or split). Finish Ubuntu OS installation inside the VM.",
        "hinglishHint": "VM ko 2 CPU cores, 2–4 GB RAM aur 20 GB virtual disk dekar Ubuntu install complete karo."
      },
      {
        "stepNumber": 4,
        "title": "Configure & Test NAT Networking (VMnet8)",
        "detail": "Go to VM Settings -> Network Adapter -> Select \"NAT (Used to share the host’s IP address)\". Inside Ubuntu terminal run `ip a` (or `ifconfig`) and `ping -c 3 google.com`. Notice VM gets a private VMware NAT IP (e.g., `192.168.100.128`, gateway `192.168.100.2`) and has internet access, while external LAN PCs cannot directly reach it.",
        "hinglishHint": "NAT (VMnet8) mein VM aapke laptop ke internet ko share karta hai — internet chalega par bahar ke log directly VM ko ping nahi kar payenge."
      },
      {
        "stepNumber": 5,
        "title": "Configure & Test Bridged Networking (VMnet0)",
        "detail": "Switch Network Adapter to \"Bridged (Automatic)\". Refresh network (`sudo dhclient -r && sudo dhclient` or reconnect). Run `ip a` — the VM now receives an IP directly from your physical Wi-Fi/LAN router (e.g., `192.168.1.20`, same subnet as Host `192.168.1.10`) and acts like an independent device on the LAN!",
        "hinglishHint": "Bridged (VMnet0) mein VM ko seedha aapke Wi-Fi router se apna alag IP milta hai — yeh bilkul ek alag real laptop ki tarah LAN par dikhta hai!"
      },
      {
        "stepNumber": 6,
        "title": "Configure & Test Host-Only Networking (VMnet1)",
        "detail": "Switch Network Adapter to \"Host-only (A private network shared with the host)\". Refresh IP (`ip a` -> e.g. `192.168.56.10`). Test `ping` to the Host (`192.168.56.1`) — works! Test `ping google.com` — fails (no direct internet, ideal for isolated security/malware labs).",
        "hinglishHint": "Host-only (VMnet1) mein VM sirf Host aur dusri VMs se baat kar sakti hai; internet band rehta hai (isolated security labs ke liye best)."
      }
    ],
    "expectedOutput": "Ubuntu VM boots smoothly; `ip a` shows distinct subnet IPs across NAT (VMnet8, internet works), Bridged (VMnet0, physical LAN IP), and Host-Only (VMnet1, host-only ping works, internet isolated).",
    "easyEnglish": "In this practical, you install VMware Workstation (a Type 2 Hypervisor), create a virtual machine with allocated vCPU, RAM, and virtual storage, and test all three VMware networking modes: NAT (internet via host IP on VMnet8), Bridged (independent device on physical router LAN via VMnet0), and Host-Only (private isolated network between host and VMs via VMnet1).",
    "hinglish": "Is practical mein aap VMware Workstation install karke ek Ubuntu VM banate ho (CPU, RAM, disk set karke) aur 3 networking modes test karte ho: (1) NAT (VMnet8): Host ke through internet chalta hai; (2) Bridged (VMnet0): VM ko router se seedha alag IP milta hai jaise alag PC ho; (3) Host-only (VMnet1): Sirf Host aur VMs ke beech private network, bina internet ke.",
    "commonErrors": [
      {
        "error": "\"This host supports Intel VT-x, but Intel VT-x is disabled\"",
        "solution": "Reboot into BIOS/UEFI settings (F2/F10/Del), enable Intel Virtualization Technology (VT-x) or AMD-V / SVM Mode, save and reboot."
      },
      {
        "error": "IP address does not update after switching NAT -> Bridged -> Host-Only",
        "solution": "Toggle the wired network switch OFF and ON inside Ubuntu top-right settings, or run `sudo nmcli networking off && sudo nmcli networking on`."
      }
    ],
    "vivaQuestions": [
      {
        "question": "Which VMware virtual switches correspond to NAT, Bridged, and Host-Only?",
        "answerEnglish": "VMnet8 = NAT, VMnet0 = Bridged, and VMnet1 = Host-Only.",
        "answerHinglish": "NAT ke liye VMnet8, Bridged ke liye VMnet0, aur Host-Only ke liye VMnet1 use hota hai."
      },
      {
        "question": "Which networking mode should you use for an isolated cybersecurity malware lab?",
        "answerEnglish": "Host-Only (VMnet1), because VMs can talk to the host/each other without accessing the public internet or physical LAN.",
        "answerHinglish": "Host-Only (VMnet1), kyunki isme internet aur bahari network se connection kata rehta hai."
      }
    ],
    "referenceLinks": [
      {
        "label": "Installing Ubuntu on VMware Workstation Pro (Video)",
        "url": "https://youtu.be/myMcHTMJZng"
      },
      {
        "label": "Installing Ubuntu on VMware Fusion Pro (Video)",
        "url": "https://youtu.be/BKGYltyrk_8"
      },
      {
        "label": "Configuring Network Connection (Video)",
        "url": "https://youtu.be/9jXD2eWbGzI"
      }
    ]
  },
  {
    "id": 2,
    "title": "Practical 2: Create Snapshots, Clone and Restore Virtual Machines",
    "category": "VMware",
    "objective": "Capture point-in-time VM Snapshots before making risky changes, restore a VM back to a healthy Snapshot, and create Linked/Full Clones of a Virtual Machine.",
    "requirements": [
      "VMware Workstation Pro / Fusion Pro with a working Ubuntu VM from Practical 1.",
      "Sufficient disk space (at least 15–20 GB free if creating a Full Clone)."
    ],
    "conceptsRequired": [
      "VM Snapshots (point-in-time state of disk, memory, and settings)",
      "Linked Clone vs Full Clone",
      "Disaster Recovery & Testing Rollback"
    ],
    "steps": [
      {
        "stepNumber": 1,
        "title": "Take a Baseline Snapshot (\"Clean State\")",
        "detail": "Select your running or powered-off Ubuntu VM -> Menu: VM -> Snapshot -> Take Snapshot -> Name it `Clean-Base-State` with description \"Fresh OS before test changes\".",
        "hinglishHint": "Koi bhi risky experiment karne se pehle VM -> Snapshot -> Take Snapshot se ek `Clean-Base-State` save kar lo."
      },
      {
        "stepNumber": 2,
        "title": "Simulate a Change or Mistake Inside the VM",
        "detail": "Inside Ubuntu, create a test file (`touch ~/test_before_crash.txt`), install a package, or deliberately delete a test folder to verify state changes.",
        "hinglishHint": "VM ke andar koi test file banao ya delete karo taaki aapko difference dikhe."
      },
      {
        "stepNumber": 3,
        "title": "Restore the VM to the Snapshot",
        "detail": "Go to VM -> Snapshot -> Snapshot Manager -> Select `Clean-Base-State` -> Click \"Go To\" (Restore). Confirm! Your VM instantly reverts to the exact state when the snapshot was taken, and `test_before_crash.txt` disappears.",
        "hinglishHint": "Snapshot Manager mein jaakar `Clean-Base-State` par \"Go To\" dabao—aapki VM turant purane safe time mein wapas chali jayegi!"
      },
      {
        "stepNumber": 4,
        "title": "Clone the Virtual Machine (Full Clone vs Linked Clone)",
        "detail": "Power off the VM -> VM -> Manage -> Clone -> Choose source (Current state or Snapshot) -> Select \"Create a Full Clone\" (completely independent copy, takes more disk space) or \"Create a Linked Clone\" (shares base virtual disk with parent, saves space & creates in seconds) -> Give the clone a new name.",
        "hinglishHint": "VM ko power off karke VM -> Manage -> Clone par click karo. Full Clone ek bilkul nayi independent copy banata hai, jabki Linked Clone parent disk share karta hai aur seconds mein ban jaata hai!"
      },
      {
        "stepNumber": 5,
        "title": "Verify Both VMs & Clean Up Unused Snapshots",
        "detail": "Boot the cloned VM and verify it works independently. Open Snapshot Manager to delete old unneeded snapshots so disk space is reclaimed cleanly.",
        "hinglishHint": "Cloned VM ko boot karke check karo, aur kaam khatam hone par extra snapshots delete kar do taaki hard disk full na ho."
      }
    ],
    "expectedOutput": "Snapshot restores the VM accurately after simulated changes; cloned VM appears in VMware library and boots independently.",
    "easyEnglish": "Snapshots save the exact state of a Virtual Machine at a moment in time so you can undo mistakes instantly. Cloning creates a duplicate VM—either a Linked Clone (fast, shares parent disk) or a Full Clone (completely independent copy).",
    "hinglish": "Snapshot ek \"Save Game\" button ki tarah hota hai—kuch galat ho jaaye toh turant purani state par Restore kar sakte ho! Clone se ek VM ki duplicate copy banti hai: Linked Clone tez aur kam jagah mein banta hai (parent par dependent), jabki Full Clone bilkul alag independent VM banata hai.",
    "commonErrors": [
      {
        "error": "Clone option is greyed out / disabled",
        "solution": "You cannot clone a running or suspended VM in Workstation Pro. Fully Shut Down (Power Off) the VM first."
      },
      {
        "error": "Linked Clone fails to boot after deleting parent VM",
        "solution": "A Linked Clone depends on the parent VM’s base disk! Always use Full Clone if you plan to move or delete the original VM."
      }
    ],
    "vivaQuestions": [
      {
        "question": "What is the difference between a Full Clone and a Linked Clone?",
        "answerEnglish": "A Full Clone is a complete independent copy of the VM and virtual disk; a Linked Clone shares the parent VM’s virtual disk and only stores differences, saving space and time.",
        "answerHinglish": "Full Clone bilkul alag independent copy hoti hai (zyada space leta hai), jabki Linked Clone parent VM ki disk share karta hai aur seconds mein ban jaata hai."
      },
      {
        "question": "Is a Snapshot a replacement for a full backup?",
        "answerEnglish": "No! Snapshots depend on the base VM disk and degrade performance if kept too long; they are meant for short-term rollback before updates/tests.",
        "answerHinglish": "Nahi, Snapshot sirf short-term undo/rollback ke liye hota hai—full backup ke liye Full Clone ya external backup chahiye."
      }
    ],
    "referenceLinks": [
      {
        "label": "Creating Snapshot, Clone & Delete in Workstation/Fusion Pro (Video)",
        "url": "https://youtu.be/GyTsNPahaY4"
      }
    ]
  },
  {
    "id": 3,
    "title": "Practical 3: Understand AWS Resources, Availability Zones & Edge Locations",
    "category": "AWS",
    "objective": "Explore the AWS Management Console, inspect AWS Regions, Availability Zones (AZs), Data Center isolation concepts, Edge Locations, and locate core AWS resources across service categories.",
    "requirements": [
      "An AWS Account (or AWS Academy Learner Lab sandbox) with an IAM user login.",
      "Modern web browser."
    ],
    "conceptsRequired": [
      "AWS Regions, Availability Zones (<100 km apart), Points of Presence / Edge Locations (Unit IV)",
      "Regional vs Global AWS Services (e.g., EC2 is Regional; IAM & Route 53 are Global)"
    ],
    "costWarning": "Viewing the AWS Console, inspecting Regions/AZs, and checking the AWS Global Infrastructure Map does NOT incur charges. Do not launch paid resources during exploration unless part of a lab.",
    "steps": [
      {
        "stepNumber": 1,
        "title": "Sign In to the AWS Management Console",
        "detail": "Log in using your IAM user credentials (avoid daily Root User login). Observe the top navigation bar: Services menu, Search bar, CloudShell icon, Notification bell, Region selector, and Account name.",
        "hinglishHint": "IAM user se AWS Console mein login karo aur top bar par Search box aur Region selector dekho."
      },
      {
        "stepNumber": 2,
        "title": "Explore Regions & Switch Between Regions",
        "detail": "Click the Region dropdown in the top-right corner (e.g., US East N. Virginia `us-east-1`, Asia Pacific Mumbai `ap-south-1`, Europe London `eu-west-2`). Notice how switching Regions changes which EC2 instances/VPCs appear—proving Regions are isolated!",
        "hinglishHint": "Top-right mein Region badal kar dekho (`us-east-1` se `ap-south-1`) — har Region alag hota hai, isliye resources Region-wise dikhte hain."
      },
      {
        "stepNumber": 3,
        "title": "Inspect Availability Zones in VPC / EC2",
        "detail": "Search \"EC2\" -> Scroll to Service Health / Availability Zones on the EC2 Dashboard (or open VPC -> Subnets). Observe the Zone names (e.g., `ap-south-1a`, `ap-south-1b`, `ap-south-1c`) and their Zone IDs.",
        "hinglishHint": "EC2 Dashboard par jakar apne Region ki Availability Zones (`a`, `b`, `c`) dekho."
      },
      {
        "stepNumber": 4,
        "title": "Check Global vs Regional Services (IAM vs EC2)",
        "detail": "Search \"IAM\" in the top bar. Look at the Region selector in the top-right—it automatically displays \"Global\" because IAM users, groups, and roles apply across all Regions!",
        "hinglishHint": "IAM kholte hi top-right mein \"Global\" likha aayega, kyunki IAM poore account ke sab Regions par kaam karta hai."
      },
      {
        "stepNumber": 5,
        "title": "Inspect Edge Locations & AWS Global Infrastructure Map",
        "detail": "Open Amazon CloudFront overview or visit `https://aws.amazon.com/about-aws/global-infrastructure/` to view Regions, Availability Zones, and Edge Locations worldwide (used by CloudFront & Route 53 for low-latency delivery).",
        "hinglishHint": "AWS Global Infrastructure map aur CloudFront mein dekho ki Edge Locations duniya ke bade shehron mein kaise faili hain."
      }
    ],
    "expectedOutput": "Clear understanding of navigating the AWS Console, verifying active Regions, listing AZs in a Region, and distinguishing Global services (IAM) from Regional services (EC2/EBS).",
    "easyEnglish": "In this lab, you explore the AWS Management Console, learn why switching Regions isolates resources, inspect Availability Zones inside a Region, observe that IAM is Global while EC2 is Regional, and locate Edge Locations used for fast content delivery.",
    "hinglish": "Is lab mein aap AWS Console chalana seekhte ho: Region selector se Mumbai/Virginia switch karna, ek Region ke andar multiple Availability Zones dekhna, yeh samajhna ki IAM Global hai par EC2 Regional hai, aur CloudFront ki Edge Locations samajhna.",
    "commonErrors": [
      {
        "error": "\"Where did my EC2 instance disappear?\"",
        "solution": "Check the Region selector in the top-right corner! Most likely you created the instance in `us-east-1` and are currently viewing `ap-south-1`."
      }
    ],
    "vivaQuestions": [
      {
        "question": "Why are Availability Zones placed kilometers apart (within 100 km) inside one Region?",
        "answerEnglish": "Far enough apart for fault isolation (fires, floods, power outages) yet close enough for low-latency synchronous replication over private fiber.",
        "answerHinglish": "Itni door ki ek building mein bijli/flood aaye toh dusri bachi rahe, aur itni paas (<100 km) ki fast fiber se data sync hota rahe."
      },
      {
        "question": "Which AWS Global Infrastructure component does CloudFront use to lower latency?",
        "answerEnglish": "AWS Edge Locations (Points of Presence) and Regional Edge Caches.",
        "answerHinglish": "AWS Edge Locations (Points of Presence) aur Regional Edge Caches."
      }
    ]
  },
  {
    "id": 4,
    "title": "Practical 4: Create an EC2 Instance Using an Amazon Machine Image (AMI)",
    "category": "AWS",
    "objective": "Walk through the AWS EC2 Launch Instance Wizard to create a Linux EC2 virtual machine from an AMI, configure Security Group rules, create a Key Pair, verify running status, and terminate it cleanly after testing.",
    "requirements": [
      "AWS Account / AWS Academy sandbox with EC2 permissions.",
      "SSH client (Windows Terminal/PowerShell or macOS/Linux terminal) if connecting to Linux."
    ],
    "conceptsRequired": [
      "Amazon Machine Image (AMI)",
      "EC2 Instance Types (e.g., `t2.micro` / `t3.micro`)",
      "Security Group (Virtual Firewall) & Key Pair (`.pem`)"
    ],
    "costWarning": "IMPORTANT COST WARNING: Always check current AWS pricing and Free Tier eligibility in your account Region before launching EC2 instances. Choose a small Free-Tier-eligible type (such as `t2.micro` or `t3.micro` if your account qualifies, though Free Tier terms depend on account age and limits—do not assume it is always free). ALWAYS **Terminate** (not just Stop, since EBS still bills!) test instances immediately after completing your lab!",
    "steps": [
      {
        "stepNumber": 1,
        "title": "Open EC2 Console & Click Launch Instance",
        "detail": "Verify your desired Region in the top-right corner. Search \"EC2\" -> Click \"Instances\" -> Click the orange \"Launch instances\" button.",
        "hinglishHint": "Region verify karo, EC2 kholo aur \"Launch instances\" par click karo."
      },
      {
        "stepNumber": 2,
        "title": "Name Your Instance & Choose an AMI",
        "detail": "Enter a name tag (e.g., `CSE423-Lab-VM`). Under Application and OS Images (AMI), select Quick Start -> **Amazon Linux** or **Ubuntu Server** (pick a Free-tier eligible AMI where marked).",
        "hinglishHint": "Instance ko naam do aur Quick Start se Amazon Linux ya Ubuntu AMI chuno."
      },
      {
        "stepNumber": 3,
        "title": "Select Instance Type & Create a Key Pair",
        "detail": "Under Instance type, select a small size like `t2.micro` or `t3.micro`. Under Key pair, click \"Create new key pair\" -> Name it `cse423-key` -> Type RSA -> Format `.pem` -> Download and save it safely!",
        "hinglishHint": "Chhota instance type (`t2.micro`/`t3.micro`) lo aur ek `.pem` Key Pair banakar safely download karo."
      },
      {
        "stepNumber": 4,
        "title": "Configure Network & Security Group Rules",
        "detail": "Keep default VPC and ensure \"Auto-assign public IP\" is Enable. Under Firewall (Security groups), create a new Security Group allowing **SSH (port 22)** from \"My IP\" (safer than `0.0.0.0/0`), and optionally **HTTP (port 80)** if testing a web server.",
        "hinglishHint": "Auto-assign Public IP Enable rakho aur Security Group mein SSH (port 22) apni IP ke liye allow karo."
      },
      {
        "stepNumber": 5,
        "title": "Configure Storage, Optional User Data & Launch",
        "detail": "Keep default 8 GB General Purpose SSD (EBS root volume). Optionally expand Advanced Details -> User data to paste a simple Apache install script. Click \"Launch instance\".",
        "hinglishHint": "Default 8 GB EBS SSD rakho aur \"Launch instance\" daba do."
      },
      {
        "stepNumber": 6,
        "title": "Verify State, Connect & Clean Up (Terminate)",
        "detail": "Wait until Instance State changes from `Pending` to `Running` and Status Checks show `2/2 checks passed`. Test connection (SSH or EC2 Instance Connect). When finished, select the instance -> Instance state -> **Terminate instance** to prevent unwanted billing.",
        "hinglishHint": "Running aur 2/2 checks pass hone par test karo, aur lab khatam hote hi instance ko **Terminate** karna mat bhoolna!"
      }
    ],
    "expectedOutput": "EC2 instance transitions `pending` -> `running`, gets a Public IPv4 address, passes 2/2 status checks, and terminates cleanly afterward.",
    "easyEnglish": "Using the EC2 Launch Wizard, you choose an AMI (OS template), pick a small instance type, download a `.pem` key pair, configure Security Group firewall ports, launch the VM with an EBS root volume, verify it runs, and terminate it afterward to avoid charges.",
    "hinglish": "Is practical mein aap EC2 Launch Wizard se ek Linux VM banate ho: AMI chuno, instance type set karo, `.pem` key download karo, Security Group mein port 22/80 kholo, aur run hone ke baad test karke **Terminate** kar do taaki bill na aaye.",
    "commonErrors": [
      {
        "error": "SSH \"Permission denied\" or \"UNPROTECTED PRIVATE KEY FILE\"",
        "solution": "On Linux/Mac run `chmod 400 cse423-key.pem` before `ssh -i cse423-key.pem ec2-user@<PUBLIC_IP>`. On Windows, restrict file permissions via Properties -> Security or use EC2 Instance Connect."
      },
      {
        "error": "Connection timed out on Port 80 or Port 22",
        "solution": "Check the instance’s Security Group Inbound Rules to make sure port 22 (SSH) or port 80 (HTTP) is explicitly allowed, and verify the instance has a Public IP."
      }
    ],
    "vivaQuestions": [
      {
        "question": "What is the difference between Stopping and Terminating an EC2 instance?",
        "answerEnglish": "Stopping shuts down an EBS-backed instance so you can restart it later (compute billing stops, but EBS storage still bills); Terminating permanently deletes the instance.",
        "answerHinglish": "Stop karne par machine band hoti hai par baad mein start ho sakti hai (EBS disk ka bill chalta hai), jabki Terminate karne par machine hamesha ke liye delete ho jaati hai."
      },
      {
        "question": "Why did we download a `.pem` Key Pair during launch?",
        "answerEnglish": "AWS stores the public key and we keep the private `.pem` file to authenticate SSH logins (Linux) or decrypt the Administrator password (Windows).",
        "answerHinglish": "AWS public key rakhta hai aur private `.pem` file hamare paas rehti hai taaki hum safely SSH login ya Windows password decrypt kar sakein."
      }
    ]
  },
  {
    "id": 5,
    "title": "Practical 5: Establish a Connection with Remote VMs Through an RDP Client",
    "category": "AWS",
    "objective": "Launch a Windows Server EC2 instance (or configure a remote Windows VM), allow TCP Port 3389 (RDP) in the Security Group, decrypt the Administrator password using the `.pem` Key Pair, and connect via Remote Desktop Connection (RDP).",
    "requirements": [
      "AWS Account / Sandbox.",
      "Windows \"Remote Desktop Connection\" (`mstsc.exe` built into Windows) or Microsoft Remote Desktop app on macOS.",
      "The `.pem` key pair created during instance launch."
    ],
    "conceptsRequired": [
      "Remote Desktop Protocol (RDP) on TCP Port 3389",
      "Asymmetric Key Pair password decryption in AWS EC2",
      "Security Group Inbound Firewall Rules"
    ],
    "costWarning": "Windows Server EC2 instances can cost more per hour than Linux instances if outside Free Tier limits. Always check pricing beforehand, select a small eligible size (`t2.micro` / `t3.micro`), and **Terminate** the Windows EC2 instance as soon as your RDP test succeeds!",
    "steps": [
      {
        "stepNumber": 1,
        "title": "Launch a Windows Server EC2 Instance",
        "detail": "Open EC2 -> Launch instances -> Select Quick Start -> **Microsoft Windows Server** (Free-tier eligible Base AMI). Choose `t2.micro`/`t3.micro` and create/select a `.pem` Key Pair.",
        "hinglishHint": "EC2 mein Microsoft Windows Server AMI select karo aur apna `.pem` key pair download/select karo."
      },
      {
        "stepNumber": 2,
        "title": "Allow RDP Traffic (TCP Port 3389) in Security Group",
        "detail": "In Network settings -> Firewall (Security groups) -> Check \"Allow RDP traffic from My IP\" (TCP Port `3389`). Never leave RDP open to `0.0.0.0/0` in production!",
        "hinglishHint": "Security Group mein TCP Port **3389 (RDP)** ko sirf \"My IP\" ke liye allow karo."
      },
      {
        "stepNumber": 3,
        "title": "Wait for Status Checks (Windows Takes ~4–5 Minutes)",
        "detail": "Wait until Instance State is `Running` and `2/2 checks passed`. Windows takes a few minutes to generate its initial Administrator password.",
        "hinglishHint": "Windows instance ko ready hone mein 4–5 minute lagte hain, `2/2 checks passed` hone ka wait karo."
      },
      {
        "stepNumber": 4,
        "title": "Retrieve & Decrypt the Windows Administrator Password",
        "detail": "Select your Windows EC2 -> Click \"Connect\" -> Choose \"RDP client\" tab -> Click \"Get password\" -> Upload your `.pem` private key file -> Click \"Decrypt password\". Copy the Public DNS/IP, Username (`Administrator`), and decrypted password!",
        "hinglishHint": "Connect -> RDP client -> Get password mein apni `.pem` file upload karke \"Decrypt password\" dabao aur password copy kar lo."
      },
      {
        "stepNumber": 5,
        "title": "Connect Using Remote Desktop Client (`mstsc`)",
        "detail": "Download the `.rdp` shortcut from the Connect tab (or open `mstsc.exe` on Windows), paste the Public IP/DNS, enter Username `Administrator` and the decrypted password, accept the certificate prompt, and view the live remote Windows desktop! Terminate the instance when done.",
        "hinglishHint": "Apne PC par Remote Desktop Connection kholo, Public IP, `Administrator` aur decrypted password dalo—aapka remote cloud desktop khul jayega! Test ke baad instance Terminate kar do."
      }
    ],
    "expectedOutput": "Remote Windows Server desktop opens interactively inside your RDP client window; clicking Start/Server Manager confirms live remote access.",
    "easyEnglish": "To connect to a Windows cloud VM remotely, you open TCP port 3389 in its Security Group, decrypt the generated Administrator password with your private `.pem` key file, and log in using the Remote Desktop (RDP) client.",
    "hinglish": "Remote Windows VM se connect karne ke liye Security Group mein port 3389 (RDP) open karo, `.pem` file se Administrator password decrypt karo, aur Remote Desktop (`mstsc`) app se Public IP daal kar login kar lo!",
    "commonErrors": [
      {
        "error": "\"Password is not available yet\" when clicking Get Password",
        "solution": "Wait at least 4–5 minutes after launching the Windows instance until system log initialization completes."
      },
      {
        "error": "RDP connection fails / cannot reach remote computer",
        "solution": "Verify Security Group allows TCP Port 3389 from your current public IP (your IP changes if you switch Wi-Fi/hotspot!) and check that the instance has a Public IPv4 address."
      }
    ],
    "vivaQuestions": [
      {
        "question": "Which port number and protocol does RDP use by default?",
        "answerEnglish": "TCP Port 3389 (whereas SSH for Linux uses TCP Port 22).",
        "answerHinglish": "RDP default mein TCP Port 3389 use karta hai (aur Linux SSH Port 22)."
      },
      {
        "question": "How does AWS keep your initial Windows Administrator password secret?",
        "answerEnglish": "AWS encrypts it using your Key Pair’s public key; only you can decrypt it locally/in-browser with your private `.pem` file.",
        "answerHinglish": "AWS password ko aapki public key se encrypt karta hai, jise sirf aap apni private `.pem` file se decrypt kar sakte ho."
      }
    ]
  },
  {
    "id": 6,
    "title": "Practical 6: Create an S3 Bucket with Proper Configurations",
    "category": "AWS",
    "objective": "Create an Amazon S3 bucket using globally unique DNS-compliant naming, configure Region, Versioning, Encryption, and Block Public Access settings, upload objects, and inspect object URLs.",
    "requirements": [
      "AWS Account / Sandbox with S3 permissions.",
      "Sample image/PDF/text files from your computer to upload."
    ],
    "conceptsRequired": [
      "Object Storage vs Block Storage (Unit VI)",
      "Global Unique DNS-Compliant Bucket Naming",
      "Block Public Access, Bucket Versioning, Server-Side Encryption (SSE-S3 / SSE-KMS)"
    ],
    "costWarning": "S3 charges per GB-month stored and per GET/PUT request (data transfer IN is free). Keep uploaded test files small (a few KBs/MBs), verify pricing, and delete the objects & bucket when the lab ends.",
    "steps": [
      {
        "stepNumber": 1,
        "title": "Open Amazon S3 Console & Click Create Bucket",
        "detail": "Search \"S3\" in AWS Console -> Click \"Create bucket\". Note that S3 console shows \"Global\" view, though every bucket lives inside a specific Region you pick.",
        "hinglishHint": "AWS Console mein S3 kholo aur \"Create bucket\" par click karo."
      },
      {
        "stepNumber": 2,
        "title": "Set Globally Unique Bucket Name & Region",
        "detail": "Enter a globally unique lowercase DNS-compliant name (e.g., `cse423-notes-studentname-2026` — no uppercase letters or underscores!). Select your nearby AWS Region (e.g., `ap-south-1` Mumbai).",
        "hinglishHint": "Bucket ka naam globally unique aur small letters mein rakho (jaise `cse423-yourname-2026`), aur apna Region chuno."
      },
      {
        "stepNumber": 3,
        "title": "Configure Object Ownership & Block Public Access",
        "detail": "Keep Object Ownership at \"ACLs disabled (recommended)\". Leave \"Block all public access\" CHECKED for private storage security.",
        "hinglishHint": "Private safe bucket ke liye \"Block all public access\" ON rakho."
      },
      {
        "stepNumber": 4,
        "title": "Configure Bucket Versioning, Tags & Encryption",
        "detail": "Enable **Bucket Versioning** (protects against accidental overwrites/deletes!). Add a Tag (e.g., `Course=CSE423`). Under Default Encryption, select **SSE-S3 (AES-256)** -> Click \"Create bucket\".",
        "hinglishHint": "Versioning Enable karo (galti se delete/overwrite bachane ke liye) aur SSE-S3 encryption set karke Create bucket dabao."
      },
      {
        "stepNumber": 5,
        "title": "Upload Objects & Test Versioning / Presigned Access",
        "detail": "Open your bucket -> Click \"Upload\" -> Add a small sample file -> Upload. Click the uploaded file to view its Object URL, Storage Class (`Standard`), ETag, and try clicking \"Open\" (works inside authenticated console; direct Object URL returns Access Denied because Block Public Access is ON!).",
        "hinglishHint": "Ek chhoti file upload karo, uski properties aur Object URL dekho. Direct URL browser mein khologe toh Access Denied aayega kyunki bucket private hai!"
      }
    ],
    "expectedOutput": "S3 bucket created with Versioning & SSE-S3 enabled; uploaded object appears with metadata and private protection intact.",
    "easyEnglish": "This practical guides you to create an S3 bucket with a globally unique lowercase name, enable Versioning and AES-256 (SSE-S3) encryption, keep Block Public Access enabled for security, and upload objects.",
    "hinglish": "Is practical mein aap ek S3 bucket banate ho (unique lowercase naam ke saath), security ke liye Block Public Access aur SSE-S3 encryption on rakhte ho, Versioning chalu karte ho, aur files upload karke object details dekhte ho.",
    "commonErrors": [
      {
        "error": "\"Bucket with the same name already exists\"",
        "solution": "S3 bucket names must be unique across ALL AWS accounts worldwide! Add your initials, roll number, or random digits (e.g., `-2026-ab`)."
      },
      {
        "error": "\"Bucket name must not contain uppercase characters or underscores\"",
        "solution": "Use only lowercase letters `a-z`, numbers `0-9`, and hyphens `-` so the name is DNS-compliant."
      }
    ],
    "vivaQuestions": [
      {
        "question": "Why must an S3 bucket name be globally unique?",
        "answerEnglish": "Because S3 buckets are accessed through global DNS-based HTTP/HTTPS URLs (`https://bucket-name.s3.region.amazonaws.com`).",
        "answerHinglish": "Kyunki har S3 bucket ko internet par ek unique DNS web URL milta hai, isliye poore world mein naam repeat nahi ho sakta."
      },
      {
        "question": "What is S3 data durability and how is it achieved?",
        "answerEnglish": "11 9s (99.999999999%) durability, achieved by redundantly storing objects across at least three facilities within the chosen Region.",
        "answerHinglish": "11 9s (99.999999999%) durability—AWS aapke data ko ek Region ki kam se kam 3 alag facilities mein save karta hai."
      }
    ]
  },
  {
    "id": 7,
    "title": "Practical 7: Create a Static Website for Cloud Deployment (on Amazon S3)",
    "category": "AWS",
    "objective": "Deploy a static HTML/CSS website onto Amazon S3 by enabling Static Website Hosting, configuring public read access via a Bucket Policy, and verifying the live website endpoint URL.",
    "requirements": [
      "AWS Account / Sandbox.",
      "A simple `index.html` (and optional `error.html` / `style.css`) file on your computer."
    ],
    "conceptsRequired": [
      "Static vs Dynamic Websites (HTML/CSS/JS served directly without a backend server)",
      "S3 Bucket Policies (Resource-based JSON Policy)",
      "S3 Static Website Endpoint vs Object URL"
    ],
    "costWarning": "S3 Static Website Hosting bills tiny storage and GET request/outbound transfer fees beyond Free Tier limits. Always check pricing and empty/delete the bucket after demonstration.",
    "steps": [
      {
        "stepNumber": 1,
        "title": "Prepare a Simple Static Website (`index.html`)",
        "detail": "Create an `index.html` file on your PC (e.g., a personal portfolio or \"Hello from CSE423 Cloud!\" page with CSS styling) and an optional `error.html`.",
        "hinglishHint": "Apne PC par ek simple `index.html` (aur chaaho toh `error.html`) bana lo."
      },
      {
        "stepNumber": 2,
        "title": "Create Bucket & Uncheck \"Block all public access\"",
        "detail": "Create a new S3 bucket (e.g., `cse423-static-site-yourname`). Under \"Block Public Access settings\", uncheck \"Block all public access\" and check the acknowledgment box because a public website needs visitors to read HTML files.",
        "hinglishHint": "Naya bucket banao aur is baar \"Block all public access\" ko untick + confirm karo kyunki public website sabko dikhni chahiye."
      },
      {
        "stepNumber": 3,
        "title": "Upload `index.html` & Enable Static Website Hosting",
        "detail": "Upload `index.html` (and `error.html`) to the bucket root. Go to Bucket -> **Properties** tab -> Scroll to bottom -> **Static website hosting** -> Edit -> Enable -> Type `index.html` as Index document -> Save changes and copy the **Bucket website endpoint** URL!",
        "hinglishHint": "`index.html` upload karo, phir Properties -> Static website hosting Enable karke `index.html` likho aur endpoint URL copy kar lo."
      },
      {
        "stepNumber": 4,
        "title": "Attach a Public-Read Bucket Policy",
        "detail": "Go to Bucket -> **Permissions** tab -> **Bucket policy** -> Edit -> Paste a JSON policy granting `\"Principal\": \"*\"`, `\"Action\": \"s3:GetObject\"`, `\"Resource\": \"arn:aws:s3:::YOUR-BUCKET-NAME/*\"` -> Save.",
        "hinglishHint": "Permissions -> Bucket policy mein jaakar `s3:GetObject` public allow karne wali JSON policy paste karo (apne bucket ka sahi naam daalna mat bhoolna!)."
      },
      {
        "stepNumber": 5,
        "title": "Test Your Live Website & Clean Up",
        "detail": "Open the **Bucket website endpoint** (`http://your-bucket.s3-website-region.amazonaws.com`) in a new browser tab—your webpage renders live from the cloud without any EC2 server! Delete files & bucket afterward.",
        "hinglishHint": "Endpoint URL browser mein kholo—bina kisi EC2 server ke aapki static website live chal padegi!"
      }
    ],
    "expectedOutput": "Opening the S3 Static Website Endpoint in any browser loads your `index.html` page cleanly with HTTP 200 OK.",
    "easyEnglish": "Amazon S3 can host HTML, CSS, and JS static websites directly without running a web server. You disable Block Public Access, upload `index.html`, enable Static Website Hosting under Properties, and attach a `s3:GetObject` Bucket Policy.",
    "hinglish": "S3 par bina koi EC2 server chalaye aap apni HTML/CSS/JS static website live kar sakte ho: Block Public Access hatao, `index.html` upload karo, Properties mein Static Website Hosting on karo, aur Permissions mein `s3:GetObject` Bucket Policy laga do!",
    "commonErrors": [
      {
        "error": "403 Forbidden when opening the website endpoint",
        "solution": "Either \"Block all public access\" is still ON, or your Bucket Policy is missing `/*` at the end of the Resource ARN (`arn:aws:s3:::bucket-name/*`)."
      },
      {
        "error": "404 Not Found",
        "solution": "Ensure `index.html` is uploaded at the root of the bucket (not inside a subfolder) and the filename casing matches `index.html` exactly."
      }
    ],
    "vivaQuestions": [
      {
        "question": "Can Amazon S3 directly run PHP, Python, or Node.js backend code?",
        "answerEnglish": "No! S3 hosts ONLY static client-side files (HTML, CSS, JS, images). Server-side code needs EC2, Elastic Beanstalk, or Lambda.",
        "answerHinglish": "Nahi! S3 sirf static files (HTML, CSS, JS, photos) chala sakta hai; backend code (PHP/Python/Node) ke liye EC2, Beanstalk ya Lambda chahiye."
      },
      {
        "question": "Which IAM policy type is attached directly to an S3 bucket?",
        "answerEnglish": "A Resource-based policy (Bucket Policy).",
        "answerHinglish": "Resource-based policy (jise S3 mein Bucket Policy kehte hain)."
      }
    ]
  },
  {
    "id": 8,
    "title": "Practical 8: Calculate Service Bills Using the AWS Pricing Calculator",
    "category": "AWS",
    "objective": "Use the official AWS Pricing Calculator (`calculator.aws`) to estimate monthly and 12-month cloud costs for a realistic web architecture (EC2 + EBS + S3) and compare On-Demand vs Savings Plans / Reserved pricing.",
    "requirements": [
      "Web browser with internet access to `https://calculator.aws` (no AWS credit card or account login required!)."
    ],
    "conceptsRequired": [
      "Cloud Cost Estimation & TCO (Unit III)",
      "EC2 Pricing Models: On-Demand vs Savings Plans vs Reserved Instances (Unit V)",
      "EBS GB-month + S3 storage/requests/outbound transfer pricing (Unit VI)"
    ],
    "costWarning": "The AWS Pricing Calculator is 100% free to use for planning and does NOT create real AWS resources or charge your card. Actual bills in a live AWS account depend on real usage, Region, and data transfer.",
    "steps": [
      {
        "stepNumber": 1,
        "title": "Open AWS Pricing Calculator & Create Estimate",
        "detail": "Visit `https://calculator.aws` -> Click \"Create estimate\".",
        "hinglishHint": "Browser mein `calculator.aws` kholo aur \"Create estimate\" par click karo."
      },
      {
        "stepNumber": 2,
        "title": "Select Region & Add Amazon EC2 Service",
        "detail": "Pick a Region (e.g., Asia Pacific Mumbai `ap-south-1`). Search \"Amazon EC2\" -> Click Configure. Enter specs: Linux OS, `t3.medium` (2 vCPU, 4 GB RAM), quantity 2 instances, 730 hours/month (24x7). Observe the On-Demand monthly cost.",
        "hinglishHint": "Region chuno (jaise Mumbai), phir Amazon EC2 add karke 2 `t3.medium` Linux servers 730 hours/month ke liye calculate karo."
      },
      {
        "stepNumber": 3,
        "title": "Compare On-Demand vs 1-Year / 3-Year Savings Plans or Reserved",
        "detail": "Inside the EC2 calculator panel, switch the Pricing Strategy from \"On-Demand\" to \"Compute Savings Plans (1-yr / 3-yr)\" or \"EC2 Instance Savings Plans\". Record the huge percentage discount!",
        "hinglishHint": "On-Demand se 1-year ya 3-year Savings Plan par switch karke dekho ki bill mein kitna bada discount aata hai!"
      },
      {
        "stepNumber": 4,
        "title": "Add Amazon EBS & Amazon S3 to the Same Estimate",
        "detail": "Under EC2 Storage, add 50 GB General Purpose SSD (`gp3`) EBS per instance. Then click \"Add service\" -> Search \"Amazon S3\" -> Configure S3 Standard with 100 GB storage, 50,000 GET requests, 10,000 PUT requests, and 50 GB outbound data transfer.",
        "hinglishHint": "Ab usi estimate mein 50 GB EBS SSD aur 100 GB Amazon S3 storage bhi jodo."
      },
      {
        "stepNumber": 5,
        "title": "Review Total Monthly + 12-Month Summary & Export",
        "detail": "Click \"View summary\" to inspect Upfront cost, Monthly cost, and Total 12-month cost breakdown. Click \"Export\" (CSV/PDF) or \"Share\" to save your architecture bill report.",
        "hinglishHint": "\"View summary\" mein poora Monthly aur 12-Month ka bill breakdown dekho aur export kar lo!"
      }
    ],
    "expectedOutput": "A complete cost estimate showing line-by-line monthly & 12-month pricing for EC2 + EBS + S3, plus documented savings when switching from On-Demand to Reserved/Savings Plans.",
    "easyEnglish": "The AWS Pricing Calculator lets you plan and estimate monthly bills BEFORE launching real resources. You pick a Region, select services (like EC2, EBS, and S3), enter specs and hours, compare On-Demand vs Reserved/Savings Plans, and export the estimate.",
    "hinglish": "AWS Pricing Calculator (`calculator.aws`) ek free tool hai jisme aap koi bhi resource kharidne se PEHLE dekh sakte ho ki mahine ka bill kitna aayega! Isme Region, EC2, EBS, S3 ke numbers dalo aur On-Demand vs Reserved/Savings Plans ka farq compare karke report export kar lo.",
    "commonErrors": [
      {
        "error": "Forgetting Data Transfer Out or EBS storage costs",
        "solution": "Inbound traffic to AWS is generally free, but outbound internet traffic and EBS GB-month storage add to real bills—always include them in estimates."
      }
    ],
    "vivaQuestions": [
      {
        "question": "Why does the AWS Pricing Calculator ask you to choose a Region first?",
        "answerEnglish": "Because AWS service pricing varies by Region (for example, US East Ohio can be cheaper per hour than Asia Pacific Tokyo).",
        "answerHinglish": "Kyunki har AWS Region mein servers aur storage ke rates alag-alag hote hain."
      },
      {
        "question": "What are the 3 basic steps to use any Cloud Cost Estimator (from Unit 3)?",
        "answerEnglish": "1. Pick a service, 2. Enter what you need (servers, hours, OS, storage), 3. Read the monthly estimate.",
        "answerHinglish": "1. Service chuno, 2. Zarurat ke numbers bharo (servers, ghante, OS), 3. Monthly bill estimate dekho."
      }
    ]
  }
];
window.CSE423_DATA.EXTRA_COMPARISONS = [
  {
    "id": "cmp-virt-vs-cloud",
    "unitId": 1,
    "title": "Virtualization vs Cloud Computing",
    "columns": [
      "Aspect",
      "Virtualization",
      "Cloud Computing"
    ],
    "rows": [
      {
        "aspect": "What It Is",
        "values": [
          "Technology that creates virtual VMs/networks/storage from 1 physical machine",
          "Delivery model providing on-demand metered IT services over the internet"
        ],
        "highlight": true
      },
      {
        "aspect": "Role / Relationship",
        "values": [
          "Foundation / enabling engine (Hypervisor + VMs)",
          "Complete service platform built ON TOP of virtualization (IaaS, PaaS, SaaS)"
        ],
        "highlight": true
      },
      {
        "aspect": "Self-Service & Billing",
        "values": [
          "Usually admin-managed; no built-in pay-per-use billing",
          "On-demand self-service portal with automatic metered pay-as-you-go billing"
        ],
        "highlight": true
      },
      {
        "aspect": "Examples",
        "values": [
          "VMware ESXi, VirtualBox, KVM, Hyper-V",
          "AWS, Microsoft Azure, Google Cloud Platform"
        ]
      }
    ],
    "englishSummary": "Virtualization is the core technology that splits physical hardware into Virtual Machines; Cloud Computing uses virtualization plus automation, self-service, and metering to deliver on-demand services over the internet.",
    "hinglishSummary": "Virtualization ek technology hai jo ek computer ke andar VMs banati hai; Cloud Computing usi virtualization ke upar self-service, auto-scaling aur pay-as-you-go billing jod kar internet par service deta hai!"
  }
];
window.CSE423_DATA.GLOSSARY_TERMS = [
  {
    "term": "Hypervisor (VMM)",
    "unitId": 1,
    "category": "Virtualization",
    "english": "Software (Type 1 Bare-Metal or Type 2 Hosted) that creates, runs, allocates resources to, and isolates Virtual Machines.",
    "hinglish": "Wo software jo ek physical computer par multiple Virtual Machines banata aur control karta hai (jaise ESXi, VirtualBox).",
    "examTip": "Type 1 = ESXi, Hyper-V, Xen, KVM; Type 2 = VirtualBox, VMware Workstation."
  },
  {
    "term": "Binary Translation & Hypercalls",
    "unitId": 1,
    "category": "x86 Virtualization",
    "english": "Binary Translation catches and translates Ring 0 Guest OS commands at runtime (Full Virtualization); Hypercalls are direct calls from a modified Guest OS to the Hypervisor (Paravirtualization).",
    "hinglish": "Full Virtualization mein Binary Translation bina OS badle commands translate karta hai; Paravirtualization mein OS modify karke Hypercalls bheje jaate hain."
  },
  {
    "term": "Intel VT-x / AMD-V (HVM)",
    "unitId": 1,
    "category": "x86 Virtualization",
    "english": "Hardware-assisted CPU virtualization adding a root privilege level (Ring 0P / Ring -1) for the VMM so unmodified Guest OSes stay in Ring 0D via VM Exits.",
    "hinglish": "CPU ke andar bana naya Ring -1 floor jisse bina OS badle sabse fast virtualization chalti hai."
  },
  {
    "term": "Shadow Page Table & TLB",
    "unitId": 1,
    "category": "Memory Virtualization",
    "english": "Data structure used by the VMM (accelerated via TLB — Table Lookahead / Translation Lookaside Buffer) to map Guest Physical Memory to actual host Machine Memory.",
    "hinglish": "VMM ka register jo VM ki nakli RAM ko host ki asli RAM se map karta hai."
  },
  {
    "term": "SR-IOV",
    "unitId": 1,
    "category": "Network Virtualization",
    "english": "Single Root I/O Virtualization lets VMs map directly to virtualized ports on physical NICs, bypassing the software vSwitch for higher network speed.",
    "hinglish": "VMs ko software vSwitch bypass karke seedha physical network card ke virtual ports se jodne ki fast technology."
  },
  {
    "term": "VLAN & VSAN",
    "unitId": 1,
    "category": "Network & Storage",
    "english": "VLAN logically segments a LAN into isolated broadcast domains; VSAN logically partitions a physical Storage Area Network (SAN) into isolated departmental SANs.",
    "hinglish": "VLAN ek network switch ko alag virtual networks mein baant-ta hai; VSAN ek bade storage SAN ko alag virtual storage pools mein baant-ta hai."
  },
  {
    "term": "Flynn’s Taxonomy (SISD/SIMD/MISD/MIMD)",
    "unitId": 1,
    "category": "Parallel Architecture",
    "english": "Classification of computer architectures by Instruction and Data streams: SISD (serial), SIMD (GPUs/images), MISD (multi-filter on 1 stream), MIMD (multi-core/clusters).",
    "hinglish": "Computers ke 4 parallel types: SISD (serial), SIMD (GPUs), MISD (1 data par kai instructions), aur MIMD (multi-core/cloud)."
  },
  {
    "term": "NIST Cloud Model (5-3-4)",
    "unitId": 2,
    "category": "Cloud Fundamentals",
    "english": "Standard definition: 5 Characteristics (On-Demand Self-Service, Broad Network Access, Resource Pooling, Rapid Elasticity, Measured Service) + 3 Service Models (IaaS, PaaS, SaaS) + 4 Deployment Models (Public, Private, Hybrid, Community).",
    "hinglish": "Cloud ki standard definition: 5 Characteristics + 3 Service Models + 4 Deployment Models."
  },
  {
    "term": "Cloud Cube Model",
    "unitId": 2,
    "category": "Cloud Security",
    "english": "Extends NIST with 4 security dimensions: Internal/External, Proprietary/Open, Perimeterised/De-perimeterised, and Insourced/Outsourced.",
    "hinglish": "NIST ke upar 4 security axes jodne wala model taaki cloud network safe rahe."
  },
  {
    "term": "Seven-Step Migration Model",
    "unitId": 2,
    "category": "Cloud Migration",
    "english": "Structured migration path: 1. Assessment, 2. Isolation, 3. Mapping, 4. Re-architect/Deploy, 5. Augmentation, 6. Testing (Shadow-test), 7. Monitor & Maintain.",
    "hinglish": "Cloud par safely shift hone ke 7 steps: Assess -> Isolate -> Map -> Re-architect -> Augment -> Test -> Monitor."
  },
  {
    "term": "Live vs Cold vs Storage Migration",
    "unitId": 2,
    "category": "VM Migration",
    "english": "Live moves running VMs with zero downtime; Cold shuts down VMs before transfer; Storage migrates virtual disks while the VM keeps running.",
    "hinglish": "Live = chalti VM shift (0 downtime), Cold = band karke shift, Storage = chalte hue sirf disk shift."
  },
  {
    "term": "Cloud Middleware & Interoperability",
    "unitId": 2,
    "category": "Cloud Migration",
    "english": "Middleware (\"IT plumbing\") bridges OS and apps via API Gateways, Message Brokers, and iPaaS; Interoperability uses open APIs/standards to cut Vendor Lock-In.",
    "hinglish": "Middleware apps aur servers ko jodne wali plumbing hai; Interoperability open standards se clouds ko aapas mein jodne aur vendor lock-in khatam karne ki power hai."
  },
  {
    "term": "Cloud Bursting",
    "unitId": 3,
    "category": "Cloud Architecture",
    "english": "Dynamic hybrid scaling using an Automated Scaling Listener and Resource Replication to burst overflow traffic out to standby public cloud during peaks and burst back in when quiet.",
    "hinglish": "Bheed badhne par private server se extra traffic apne aap public cloud par bhej dena (\"Burst Out\") aur kam hone par wapas le aana (\"Burst In\")."
  },
  {
    "term": "Elastic Disk (Thin) Provisioning",
    "unitId": 3,
    "category": "Cloud Architecture",
    "english": "Allocates virtual disk space dynamically near-zero at start via hypervisor thin-provisioning and bills strictly for actual data stored using a pay-per-use monitor.",
    "hinglish": "Fixed size ke bajaye sirf utni hi disk space allot aur bill karna jitna data asli mein save kiya gaya ho."
  },
  {
    "term": "Service Level Agreement (SLA)",
    "unitId": 3,
    "category": "Cloud Architecture",
    "english": "Formal performance contract (uptime, latency, reliability, warranties, penalties). Lifecycle: Discover -> Define -> Establish -> Monitor -> Terminate -> Enforce Penalties.",
    "hinglish": "Provider aur customer ke beech uptime aur speed ki written guarantee, fail hone par penalty milti hai."
  },
  {
    "term": "Laws of Cloudonomics (10 Laws)",
    "unitId": 3,
    "category": "Cloud Economics",
    "english": "Joe Weinman’s 10 economic laws covering spiky utility savings, staggered peaks (Peak of sum <= Sum of peaks), 100x1h space-time continuum, and 4x dispersion for half latency.",
    "hinglish": "10 rules jo samjhate hain ki shared cloud sasta, tez (100 servers 1 ghante mein) aur reliable kyun hota hai."
  },
  {
    "term": "Total Cost of Ownership (TCO)",
    "unitId": 3,
    "category": "Cloud Economics",
    "english": "Full lifecycle cost of a system over 3–5 years: purchasing, power, space, staffing, and maintenance.",
    "hinglish": "Kisi system ko kharidne, bijli/jagah, staff aur maintenance ka 3–5 saal ka poora kharcha."
  },
  {
    "term": "AWS Region, AZ & Edge Location",
    "unitId": 4,
    "category": "AWS Infra",
    "english": "Region = geographic area; AZ = isolated data centers <100 km apart with private fiber; Edge Location = city cache node for CloudFront CDN & Route 53 DNS.",
    "hinglish": "Region = bada shehar/area; AZ = alag power wali isolated buildings; Edge Location = fast video/web caching center."
  },
  {
    "term": "Shared Responsibility Model",
    "unitId": 4,
    "category": "AWS Security",
    "english": "AWS manages Security OF the Cloud (physical data centers, HW, virtualization); Customer manages Security IN the Cloud (data, Guest OS patches, IAM, Security Groups).",
    "hinglish": "Building aur hardware AWS ka (\"OF the Cloud\"), data aur taala-chabhi aapki (\"IN the Cloud\")."
  },
  {
    "term": "IAM Policy Evaluation & SCP",
    "unitId": 4,
    "category": "AWS Security",
    "english": "IAM defaults to Implicit Deny; Explicit Deny ALWAYS overrides Explicit Allow. Service Control Policies (SCPs) in AWS Organizations set maximum boundaries without granting permissions.",
    "hinglish": "Default mein sab Deny hai aur Explicit Deny sabko hara deta hai; SCP sirf max limit lagata hai."
  },
  {
    "term": "AMI, Security Group & Key Pair",
    "unitId": 5,
    "category": "AWS Compute",
    "english": "AMI = OS/app template; Security Group = stateful virtual firewall outside Guest OS (ports 22/80/3389); Key Pair = public+private `.pem` key for SSH/RDP login.",
    "hinglish": "AMI = OS template; Security Group = firewall ports; Key Pair = login karne ki `.pem` chabhi."
  },
  {
    "term": "EC2 Spot Instances & Dedicated Hosts",
    "unitId": 5,
    "category": "AWS Compute",
    "english": "Spot = spare capacity up to ~90% off with 2-min interruption notice; Dedicated Host = entire physical server for 1 customer (BYOL & compliance).",
    "hinglish": "Spot = 90% sasta par 2-min notice par wapas ja sakta hai; Dedicated Host = poora physical server sirf aapke liye."
  },
  {
    "term": "AWS Lambda & Fargate",
    "unitId": 5,
    "category": "Serverless Compute",
    "english": "Lambda runs event-driven functions (<=15 min, <=10,240 MB RAM, ₹0 idle); Fargate runs ECS/EKS containers without managing EC2 servers.",
    "hinglish": "Lambda bina server ke short functions chalata hai; Fargate bina server ke containers chalata hai."
  },
  {
    "term": "EBS vs S3 vs EFS vs Glacier",
    "unitId": 6,
    "category": "AWS Storage",
    "english": "EBS = block disk for 1 EC2 in 1 AZ; S3 = URL object store (5 TB max, 11 9s); EFS = shared multi-AZ Linux NFS; Glacier = cold archive (40 TB max, min-to-hr retrieval).",
    "hinglish": "EBS = 1 EC2 ki disk; S3 = URL object storage; EFS = shared Linux folder; Glacier = sasta cold archive."
  },
  {
    "term": "RDS vs Aurora vs DynamoDB vs Redshift",
    "unitId": 6,
    "category": "AWS Databases",
    "english": "RDS = managed SQL (6 engines, Multi-AZ); Aurora = 5x MySQL/3x Postgres (15 replicas, <60s recovery); DynamoDB = <10ms NoSQL; Redshift = petabyte MPP Data Warehouse.",
    "hinglish": "RDS = normal SQL; Aurora = super-fast resilient SQL; DynamoDB = millisecond NoSQL; Redshift = analytics Data Warehouse."
  }
];
window.CSE423_DATA.REVISION_SHEETS = [
  {
    "unitId": 1,
    "title": "Unit I Final Revision Sheet",
    "subtitle": "Virtualization & Overview of Distributed Computing",
    "definitions": [
      {
        "term": "Virtualization",
        "meaning": "Creating software-based virtual versions of computers, OS, storage, or networks via an abstraction layer.",
        "hinglish": "Ek physical machine mein software se kai virtual computers banana."
      },
      {
        "term": "Hypervisor (VMM)",
        "meaning": "Software that creates, isolates, and manages VMs on physical hardware.",
        "hinglish": "VMs banane aur hardware baantne wala manager software."
      },
      {
        "term": "VLAN & VSAN",
        "meaning": "Logical segmentation of a physical LAN (broadcast domains) and physical SAN (storage partitions).",
        "hinglish": "Ek physical network ya storage ko logically alag-alag parts mein baantna."
      },
      {
        "term": "Parallel System",
        "meaning": "Tightly coupled processors sharing a single global primary memory and global clock.",
        "hinglish": "Ek hi common RAM aur clock share karne wale multiple CPUs."
      },
      {
        "term": "Distributed System",
        "meaning": "Independent networked computers with distributed memory and no global clock collaborating as one.",
        "hinglish": "Network se jude alag-alag computers jo milkar kaam karein (jaise ATM network)."
      }
    ],
    "keyDifferences": [
      {
        "title": "Type 1 vs Type 2 Hypervisor",
        "summary": "Type 1 runs directly on bare-metal hardware (ESXi, Hyper-V, KVM, Xen — fast); Type 2 runs atop a Host OS (VirtualBox, Workstation — easy for testing)."
      },
      {
        "title": "Full vs Para vs HVM",
        "summary": "Full = Binary Translation (no OS change, slower); Para = Hypercalls (OS modified, no Windows); HVM = Intel VT-x/AMD-V Ring -1 (no OS change, best speed)."
      },
      {
        "title": "Xen vs VMware ESXi I/O",
        "summary": "Xen uses Indirect Split Driver (Domain U frontend -> Domain 0 backend); ESXi uses Direct Driver Model inside the hypervisor."
      },
      {
        "title": "Parallel vs Distributed",
        "summary": "Parallel = Shared RAM + Global clock + Tbps bus (scientific); Distributed = Distributed RAM + No global clock + Gbps network (scalability/HA)."
      },
      {
        "title": "Cluster vs Grid",
        "summary": "Cluster = Local homogeneous nodes acting as 1 system (Render Farm); Grid = Geographically scattered heterogeneous nodes (Folding@home)."
      }
    ],
    "terminology": [
      "Host Machine",
      "Guest OS",
      "vCPU",
      "Ring 0 vs Ring 3",
      "Ring 0P / Ring 0D",
      "VM Exit",
      "Shadow Page Table",
      "TLB",
      "Domain 0 / Domain U",
      "SR-IOV",
      "SISD / SIMD / MISD / MIMD"
    ],
    "prosAndCons": [
      {
        "topic": "Virtualization",
        "pros": [
          "High hardware utilization",
          "Lower infra cost",
          "Multi-OS on 1 PC",
          "Easy snapshots/DR"
        ],
        "cons": [
          "Binary translation RAM/CPU overhead",
          "Type 2 Host OS dependency"
        ]
      },
      {
        "topic": "Distributed Systems",
        "pros": [
          "High scalability",
          "Fault tolerance",
          "Resource & info sharing",
          "Geographic access"
        ],
        "cons": [
          "Complex software development",
          "Network dependency",
          "Security & data consistency challenges"
        ]
      }
    ],
    "architectureAndNumbers": [
      "x86 has 4 Rings (0 = Kernel, 3 = User apps); HVM adds Ring -1 (Ring 0P) for VMM.",
      "3 Serial Computing Limits: Transmission speeds, Miniaturization limits, Economic constraints.",
      "4 Distributed System Requirements: Security & Reliability, Consistency of replicated data, Concurrent transactions, Fault tolerance.",
      "7 Computing Environments: Personal, Time-Sharing, Client-Server, Distributed, Grid, Cloud, Cluster."
    ],
    "examPointsEnglish": [
      "Always mention Intel VT-x / AMD-V and VM Exit traps when answering Hardware-Assisted Virtualization.",
      "For Flynn’s Taxonomy: SIMD = Graphics/Images; MISD = Multiple filters on 1 signal; MIMD = Modern multi-core/clusters.",
      "Primary disadvantage of Parallel Systems = Lack of scalability between shared memory and increasing CPUs."
    ],
    "examPointsHinglish": [
      "Exam mein x86 Rings (0 vs 3) aur Binary Translation vs Hypercalls zarur likhna.",
      "Parallel vs Distributed table aur Flynn ke 4 models (SISD, SIMD, MISD, MIMD) bahut important hain."
    ]
  },
  {
    "unitId": 2,
    "title": "Unit II Final Revision Sheet",
    "subtitle": "Introduction to Cloud Computing & Cloud Migration",
    "definitions": [
      {
        "term": "Cloud Computing",
        "meaning": "On-demand internet delivery of compute, storage, and apps billed pay-as-you-go.",
        "hinglish": "Internet par rent par servers/storage/software lena aur use ke hisab se pay karna."
      },
      {
        "term": "NIST Model",
        "meaning": "5 Characteristics + 3 Service Models (IaaS/PaaS/SaaS) + 4 Deployment Models (Public/Private/Hybrid/Community).",
        "hinglish": "5 Traits + 3 Services + 4 Deployments ka standard cloud framework."
      },
      {
        "term": "Cloud Cube Model",
        "meaning": "4 security axes: Internal/External, Proprietary/Open, Perimeterised/De-perimeterised, Insourced/Outsourced.",
        "hinglish": "Security ke liye 4 dimensions wala model."
      },
      {
        "term": "Cloud Middleware",
        "meaning": "IT plumbing layer connecting OS/networks and apps (API Gateways, Message Brokers, iPaaS).",
        "hinglish": "Apps aur servers ko aapas mein jodne wala bridge software."
      },
      {
        "term": "Interoperability",
        "meaning": "Ability of multiple cloud platforms to exchange and reuse data via open APIs/standards, cutting Vendor Lock-In.",
        "hinglish": "Alag-alag clouds ka bina lock-in ke milkar kaam karna."
      }
    ],
    "keyDifferences": [
      {
        "title": "Deployment Models",
        "summary": "Public (Netflix on AWS) | Private (Dropbox Magic Pocket) | Hybrid (BMW) | Community (NASA Nebula)."
      },
      {
        "title": "IaaS vs PaaS vs SaaS",
        "summary": "IaaS = You manage OS/Runtime/Apps (EC2 — Leased car); PaaS = You manage Code & Data only (Beanstalk — Uber); SaaS = Vendor manages all (Gmail — Bus)."
      },
      {
        "title": "VM Migration Types",
        "summary": "Live = Zero downtime; Cold = Shut down VM first; Storage = Move virtual disks while running."
      },
      {
        "title": "Data Migration vs Streaming",
        "summary": "Data Migration = Batch ETL (Extract, Transform, Load + Validation); Streaming = Continuous real-time event pipeline."
      }
    ],
    "terminology": [
      "Pay-as-you-go",
      "Multi-tenancy",
      "Virtual Infrastructure Manager",
      "SOAP & REST",
      "Rapid Elasticity",
      "Resource Pooling",
      "Measured Service",
      "Shadow Testing",
      "QoS (Scheduling, Admission Control, RAS)",
      "Portability (Data/App, Platform, Infra)"
    ],
    "prosAndCons": [
      {
        "topic": "Cloud Computing",
        "pros": [
          "Low upfront cost",
          "Rapid scalability",
          "Anywhere access",
          "Automated backups & maintenance"
        ],
        "cons": [
          "Requires reliable internet",
          "Vendor lock-in risk",
          "Security/privacy concerns",
          "Unexpected bills if unoptimized"
        ]
      }
    ],
    "architectureAndNumbers": [
      "Instagram Growth Case Study: 25,000 Day 1 -> 1M in 3 months -> 10M shortly after.",
      "7-Step Migration Model: 1. Assessment -> 2. Isolation -> 3. Mapping -> 4. Re-architect -> 5. Augmentation -> 6. Testing -> 7. Monitor & Maintain.",
      "3 Portability Types: Data & Application, Platform (IDE), Infrastructure (VM images)."
    ],
    "examPointsEnglish": [
      "Memorize the exact order of the Seven-Step Migration Model and the Banking Fraud ML Case Study.",
      "Be ready to list all 5 NIST Characteristics and all 4 Cloud Cube dimensions."
    ],
    "examPointsHinglish": [
      "7-Step Migration ka sequence (Assess -> Isolate -> Map -> Re-architect -> Augment -> Test -> Monitor) yaad kar lo.",
      "Case studies: Netflix (Public), Dropbox (Private), BMW (Hybrid), NASA Nebula (Community) likhne se extra marks milte hain."
    ]
  },
  {
    "unitId": 3,
    "title": "Unit III Final Revision Sheet",
    "subtitle": "Cloud Architecture & Cloud Economics",
    "definitions": [
      {
        "term": "Workload Distribution",
        "meaning": "Spreading requests across multiple servers via a Load Balancer with health checks and Self-Healing failover.",
        "hinglish": "Load Balancer se traffic kai servers mein baantna aur crash par auto-reroute karna."
      },
      {
        "term": "Capacity Planning",
        "meaning": "6-step loop measuring current loads, overload-testing limits, forecasting growth, and deploying capacity.",
        "hinglish": "Future ke CPU/RAM/storage ki zarurat pehle se predict karna."
      },
      {
        "term": "Cloud Bursting",
        "meaning": "Bursting overflow traffic from on-premise to standby public cloud using Automated Scaling Listener & Resource Replication.",
        "hinglish": "Peak load par private server se public cloud par overflow bhejna."
      },
      {
        "term": "Elastic Disk Provisioning",
        "meaning": "Dynamic thin-provisioning near zero size + pay-per-use monitor billing only for actual consumed GBs.",
        "hinglish": "Sirf utni hi storage ka bill dena jitni asli mein use hui ho."
      },
      {
        "term": "SOA & SLA",
        "meaning": "SOA = loosely coupled reusable services (SOAP/JSON); SLA = formal uptime/latency guarantee contract with penalties.",
        "hinglish": "SOA = reusable code services; SLA = uptime/speed ki written guarantee."
      }
    ],
    "keyDifferences": [
      {
        "title": "Frontend vs Backend",
        "summary": "Frontend = Client GUI/browser; Backend = App, Service, Runtime Cloud, Storage, Infra, Management, Security (connected by Internet)."
      },
      {
        "title": "Fixed vs Elastic Disk",
        "summary": "Fixed bills 2,400 GB (3x800 GB) even if OS uses 25 GB; Elastic bills ONLY 25 GB."
      },
      {
        "title": "Up-Front vs On-Going Costs",
        "summary": "On-premise = High Up-front CapEx; Cloud = Low Up-front OpEx, but 24x7 unoptimized ongoing costs can exceed on-premise!"
      },
      {
        "title": "3 Pricing Strategies",
        "summary": "Tiered (Amazon EC2), Per-Unit (GoGrid RAM/hr), Subscription (SaaS like Netflix/M365)."
      }
    ],
    "terminology": [
      "Composability",
      "Self-Healing",
      "Automated Scaling Listener",
      "Resource Replication",
      "Thin Provisioning",
      "SLA Polling Agent",
      "Usage & Admin Portal vs Native SLA UI",
      "TCO",
      "Showback Reports",
      "Cloudonomics"
    ],
    "prosAndCons": [
      {
        "topic": "Cloud Economics",
        "pros": [
          "Eliminates capital/maintenance/admin costs upfront",
          "Pay-as-you-go flexibility",
          "Economies of scale"
        ],
        "cons": [
          "75% of IT pros lack inventory visibility",
          "Forgotten idle VMs inflate monthly bills"
        ]
      }
    ],
    "architectureAndNumbers": [
      "6 SLA Lifecycle Stages: Discover -> Define -> Establish -> Monitor Violation -> Terminate -> Enforce Penalties.",
      "7 Cost Management Tools: Inventory Visibility, Cost Analytics, Role-Based Access, Controlled Stack Templates, Automated Alerts, Policy Governance (auto-shutdown), Budgets (Showback reports).",
      "Law 7 (Space-time): 1 server x 100 hrs ~= 100 servers x 1 hr. Law 8: 1/2 latency requires ~4x geographic locations.",
      "Law 3: Peak of the sum <= Sum of the peaks (IRCTC 10 AM + Netflix night)."
    ],
    "examPointsEnglish": [
      "Know all 10 Laws of Cloudonomics by Joe Weinman—especially Laws 1, 3, 7, 8, and 10.",
      "Explain Step 3 of Capacity Planning (load until overloaded) and the 2 Cloud Bursting mechanisms."
    ],
    "examPointsHinglish": [
      "10 Laws of Cloudonomics (IRCTC + Netflix, 100x1h, 4x locations) aur 7 Cost Control tools exam ke liye super important hain.",
      "SLA Monitoring mein External = Usage & Admin Portal, Internal = Native SLA UI yaad rakho."
    ]
  },
  {
    "unitId": 4,
    "title": "Unit IV Final Revision Sheet",
    "subtitle": "AWS Fundamentals, Global Infra, IAM & Security",
    "definitions": [
      {
        "term": "AWS Region & AZ",
        "meaning": "Region = isolated geographic area (>=2 AZs); AZ = isolated data centers <100 km apart with redundant power & private fiber.",
        "hinglish": "Region = bada geographical area; AZ = alag power/network wali data center buildings."
      },
      {
        "term": "Edge Locations",
        "meaning": "Global Points of Presence (+ Regional Edge Caches) used by CloudFront CDN and Route 53 DNS to reduce latency.",
        "hinglish": "User ke paas wale caching nodes jo speed tez karte hain."
      },
      {
        "term": "Shared Responsibility",
        "meaning": "AWS = Security OF the Cloud (hardware/facilities/virtualization); Customer = Security IN the Cloud (data/IAM/Guest OS/SG).",
        "hinglish": "Hardware/building AWS sambhalega, data/passwords/firewall aap."
      },
      {
        "term": "AWS IAM",
        "meaning": "No-cost global service managing Users, Groups, JSON Policies, and temporary Roles.",
        "hinglish": "Free global guard jo decide karta hai kaun kya access kar sakta hai."
      },
      {
        "term": "SCPs (AWS Organizations)",
        "meaning": "Service Control Policies set MAXIMUM permissions across account OUs without granting permissions themselves.",
        "hinglish": "Multiple accounts par maximum limit lagane wala policy."
      }
    ],
    "keyDifferences": [
      {
        "title": "Root User vs IAM User",
        "summary": "Root has unrestricted access (lock with MFA, delete access keys); IAM Users follow Least Privilege for daily work."
      },
      {
        "title": "CloudWatch vs CloudTrail",
        "summary": "CloudWatch monitors performance metrics; CloudTrail logs user activity & API calls (90-day Event History free)."
      },
      {
        "title": "Identity vs Resource Policy",
        "summary": "Identity attaches to User/Group/Role; Resource attaches directly to a resource (e.g., S3 bucket policy)."
      },
      {
        "title": "IAM vs Cognito",
        "summary": "IAM = AWS account admins/services; Cognito = web/mobile app end-user sign-up/sign-in (Google/FB/SAML)."
      }
    ],
    "terminology": [
      "Points of Presence",
      "Regional Edge Cache",
      "CloudFront",
      "Route 53",
      "Amazon VPC",
      "Implicit vs Explicit Deny",
      "Instance Profile",
      "MFA",
      "AWS KMS (FIPS 140-2 HSM)",
      "AWS Shield Standard/Advanced",
      "AWS Artifact",
      "Trusted Advisor"
    ],
    "prosAndCons": [
      {
        "topic": "AWS Global Infrastructure",
        "pros": [
          "Elastic & scalable",
          "Fault-tolerant redundant AZs",
          "High availability",
          "Low latency via Edge Locations"
        ],
        "cons": [
          "Cross-region data replication must be configured manually",
          "Services & pricing vary by Region"
        ]
      }
    ],
    "architectureAndNumbers": [
      "4 Region Selection Factors: Data Governance/Legal, Proximity (Latency), Service Availability, Costs.",
      "Availability Zones separated within 100 km; Data centers house 50,000–80,000 servers.",
      "4 Steps to Secure New AWS Account: 1. Stop Root & delete keys -> 2. Enable MFA -> 3. Enable CloudTrail -> 4. Enable Billing Reports.",
      "IAM Evaluation: Explicit Deny -> Explicit Allow -> Implicit Deny (default). Groups CANNOT be nested."
    ],
    "examPointsEnglish": [
      "Remember: Regions after March 20, 2019 are disabled by default until enabled; IAM is global & free.",
      "Explicit Deny ALWAYS overrides Allow; SCPs never grant permissions."
    ],
    "examPointsHinglish": [
      "Shared Responsibility Model aur IAM Permission Flow (Explicit Deny wins!) har exam mein aate hain.",
      "Account security ke 4 steps aur CloudTrail vs CloudWatch ka difference pakka yaad rakho."
    ]
  },
  {
    "unitId": 5,
    "title": "Unit V Final Revision Sheet",
    "subtitle": "AWS Compute Services (EC2, Managed, Containers)",
    "definitions": [
      {
        "term": "Amazon EC2 & AMI",
        "meaning": "EC2 = resizable cloud VMs (IaaS); AMI = template containing OS & pre-installed software.",
        "hinglish": "EC2 = cloud par virtual computer; AMI = uska OS template."
      },
      {
        "term": "Security Group & Key Pair",
        "meaning": "Security Group = stateful firewall outside Guest OS (ports 22/80/3389); Key Pair = `.pem` private key for secure login.",
        "hinglish": "Security Group = firewall rules; Key Pair = login ki `.pem` chabhi."
      },
      {
        "term": "AWS Lambda",
        "meaning": "Serverless event-driven compute running code on triggers/schedules with pay-per-execution billing.",
        "hinglish": "Bina server ke event par chalne wala code (₹0 jab idle)."
      },
      {
        "term": "Elastic Beanstalk",
        "meaning": "PaaS service automatically deploying, load balancing, and scaling web code at zero extra Beanstalk cost.",
        "hinglish": "Web code upload karo aur AWS khud server + scaling set kar dega."
      },
      {
        "term": "Containers (ECS/EKS/Fargate/ECR)",
        "meaning": "OS-level lightweight packages sharing the host kernel; ECR stores images, ECS/EKS orchestrate, Fargate runs serverlessly.",
        "hinglish": "Lightweight app packages jo host OS share karein; ECR storage, ECS/EKS manager, Fargate serverless runner."
      }
    ],
    "keyDifferences": [
      {
        "title": "EBS vs Instance Store",
        "summary": "EBS = persistent (can Stop & Start EC2); Instance Store = ephemeral (data DELETED on stop/failure)."
      },
      {
        "title": "5 EC2 Pricing Models",
        "summary": "On-Demand (flexible) | Reserved (1/3 yr) | Savings Plans ($/hr flexible) | Spot (up to 90% off, 2-min notice) | Dedicated Host (physical server/BYOL)."
      },
      {
        "title": "Containers vs VMs",
        "summary": "VMs = full Guest OS per VM (GBs, minutes); Containers = share OS kernel (MBs, seconds)."
      },
      {
        "title": "Lambda vs Batch vs Lightsail",
        "summary": "Lambda = short event tasks (<=15m); Batch = multi-hour queued jobs; Lightsail = fixed monthly VPS for blogs."
      }
    ],
    "terminology": [
      "9 Launch Decisions",
      "User Data Script",
      "Instance Profile",
      "ENA (100 Gbps)",
      "t3.large (Family.Gen.Size)",
      "pending/running/stopped/terminated",
      "CloudWatch (5m free / 1m paid)",
      "4 Cost Pillars",
      "Docker Image"
    ],
    "prosAndCons": [
      {
        "topic": "EC2 Spot Instances",
        "pros": [
          "Up to ~90% cheaper than On-Demand",
          "Great for stateless/checkpointed batch jobs"
        ],
        "cons": [
          "AWS can interrupt with only a 2-minute warning"
        ]
      }
    ],
    "architectureAndNumbers": [
      "EC2 Families: T/M (General), C (Compute), R/X/Z (Memory), P/G/F (Accelerated GPU), I/D/H (Storage).",
      "4 EC2 Cost Pillars: 1. Right size -> 2. Increase elasticity -> 3. Optimal pricing model -> 4. Optimize storage choices.",
      "Lambda Quotas: Max Timeout = 15 minutes; Max Memory = 10,240 MB; Package = 250 MB unzipped (10 GB container); Soft concurrency = 1,000."
    ],
    "examPointsEnglish": [
      "Memorize all 9 EC2 Launch Wizard steps and EC2 Lifecycle transitions (only EBS-backed can Stop).",
      "Know the exact Lambda limits (15 min, 10,240 MB) and Spot 2-minute interruption rule."
    ],
    "examPointsHinglish": [
      "EC2 families (`C`, `R/X`, `P/G`, `I/D`, `T/M`), Spot ka 2-min notice, aur Lambda ki 15-min limit zarur yaad rakhna!",
      "ECR (Store) -> ECS/EKS (Deploy) -> Fargate (Run without servers) pipeline MCQ mein aati hai."
    ]
  },
  {
    "unitId": 6,
    "title": "Unit VI Final Revision Sheet",
    "subtitle": "AWS Storage & Database Services",
    "definitions": [
      {
        "term": "Amazon EBS",
        "meaning": "Persistent block storage volume attached to 1 EC2 instance in the same AZ; incremental snapshots stored in S3.",
        "hinglish": "Ek EC2 ki persistent hard drive (same AZ mein)."
      },
      {
        "term": "Amazon S3",
        "meaning": "Unlimited URL-accessible object storage inside globally unique buckets (max 5 TB/object, 11 9s durability).",
        "hinglish": "Global unique buckets mein unlimited object storage (upload IN free)."
      },
      {
        "term": "Amazon EFS",
        "meaning": "Shared elastic NFSv4 file system mounted concurrently by thousands of Linux EC2s across multiple AZs.",
        "hinglish": "Hazaron Linux EC2s par ek saath mount hone wala shared network folder."
      },
      {
        "term": "Amazon S3 Glacier",
        "meaning": "Ultra-low-cost cold archival service (Vaults, Archives up to 40 TB, Vault Lock, default AES-256).",
        "hinglish": "Saalon purane cold data ko saste mein archive karne ki service."
      },
      {
        "term": "RDS, Aurora, DynamoDB, Redshift",
        "meaning": "RDS = Managed SQL (6 engines); Aurora = 5x MySQL/3x Postgres; DynamoDB = <10ms NoSQL; Redshift = Petabyte MPP Warehouse.",
        "hinglish": "RDS/Aurora = SQL, DynamoDB = fast NoSQL, Redshift = BI Analytics Warehouse."
      }
    ],
    "keyDifferences": [
      {
        "title": "Block (EBS) vs Object (S3)",
        "summary": "1-char edit in 1 GB file: EBS updates 1 small block; S3 re-uploads the entire 1 GB object."
      },
      {
        "title": "EBS Volume Types",
        "summary": "SSDs (General Purpose, Provisioned IOPS up to 64k) CAN boot EC2; HDDs (Throughput st1, Cold sc1) CANNOT be boot volumes."
      },
      {
        "title": "S3 vs Glacier",
        "summary": "S3 = ms latency, 5 TB max, optional SSE; Glacier = min/hr retrieval, 40 TB max, AES-256 default."
      },
      {
        "title": "RDS Multi-AZ vs Read Replicas",
        "summary": "Multi-AZ = Synchronous standby in another AZ for HA auto-failover; Read Replica = Asynchronous copy to offload reads (can be cross-Region)."
      },
      {
        "title": "DynamoDB Query vs Scan",
        "summary": "Query uses Primary Key index (fast); Scan reads entire table row-by-row (slow & expensive)."
      }
    ],
    "terminology": [
      "Baseline & Incremental Snapshot",
      "Path-style vs Virtual hosted URL",
      "S3 Intelligent-Tiering",
      "One Zone-IA",
      "Lifecycle Policy",
      "SSE-S3 / SSE-C / SSE-KMS",
      "Mount Target",
      "Vault Lock",
      "Partition & Sort Key",
      "Leader & Compute Nodes",
      "Redshift Spectrum"
    ],
    "prosAndCons": [
      {
        "topic": "Managed DBs (RDS/Aurora) vs DB on EC2",
        "pros": [
          "Automated OS/DB patching, backups & Multi-AZ failover",
          "Focus purely on app optimization"
        ],
        "cons": [
          "Less low-level OS/RDBMS customization than running your own DB on EC2"
        ]
      }
    ],
    "architectureAndNumbers": [
      "S3 & Glacier Durability = 11 9s (99.999999999%). S3 Standard Availability = 4 9s; Standard-IA = 3 9s.",
      "Glacier Retrieval Tiers: Expedited (1–5 min), Standard (3–5 hrs), Bulk (5–12 hrs).",
      "RDS supports 6 engines: MySQL, PostgreSQL, MariaDB, Oracle, SQL Server, IBM DB2; backup up to 100% of active DB is free.",
      "Aurora = 5x faster than MySQL, 3x faster than PostgreSQL, up to 15 Read Replicas, <60s crash recovery."
    ],
    "examPointsEnglish": [
      "Remember which EBS volumes cannot be boot volumes (Throughput-Optimized HDD & Cold HDD).",
      "Know the exact difference between Multi-AZ (synchronous HA) and Read Replicas (asynchronous read scaling)."
    ],
    "examPointsHinglish": [
      "EBS vs S3 vs EFS vs Glacier comparison aur 1-char edit test exam mein zarur aata hai.",
      "RDS (Multi-AZ vs Read Replica) aur DynamoDB (Query vs Scan) ke points pakka yaad rakho."
    ]
  }
];
