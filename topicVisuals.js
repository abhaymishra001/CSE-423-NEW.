window.CSE423_TOPIC_VISUALS = (function () {
  function card(title, body, caption) {
    return (
      '<div class="visual-diagram-card">' +
        '<div class="vd-header"><span class="vd-tag">🎨 Visual Explanation • ' + title + '</span></div>' +
        body +
        (caption ? '<p class="vd-caption">' + caption + '</p>' : '') +
      '</div>'
    );
  }

  function layer(color, title, sub) {
    return '<div class="vd-layer surf-' + color + ' tx-' + color + '">' + title + (sub ? '<span class="vd-sub">' + sub + '</span>' : '') + '</div>';
  }

  function node(color, title, sub) {
    return '<div class="vd-node surf-' + color + ' tx-' + color + '">' + title + (sub ? '<span class="vd-sub">' + sub + '</span>' : '') + '</div>';
  }

  function arrow(sym) {
    return '<div class="vd-arrow">' + (sym || '↓') + '</div>';
  }

  var VISUALS = {
    // ================= UNIT 1 =================
    'u1-fundamentals': card(
      'Virtualization Stack (How 1 PC Runs Many VMs)',
      layer('lavender', 'Applications / Guest OS in each VM', 'Ubuntu Linux • Windows 11 • Windows Server') +
      arrow('↕') +
      '<div class="vd-row">' +
        node('blue', 'VM 1', 'vCPU • vRAM • vDisk') +
        node('mint', 'VM 2', 'vCPU • vRAM • vDisk') +
        node('peach', 'VM 3', 'vCPU • vRAM • vDisk') +
      '</div>' +
      arrow('↕') +
      layer('pink', 'Hypervisor / Virtual Machine Monitor (VMM)', 'Type 1: ESXi, Hyper-V, KVM, Xen  |  Type 2: VirtualBox, Workstation (+ Host OS)') +
      arrow('↕') +
      layer('mint', 'Physical Host Hardware', 'Real CPU • 16 GB RAM • 512 GB SSD • NIC'),
      'One physical Host Machine is sliced by the Hypervisor into isolated Virtual Machines.'
    ),

    'u1-x86': card(
      'How x86 Solves the Ring 0 Privilege Conflict',
      '<div class="vd-row">' +
        node('peach', '1. Full Virtualization', 'Guest OS in Ring 1 (Unmodified)<br>↓ Binary Translation (Runtime)<br>VMM in Ring 0<br><em>Moderate speed, works on Windows</em>') +
        node('blue', '2. Paravirtualization', 'Guest OS Kernel Modified<br>↓ Direct Hypercalls<br>VMM in Ring 0<br><em>Faster, cannot edit closed Windows</em>') +
        node('mint', '3. Hardware-Assisted (HVM)', 'Guest OS in Ring 0D (Unmodified)<br>↓ Automatic VM Exit Trap<br>VMM in Ring -1 (Intel VT-x / AMD-V)<br><em>Best performance!</em>') +
      '</div>',
      'User apps sit in Ring 3; only HVM lets unmodified Guest OS keep Ring 0D while VMM takes Ring -1.'
    ),

    'u1-types': card(
      'Memory, I/O & Network Virtualization',
      '<div class="vd-row">' +
        node('lavender', 'Memory Virtualization', 'Guest Physical RAM<br>↓ Shadow Page Table + TLB<br>Actual Host RAM') +
        node('peach', 'I/O: Xen vs ESXi', 'Xen: Dom U → Dom 0 → HW<br>ESXi: VM → Hypervisor Drivers → HW') +
        node('blue', 'Network: vSwitch vs SR-IOV', 'Standard: VM → vSwitch → NIC<br>SR-IOV: VM → Direct NIC Port') +
      '</div>',
      'Every subsystem (CPU, RAM, Disk I/O, and NIC) gets virtualized cleanly without VMs colliding.'
    ),

    'u1-vlan-vsan': card(
      'VLAN (Virtual LAN) & VSAN (Virtual SAN)',
      '<div class="vd-row">' +
        '<div class="box surf-blue" style="display:flex;flex-direction:column;gap:0.4rem;">' +
          '<strong class="tx-blue" style="text-align:center;">Physical Switch ➔ VLANs</strong>' +
          node('lavender', 'VLAN 10: HR', 'Isolated Broadcast Domain') +
          node('mint', 'VLAN 20: Students', 'Cannot directly see HR!') +
        '</div>' +
        '<div class="box surf-peach" style="display:flex;flex-direction:column;gap:0.4rem;">' +
          '<strong class="tx-peach" style="text-align:center;">Physical SAN ➔ VSANs</strong>' +
          node('yellow', 'VSAN A: Engineering', 'Logical Storage Partition') +
          node('pink', 'VSAN B: Accounting', 'Centralized yet isolated!') +
        '</div>' +
      '</div>',
      'One physical switch/SAN is logically split into secure departmental zones.'
    ),

    'u1-benefits': card(
      'Server Consolidation & Virtualization Benefits',
      '<div class="vd-row">' +
        node('danger', 'BEFORE Virtualization', '4 Physical Servers @ 15% CPU each<br>High power, space &amp; hardware cost') +
        node('mint', 'AFTER Virtualization', '1 Physical Host + 4 Isolated VMs @ 80% CPU<br>Multi-OS + Snapshots + Fast Disaster Recovery!') +
      '</div>',
      'Same workloads run on 75% fewer physical machines with instant backup & cloning.'
    ),

    'u1-parallel-systems': card(
      'Tightly Coupled Parallel System Architecture',
      '<div class="vd-row">' +
        node('blue', 'CPU 1', 'Core 1') +
        node('blue', 'CPU 2', 'Core 2') +
        node('blue', 'CPU 3', 'Core 3') +
        node('blue', 'CPU 4', 'Core 4') +
      '</div>' +
      arrow('↕  High-Speed Bus (Tbps) + Global Clock  ↕') +
      layer('mint', 'Single Shared Primary Memory (Common Global Address Space)', 'All processors directly access this shared RAM'),
      'Fast concurrency for scientific computing, limited by memory-CPU scalability.'
    ),

    'u1-parallel-arch': card(
      'Flynn’s Classical Taxonomy (2 × 2 Matrix)',
      '<div class="vd-row">' +
        node('peach', 'SISD', '1 Instruction → 1 Data<br>(Serial PC / 1 Recipe)') +
        node('blue', 'SIMD', '1 Instruction → Many Data<br>(GPUs / Image Pixels)') +
        node('yellow', 'MISD', 'Many Instructions → 1 Data<br>(Multi-Filter on 1 Signal)') +
        node('mint', 'MIMD', 'Many Instructions → Many Data<br>(Modern Multi-Core &amp; Cloud)') +
      '</div>',
      'Classified by whether Instruction streams and Data streams are Single (S) or Multiple (M).'
    ),

    'u1-distributed': card(
      'Distributed System (Independent Networked Nodes)',
      '<div class="vd-row">' +
        node('lavender', 'Mumbai ATM', 'Own CPU + RAM + Clock') +
        node('blue', 'Network (Gbps)', 'Message Passing<br>No Global Clock!') +
        node('mint', 'Delhi ATM &amp; Bank Node', 'Own CPU + RAM + Clock') +
      '</div>' +
      layer('yellow', '4 Primary Requirements', 'Security &amp; Reliability • Data Consistency • Concurrent Transactions • Fault Tolerance'),
      'Weakly coupled computers collaborate over a network as one unified system.'
    ),

    'u1-paradigms': card(
      'Evolution Across 7 Computing Environments',
      '<div class="vd-row">' +
        node('alt', '1. Personal', '1 Offline PC') +
        node('peach', '2. Time-Sharing', 'Rapid ms Slices') +
        node('blue', '3. Client-Server', 'Phone ⇄ Uber Server') +
        node('lavender', '4. Distributed', 'ATM Network') +
        node('mint', '5. Cluster', '1000 Local PCs (Render Farm)') +
        node('pink', '6. Grid', 'Global Volunteers (Folding@home)') +
        node('yellow', '7. Cloud', 'On-Demand SaaS/PaaS/IaaS') +
      '</div>',
      'From standalone offline laptops to global elastic cloud utilities.'
    ),

    // ================= UNIT 2 =================
    'u2-cloud-basics': card(
      'Roots & Pay-As-You-Go Cloud Infrastructure',
      '<div class="vd-row">' +
        node('lavender', 'Hardware', 'Virtualization + Multi-Core') +
        node('blue', 'Internet Tech', 'SOA, SOAP/REST, Web 2.0') +
        node('mint', 'Distributed', 'Clusters &amp; Grids') +
        node('peach', 'Automation', 'Data Center Management') +
      '</div>' +
      arrow('↓') +
      layer('yellow', 'Virtual Infrastructure (VI) Manager ➔ Pay-As-You-Go Cloud', 'Scaled Instagram from 25,000 Day-1 users → 1M → 10M users seamlessly!'),
      'Four technological roots converged to create on-demand metered cloud computing.'
    ),

    'u2-deployment-models': card(
      'Four Cloud Deployment Models + Real Case Studies',
      '<div class="vd-row">' +
        node('blue', 'Public Cloud', 'Multi-tenant, Open to all<br><strong>Case: Netflix on AWS</strong>') +
        node('lavender', 'Private Cloud', 'Single-tenant, 1 Org<br><strong>Case: Dropbox Magic Pocket</strong>') +
        node('mint', 'Hybrid Cloud', 'Private + Public Mix<br><strong>Case: BMW (Privacy + AI)</strong>') +
        node('peach', 'Community Cloud', 'Shared by Similar Orgs<br><strong>Case: NASA Nebula</strong>') +
      '</div>',
      'Choice depends on security, regulatory compliance, control, and budget.'
    ),

    'u2-service-models': card(
      'Service Models: You Manage vs Provider Manages',
      '<div class="vd-row">' +
        node('alt', 'Traditional IT', 'Own Car<br>You manage ALL 9 layers') +
        node('blue', 'IaaS (EC2)', 'Leased Car<br>You manage OS, Runtime, App, Data') +
        node('mint', 'PaaS (Beanstalk)', 'Taxi / Uber<br>You manage ONLY Code &amp; Data') +
        node('lavender', 'SaaS (Gmail/Docs)', 'Public Bus<br>Provider manages EVERYTHING') +
      '</div>',
      'Higher abstraction means less infrastructure maintenance for your team.'
    ),

    'u2-characteristics-nist-cube': card(
      'NIST (5-3-4) + Jericho Cloud Cube (4 Security Axes)',
      '<div class="vd-row">' +
        node('blue', 'NIST 5 Characteristics', 'On-Demand Self-Service • Broad Network • Resource Pooling • Rapid Elasticity • Measured Service') +
        node('lavender', 'Cloud Cube 4 Dimensions', '1. Internal / External<br>2. Proprietary / Open<br>3. Perimeterised / De-perimeterised<br>4. Insourced / Outsourced') +
      '</div>',
      'NIST standardizes cloud definitions; Cloud Cube maps network security boundaries.'
    ),

    'u2-seven-step': card(
      'Seven-Step Cloud Migration Pipeline',
      '<div class="vd-row">' +
        node('blue', '1. Assessment', 'ROI &amp; Provider') +
        node('lavender', '2. Isolation', 'Clean/Anonymize Data') +
        node('mint', '3. Mapping', 'Pick Cloud Storage') +
        node('peach', '4. Re-architect', 'Deploy on Cloud') +
        node('pink', '5. Augment', 'Auto-Scale/Stream') +
        node('yellow', '6. Testing', 'Shadow-Test') +
        node('mint', '7. Monitor', 'Dashboards &amp; Tune') +
      '</div>',
      'Structured low-risk path proven in the Banking Credit Card Fraud ML Case Study.'
    ),

    'u2-vm-migration': card(
      'Three Types of Virtual Machine Migration',
      '<div class="vd-row">' +
        node('mint', 'Live Migration', 'Active RAM/CPU moves<br><strong>ZERO Downtime!</strong>') +
        node('peach', 'Cold Migration', 'Shut down VM first<br>Then copy disk files') +
        node('blue', 'Storage Migration', 'Move virtual disks<br>While VM keeps running') +
      '</div>',
      'Used for hardware maintenance, server consolidation, cloud onboarding, and DR.'
    ),

    'u2-middleware-qos': card(
      'Cloud Middleware ("IT Plumbing") & QoS Control',
      layer('blue', 'Frontend Clients &amp; Web/Mobile Apps', 'HTTP / JSON / REST / SOAP Requests') +
      arrow('↕  Secured via TLS  ↕') +
      layer('lavender', 'Cloud Middleware Layer', 'API Gateways • Message Brokers • iPaaS • Container Services') +
      arrow('↕') +
      layer('mint', 'Backend Servers &amp; Legacy Databases', 'QoS via Scheduling (User/System), Admission Control &amp; Dynamic RAS'),
      'Middleware eliminates custom point-to-point glue code and handles traffic spikes.'
    ),

    'u2-data-interop': card(
      'Data Migration (ETL), Streaming & Interoperability',
      '<div class="vd-row">' +
        node('peach', 'Batch ETL Migration', 'Source → Extract → Transform → Load → Validate → Cloud') +
        node('blue', 'Real-Time Streaming', 'Continuous Event Flow → Live Analytics → Minimal Downtime') +
        node('mint', 'Interoperability', 'Cloud A ⇄ Open Standards &amp; APIs ⇄ Cloud B (Zero Lock-In)') +
      '</div>',
      'Three portability pillars: Data &amp; Application, Platform (IDE), and Infrastructure (VM Images).'
    ),

    // ================= UNIT 3 =================
    'u3-cloud-stack': card(
      'Frontend ↔ Internet ↔ Backend Cloud Architecture',
      layer('blue', 'FRONTEND (Client Side)', 'Web Browser • Mobile App • Client Infrastructure GUI') +
      arrow('↕  The Internet (Bridge)  ↕') +
      layer('lavender', 'BACKEND (Cloud Provider Side)', 'Applications → Runtimes → Security &amp; Mgmt → Databases → Servers → Virtualization → Storage → Networking'),
      'Composable layers allow users to consume IaaS, PaaS, or SaaS cleanly.'
    ),

    'u3-workload-distribution': card(
      'Workload Distribution & Self-Healing Failover',
      layer('blue', 'Incoming User Traffic', 'High concurrent demand') +
      arrow('↓') +
      layer('lavender', 'Central Load Balancer + Health/Usage Monitors', 'Routes to least busy healthy server; Audit Monitor checks compliance') +
      arrow('↓') +
      '<div class="vd-row">' +
        node('mint', 'Server A (Healthy)', 'Handles 50% traffic') +
        node('danger', 'Server B (Crashed!)', 'Auto-bypassed (0% traffic)') +
        node('mint', 'Server C (Healthy)', 'Handles 50% traffic') +
      '</div>',
      'Self-Healing reroutes traffic away from failed servers with zero user downtime.'
    ),

    'u3-capacity-planning': card(
      'Six-Step Capacity Planning Continuous Loop',
      '<div class="vd-row">' +
        node('blue', '1. Study System', 'Current traits') +
        node('lavender', '2. Measure Load', 'CPU, RAM, Net') +
        node('danger', '3. Overload Test', 'Find max ceiling!') +
        node('peach', '4. Forecast', 'Past stats + growth') +
        node('mint', '5. Deploy', 'Allocate resources') +
        node('yellow', '6. Repeat Loop ↺', 'Ongoing cycle') +
      '</div>',
      'Step 3 stress-testing ensures you know exact limits before predicting future growth.'
    ),

    'u3-cloud-bursting': card(
      'Hybrid Cloud Bursting Architecture',
      '<div class="vd-row">' +
        node('mint', 'Normal Load: On-Premise', 'Runs locally on private servers') +
        node('peach', 'Automated Scaling Listener', 'Detects traffic spike > threshold') +
        node('blue', 'Burst Out ➔ Public Cloud', 'Standby Cloud VMs + Resource Replication sync DB') +
      '</div>',
      'When traffic subsides, cloud VMs are released and workload Bursts In back on-premise.'
    ),

    'u3-disk-provisioning': card(
      'Fixed-Disk Allocation vs Elastic Thin Provisioning',
      '<div class="vd-row">' +
        node('danger', 'Fixed-Disk (Thick)', '3 × 800 GB = 2,400 GB Reserved<br>OS uses 25 GB → <strong>Billed for 2,400 GB!</strong>') +
        node('mint', 'Elastic Disk (Thin)', 'Starts near 0 GB via Hypervisor<br>OS writes 25 GB → <strong>Pay-per-use Monitor bills 25 GB!</strong>') +
      '</div>',
      'Thin provisioning prevents paying for 2,375 GB of empty unused disk space.'
    ),

    'u3-soa-sla': card(
      'SOA Reusable Services & 6-Stage SLA Lifecycle',
      '<div class="vd-row">' +
        node('blue', 'SOA (LEGO Blocks)', '[Login] + [Payment] + [Credit Check]<br>Loosely coupled via SOAP / JSON / HTTP') +
        node('lavender', 'SLA 6-Stage Lifecycle', '1. Discover → 2. Define → 3. Establish → 4. Monitor → 5. Terminate → 6. Enforce Penalties') +
        node('mint', 'SLA Monitoring UIs', 'External Admin: Usage &amp; Admin Portal<br>Internal Admin: Native SLA UI') +
      '</div>',
      'SOA speeds app assembly; SLAs act like uptime/latency insurance contracts.'
    ),

    'u3-cloudonomics': card(
      'Highlight Laws of Cloudonomics (Joe Weinman)',
      '<div class="vd-row">' +
        node('yellow', 'Law 1 &amp; 2', 'Spiky demand saves money (₹0 idle)<br>On-demand beats guessing') +
        node('blue', 'Law 3 &amp; 4', 'IRCTC (10AM) + Netflix (Night)<br>Shared peak < Sum of peaks!') +
        node('mint', 'Law 7: Space-Time', '1 Server × 100 hrs ≈ 100 Servers × 1 hr<br>(Same cost, 100× faster!)') +
        node('lavender', 'Law 8 &amp; 10', 'Half latency = 4× locations<br>Providers pick cool/cheap sites') +
      '</div>',
      'Ten economic principles proving why shared hyperscale cloud beats isolated rooms.'
    ),

    'u3-cost-strategy': card(
      '7-Tool Cloud Cost Management & Pricing Models',
      '<div class="vd-row">' +
        node('peach', 'Up-Front vs On-Going', 'On-Prem: High CapEx<br>Cloud: Low Up-Front OpEx (Watch 24×7!)') +
        node('blue', '3 Pricing Models', 'Tiered (EC2) • Per-Unit (GoGrid) • Subscription (SaaS)') +
        node('mint', '7 Control Tools', 'Visibility • Analytics • RBAC • Templates • Alerts • Auto-Shutdown • Budgets/Showback') +
      '</div>',
      'Compare 3–5 year TCO and use Cost Calculators + Budget Alerts to avoid bill shock.'
    ),

    // ================= UNIT 4 =================
    'u4-global-infra': card(
      'AWS Global Infrastructure Hierarchy',
      layer('peach', 'AWS Region (e.g., ap-south-1 Mumbai, eu-west-1 Ireland)', 'Isolated geographic area — cross-Region replication is manual') +
      arrow('↓') +
      '<div class="vd-row">' +
        node('blue', 'Availability Zone A', 'Independent power &amp; fiber (<100 km)') +
        node('blue', 'Availability Zone B', 'Synchronous replication') +
        node('blue', 'Availability Zone C', '50k–80k servers / Data Center') +
      '</div>' +
      arrow('+') +
      layer('lavender', 'Points of Presence (Edge Locations &amp; Regional Edge Caches)', 'Used by Amazon CloudFront (CDN) &amp; Route 53 (DNS) for ultra-low latency'),
      'Pick Regions by Legal Rules, Latency, Service Availability, and Pricing.'
    ),

    'u4-service-categories': card(
      '7 Core AWS Service Categories',
      '<div class="vd-row">' +
        node('pink', 'Compute', 'EC2, Lambda, ECS, Beanstalk') +
        node('yellow', 'Storage', 'S3, EBS, EFS, Glacier') +
        node('blue', 'Database', 'RDS, Aurora, DynamoDB, Redshift') +
        node('mint', 'Networking', 'VPC, ELB, CloudFront, Route 53') +
        node('lavender', 'Security', 'IAM, Orgs, KMS, Cognito, Shield') +
        node('peach', 'Mgmt &amp; Cost', 'Console, CLI, CloudWatch, CloudTrail, Budgets') +
      '</div>',
      'All 23 AWS categories build atop Regions, Availability Zones, and Edge Locations.'
    ),

    'u4-console': card(
      '3 Ways to Manage AWS Resources',
      '<div class="vd-row">' +
        node('blue', '1. AWS Management Console', 'Browser-based point-and-click GUI<br>(Check Region selector!)') +
        node('lavender', '2. AWS CLI', 'Terminal commands using Access Keys') +
        node('mint', '3. AWS SDKs', 'Python / Java / Node.js API calls') +
      '</div>',
      'IAM is Global; EC2, EBS, and RDS are Regional — always verify your top-right Region!'
    ),

    'u4-shared-resp': card(
      'AWS Shared Responsibility Model',
      '<div class="vd-row">' +
        node('blue', 'Customer: Security IN the Cloud', 'Your Data • Encryption • IAM Passwords/MFA<br>Guest OS Patches &amp; Security Groups (on EC2)') +
        node('peach', 'AWS: Security OF the Cloud', 'Physical Data Centers • Hardware • Network<br>Hypervisor Isolation (+ OS/DB patches in RDS/Lambda)') +
      '</div>',
      'Think of a rented flat: AWS guards the building; you lock your flat’s front door!'
    ),

    'u4-iam': card(
      'IAM Architecture & Policy Evaluation Order',
      '<div class="vd-row">' +
        node('lavender', 'Identities', 'IAM Users → IAM Groups (No Nesting)<br>IAM Roles (Temporary credentials for EC2)') +
        node('danger', '1. Explicit DENY?', 'YES ➔ Always DENY!') +
        node('mint', '2. Explicit ALLOW?', 'YES ➔ ALLOW  |  NO ➔ Implicit DENY') +
      '</div>',
      'IAM is free and global; attach JSON Policies to Groups or Roles using Least Privilege.'
    ),

    'u4-account-security': card(
      '4-Step New Account Lock & Multi-Account Security',
      '<div class="vd-row">' +
        node('danger', '1. Lock Root User', 'Delete Root keys; create Admin IAM') +
        node('blue', '2. Enable MFA', 'Google Auth / YubiKey') +
        node('mint', '3. CloudTrail', '90-day free API audit + S3 Trail') +
        node('yellow', '4. Billing Reports', 'Daily Cost &amp; Usage to S3') +
      '</div>' +
      layer('lavender', 'Enterprise Security Services', 'Organizations &amp; SCPs (Max Permission Cap) • KMS (HSM Keys) • Cognito (App Login) • Shield (Free Standard DDoS)'),
      'Never use Root User for daily tasks; always protect accounts with MFA & CloudTrail.'
    ),

    // ================= UNIT 5 =================
    'u5-compute-overview': card(
      'Choosing the Optimal AWS Compute Service',
      '<div class="vd-row">' +
        node('pink', 'Amazon EC2', 'Full OS VM (IaaS)') +
        node('blue', 'Elastic Beanstalk', 'Web App PaaS (Free Layer)') +
        node('mint', 'ECS / EKS / Fargate', 'Docker Containers') +
        node('lavender', 'AWS Lambda', 'Serverless <=15m Events') +
        node('yellow', 'Lightsail &amp; Batch', 'Fixed VPS &amp; Long Jobs') +
      '</div>',
      'Match the compute service to your OS control, duration, and scaling needs.'
    ),

    'u5-ec2': card(
      'EC2 Launch Wizard (9 Choices) & Instance Lifecycle',
      '<div class="vd-row">' +
        node('blue', '1–3: Blueprint &amp; Network', 'AMI Template + Instance Type (t3.large) + VPC/Subnet') +
        node('lavender', '4–7: Config &amp; Disk', 'IAM Role + User Data + EBS (Persistent) vs Instance Store + Tags') +
        node('peach', '8–9: Access &amp; Security', 'Security Group (Ports 22/80/3389) + Key Pair (.pem)') +
      '</div>' +
      arrow('↓') +
      layer('mint', 'EC2 Lifecycle: pending ➔ running ➔ stopping/stopped (EBS only!) / rebooting ➔ terminated', 'CloudWatch Basic Monitoring = 5-min free (15 months history)'),
      'Only EBS-backed EC2 instances can be Stopped and Started without losing data.'
    ),

    'u5-ec2-pricing': card(
      'EC2 Pricing Models & 4 Cost Optimization Pillars',
      '<div class="vd-row">' +
        node('blue', 'On-Demand', 'Short / Spiky, No Contract') +
        node('mint', 'Reserved / Savings', '1–3 Yr Steady State') +
        node('yellow', 'Spot Instances', 'Up to 90% Off (2-Min Notice)') +
        node('lavender', 'Dedicated Host', 'Physical Server (BYOL)') +
      '</div>' +
      layer('peach', '4 Cost Pillars', '1. Right Size  •  2. Increase Elasticity (Auto Scaling)  •  3. Optimal Pricing Model  •  4. Optimize Storage'),
      'Best practice: "Right size first, then reserve!"'
    ),

    'u5-managed-compute': card(
      'Serverless (Lambda) & PaaS (Elastic Beanstalk)',
      '<div class="vd-row">' +
        node('peach', 'Event Trigger', 'S3 Upload / API Gateway / CloudWatch Schedule') +
        node('lavender', 'AWS Lambda Function', 'Runs code only on trigger (Max 15 min, 10,240 MB, ₹0 idle)') +
        node('mint', 'Elastic Beanstalk (PaaS)', 'Upload Code ➔ Auto EC2 + ELB + Scaling (Free Service!)') +
      '</div>',
      'Use Lambda for <=15m event tasks and AWS Batch for multi-hour background jobs.'
    ),

    'u5-containers': card(
      'Containers vs VMs & AWS Container Pipeline',
      '<div class="vd-row">' +
        node('peach', 'VMs vs Containers', '3 VMs = 3 Heavy Guest OSes<br>3 Containers = 1 Shared OS Kernel (Fast!)') +
        node('blue', '1. Amazon ECR', 'Store Docker Images') +
        node('lavender', '2. Amazon ECS / EKS', 'Orchestrate Containers / Kubernetes') +
        node('mint', '3. AWS Fargate', 'Run Serverlessly (No EC2 Mgmt)') +
      '</div>',
      'Build with Docker → Store in ECR → Orchestrate with ECS/EKS → Run on Fargate or EC2.'
    ),

    // ================= UNIT 6 =================
    'u6-ebs': card(
      'Amazon EBS Architecture & 4 Volume Types',
      layer('pink', '1 EC2 Instance (Availability Zone A)', 'Boots only from SSD volumes!') +
      arrow('↕  Attached in SAME AZ  ↕') +
      '<div class="vd-row">' +
        node('mint', 'SSDs (Can Boot)', 'General Purpose (16k IOPS)<br>Provisioned IOPS (64k IOPS)') +
        node('peach', 'HDDs (Cannot Boot)', 'Throughput-Opt (500 IOPS)<br>Cold HDD (250 IOPS)') +
      '</div>' +
      arrow('↓  Incremental Backups  ↓') +
      layer('blue', 'Amazon S3 Snapshots + Free Encryption', 'Baseline snapshot + changed blocks only; copy across Regions for DR'),
      'Block storage updates single changed blocks rapidly and persists across EC2 stop/start.'
    ),

    'u6-s3': card(
      'Amazon S3 Object Storage & Automated Lifecycle',
      layer('blue', 'Globally Unique Bucket (11 9s Durability across ≥3 Facilities, Max 5 TB/Object)', 'Upload Data IN is FREE  |  SSE-S3 / SSE-C / SSE-KMS Encryption') +
      arrow('↓  Automated S3 Lifecycle Aging Policy  ↓') +
      '<div class="vd-row">' +
        node('mint', 'Day 0: S3 Standard', 'Frequent access (4 9s avail)') +
        node('blue', '30d: Standard-IA', 'Infrequent (or Intelligent-Tiering)') +
        node('lavender', '60d: S3 Glacier', 'Archive (min–hours)') +
        node('danger', '365d: Expire', 'Auto-Deleted!') +
      '</div>',
      'Supports Static Website Hosting, Cross-Region Replication, and Path/Virtual URLs.'
    ),

    'u6-efs': card(
      'Amazon EFS Multi-AZ Shared File System',
      '<div class="vd-row">' +
        node('blue', 'EC2 Instances (AZ-A)', 'Linux AMI via NFSv4') +
        node('blue', 'EC2 Instances (AZ-B)', 'Linux AMI via NFSv4') +
        node('blue', 'EC2 Instances (AZ-C)', 'Linux AMI via NFSv4') +
      '</div>' +
      arrow('↕  Mount Targets (1 per Availability Zone)  ↕') +
      layer('mint', 'Amazon EFS File System', 'Auto-scales GBs to Petabytes • Thousands of concurrent mounts • Pay only for used GB'),
      'Unlike 1-EC2 EBS, EFS lets thousands of Linux instances across AZs share the same folders.'
    ),

    'u6-glacier': card(
      'Amazon S3 Glacier Archival & Retrieval Tiers',
      layer('lavender', 'Glacier Vault (Protected by Vault Access Policy & Immutable Vault Lock)', 'Stores Archives up to 40 TB  •  11 9s Durability  •  Default AES-256 Encryption') +
      arrow('↓  Choose Retrieval Speed vs Cost  ↓') +
      '<div class="vd-row">' +
        node('pink', 'Expedited', '1–5 Minutes (Highest Cost)') +
        node('blue', 'Standard', '3–5 Hours (Balanced)') +
        node('mint', 'Bulk', '5–12 Hours (Lowest Cost)') +
      '</div>',
      'Ideal magnetic-tape replacement for 7–10 year healthcare, finance, and media archives.'
    ),

    'u6-rds': card(
      'Amazon RDS Multi-AZ Failover & Read Replicas',
      '<div class="vd-row">' +
        node('blue', 'App on EC2', 'Talks via RDS DNS') +
        node('mint', 'Primary RDS Instance', '6 Engines: MySQL, Postgres, MariaDB, Oracle, SQL Server, DB2') +
        node('lavender', 'Standby (Another AZ)', 'Synchronous Sync ➔ Auto-Failover HA!') +
        node('yellow', 'Read Replica', 'Asynchronous ➔ Offloads Read Queries') +
      '</div>',
      'Placed in Private Subnets; active DBs include free backup storage up to 100% of DB size.'
    ),

    'u6-dynamodb': card(
      'Amazon DynamoDB NoSQL Model & Query vs Scan',
      '<div class="vd-row">' +
        node('lavender', 'Table → Items → Attributes', 'Dynamic schema: Items in same table can hold different attributes!') +
        node('blue', 'Primary Key Types', 'Simple: Partition Key<br>Composite: Partition + Sort Key') +
        node('mint', 'Query vs Scan', '<strong>Query:</strong> Uses Key Index (Fast &lt;10ms)<br><strong>Scan:</strong> Reads Entire Table (Slow!)') +
      '</div>',
      'SSD-backed serverless NoSQL supporting Global Tables, auto-scaling, and TTL expiry.'
    ),

    'u6-redshift-aurora': card(
      'Amazon Redshift (OLAP Warehouse) vs Amazon Aurora (Fast SQL)',
      '<div class="vd-row">' +
        node('peach', 'Amazon Redshift (Analytics)', 'SQL/BI Tools → Leader Node → Parallel Compute Nodes (Columnar)<br>+ Redshift Spectrum queries S3 directly!') +
        node('mint', 'Amazon Aurora (Cloud SQL)', '5× MySQL / 3× PostgreSQL Speed<br>Up to 15 Read Replicas • &lt;60s Crash Recovery!') +
      '</div>',
      'Use Aurora for fast live SQL transactions; use Redshift for petabyte historical BI analytics.'
    ),
  };

  return {
    render: function (topicId) {
      return VISUALS[topicId] || '';
    },
  };
})();
