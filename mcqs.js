window.CSE423_DATA = window.CSE423_DATA || {};
window.CSE423_DATA.ALL_MCQS = {
  "1": [
    {
      "id": "u1-q1",
      "unitId": 1,
      "topic": "Virtualization Fundamentals",
      "difficulty": "Easy",
      "question": "What does virtualization refer to?",
      "options": [
        "Increasing computer CPU clock speed physically",
        "Creating a software-based virtual version of computing resources",
        "Installing physical motherboard hardware",
        "Compressing network packets for faster transfer"
      ],
      "correctIndex": 1,
      "englishExplanation": "Virtualization creates software-based virtual versions of hardware, OS, storage, or networks through an abstraction layer.",
      "hinglishExplanation": "Virtualization ka matlab hai software ke zariye hardware, OS, storage ya network ka ek virtual version banana."
    },
    {
      "id": "u1-q2",
      "unitId": 1,
      "topic": "Benefits of Virtualization",
      "difficulty": "Easy",
      "question": "Which of the following is a key benefit of virtualization?",
      "options": [
        "Increased physical infrastructure cost",
        "Hardware underutilization",
        "Running multiple operating systems on one computer",
        "Complicating disaster recovery"
      ],
      "correctIndex": 2,
      "englishExplanation": "Virtualization lets a single physical host run multiple independent Guest OSes simultaneously while improving hardware utilization.",
      "hinglishExplanation": "Virtualization se aap ek hi computer par ek saath Windows, Linux jaise kai OS chala sakte ho."
    },
    {
      "id": "u1-q3",
      "unitId": 1,
      "topic": "Virtualization Terms",
      "difficulty": "Easy",
      "question": "What is a Physical Machine also commonly known as?",
      "options": [
        "Virtual Machine",
        "Guest Machine",
        "Host Machine",
        "Hypervisor"
      ],
      "correctIndex": 2,
      "englishExplanation": "The physical computer containing real CPU, RAM, and SSD hardware is called the Host Machine.",
      "hinglishExplanation": "Asli physical computer ko Host Machine kehte hain."
    },
    {
      "id": "u1-q4",
      "unitId": 1,
      "topic": "Virtual Machine",
      "difficulty": "Easy",
      "question": "What is a Virtual Machine (VM)?",
      "options": [
        "A software-based computer that behaves like a physical computer",
        "A type of physical SSD hard drive",
        "A fiber-optic networking cable",
        "A dedicated air-conditioned server room"
      ],
      "correctIndex": 0,
      "englishExplanation": "A VM is a software-based computer with its own virtual CPU, RAM, disk, and NIC that runs an OS independently.",
      "hinglishExplanation": "VM ek software se bana computer hota hai jo bilkul asli computer ki tarah kaam karta hai."
    },
    {
      "id": "u1-q5",
      "unitId": 1,
      "topic": "Virtual Resources",
      "difficulty": "Easy",
      "question": "Which of the following is considered a virtual resource of a VM?",
      "options": [
        "Physical RAM stick",
        "Virtual CPU (vCPU)",
        "Physical Motherboard",
        "Physical Cooling Fan"
      ],
      "correctIndex": 1,
      "englishExplanation": "Each VM receives virtual resources such as vCPU, Virtual RAM, Virtual Hard Disk, and vNIC.",
      "hinglishExplanation": "Har VM ko vCPU, Virtual RAM aur Virtual Hard Disk jaise virtual resources milte hain."
    },
    {
      "id": "u1-q6",
      "unitId": 1,
      "topic": "Guest OS",
      "difficulty": "Easy",
      "question": "What is the operating system installed and running inside a virtual machine called?",
      "options": [
        "Host OS",
        "Hypervisor OS",
        "Guest OS",
        "Bare-metal OS"
      ],
      "correctIndex": 2,
      "englishExplanation": "The OS installed inside a VM (like Ubuntu or Windows 11) is the Guest Operating System.",
      "hinglishExplanation": "VM ke andar chalne wale operating system ko Guest OS kehte hain."
    },
    {
      "id": "u1-q7",
      "unitId": 1,
      "topic": "Guest OS",
      "difficulty": "Easy",
      "question": "Which of the following is an example of a Guest Operating System?",
      "options": [
        "Intel Core i5",
        "Ubuntu Linux",
        "16 GB RAM",
        "512 GB SSD"
      ],
      "correctIndex": 1,
      "englishExplanation": "Ubuntu Linux, Windows 11, Kali Linux, and Windows Server are operating systems that can run as Guest OSes.",
      "hinglishExplanation": "Ubuntu Linux ek operating system hai jo VM ke andar Guest OS ban sakta hai; baaki hardware parts hain."
    },
    {
      "id": "u1-q8",
      "unitId": 1,
      "topic": "Hypervisor",
      "difficulty": "Easy",
      "question": "What is the primary function of a Hypervisor?",
      "options": [
        "To cool the physical server",
        "To create, run, and manage virtual machines",
        "To physically connect Ethernet cables",
        "To supply electricity to the motherboard"
      ],
      "correctIndex": 1,
      "englishExplanation": "A Hypervisor creates, runs, allocates hardware to, and isolates multiple Virtual Machines.",
      "hinglishExplanation": "Hypervisor VMs ko banata, chalata aur unke beech hardware resources baant-ta hai."
    },
    {
      "id": "u1-q9",
      "unitId": 1,
      "topic": "Hypervisor",
      "difficulty": "Easy",
      "question": "Which of the following is NOT a function of a Hypervisor?",
      "options": [
        "Allocating CPU and memory resources",
        "Isolating VMs from each other",
        "Managing VM execution",
        "Manufacturing hardware components"
      ],
      "correctIndex": 3,
      "englishExplanation": "Hypervisors are software—they allocate resources, isolate VMs, and manage execution, not manufacture hardware.",
      "hinglishExplanation": "Hypervisor ek software hai, wo physical hardware manufacture nahi karta."
    },
    {
      "id": "u1-q10",
      "unitId": 1,
      "topic": "Hypervisor Examples",
      "difficulty": "Easy",
      "question": "Which of the following is an example of a Type 1 Hypervisor?",
      "options": [
        "Windows 11",
        "VMware ESXi",
        "Google Chrome",
        "Microsoft Word"
      ],
      "correctIndex": 1,
      "englishExplanation": "VMware ESXi (along with Hyper-V, KVM, and Xen) is a Type 1 Bare-Metal Hypervisor.",
      "hinglishExplanation": "VMware ESXi ek Type 1 Bare-Metal Hypervisor hai."
    },
    {
      "id": "u1-q11",
      "unitId": 1,
      "topic": "VMM",
      "difficulty": "Easy",
      "question": "What does VMM stand for in virtualization?",
      "options": [
        "Virtual Memory Manager",
        "Virtual Machine Monitor",
        "Visual Monitor Machine",
        "Virtual Network Monitor"
      ],
      "correctIndex": 1,
      "englishExplanation": "VMM stands for Virtual Machine Monitor, which monitors, allocates resources to, and isolates VMs.",
      "hinglishExplanation": "VMM ka full form Virtual Machine Monitor hota hai."
    },
    {
      "id": "u1-q12",
      "unitId": 1,
      "topic": "Hosted Virtualization",
      "difficulty": "Easy",
      "question": "What is Hosted Virtualization?",
      "options": [
        "A hypervisor installed directly on bare-metal hardware",
        "A hypervisor installed on top of an existing host operating system",
        "A VM running without any hypervisor",
        "A physical server without an OS"
      ],
      "correctIndex": 1,
      "englishExplanation": "Hosted Virtualization (Type 2) installs the hypervisor as software on top of a Host OS like Windows or macOS.",
      "hinglishExplanation": "Hosted Virtualization mein hypervisor pehle se installed Host OS ke upar chalta hai."
    },
    {
      "id": "u1-q13",
      "unitId": 1,
      "topic": "Type 2 Hypervisors",
      "difficulty": "Easy",
      "question": "Which of the following is an example of Hosted (Type 2) Virtualization software?",
      "options": [
        "Oracle VirtualBox",
        "VMware ESXi",
        "KVM",
        "Xen"
      ],
      "correctIndex": 0,
      "englishExplanation": "Oracle VirtualBox and VMware Workstation are Type 2 Hosted hypervisors.",
      "hinglishExplanation": "Oracle VirtualBox Type 2 Hosted hypervisor hai; ESXi, KVM aur Xen Type 1 hain."
    },
    {
      "id": "u1-q14",
      "unitId": 1,
      "topic": "Type 1 Hypervisors",
      "difficulty": "Easy",
      "question": "Where do Type 1 (Bare-Metal) hypervisors run?",
      "options": [
        "On top of a Host OS",
        "Inside a Guest OS",
        "Directly on the physical hardware",
        "Inside a web browser"
      ],
      "correctIndex": 2,
      "englishExplanation": "Type 1 hypervisors run directly on bare-metal physical hardware without needing a Host OS.",
      "hinglishExplanation": "Type 1 hypervisor seedha physical hardware par run hota hai."
    },
    {
      "id": "u1-q15",
      "unitId": 1,
      "topic": "x86 Privilege Rings",
      "difficulty": "Easy",
      "question": "In x86 hardware architecture, how many levels of privilege rings exist?",
      "options": [
        "Two",
        "Three",
        "Four",
        "Five"
      ],
      "correctIndex": 2,
      "englishExplanation": "x86 processors have four privilege rings: Ring 0, Ring 1, Ring 2, and Ring 3.",
      "hinglishExplanation": "x86 processor mein 4 privilege rings hoti hain: Ring 0, 1, 2 aur 3."
    },
    {
      "id": "u1-q16",
      "unitId": 1,
      "topic": "x86 Privilege Rings",
      "difficulty": "Easy",
      "question": "Which x86 privilege ring is reserved for the Operating System kernel with direct hardware access?",
      "options": [
        "Ring 0",
        "Ring 1",
        "Ring 2",
        "Ring 3"
      ],
      "correctIndex": 0,
      "englishExplanation": "Ring 0 holds the highest privilege for the OS kernel; Ring 3 is for user applications.",
      "hinglishExplanation": "Ring 0 sabse high privilege ring hai jahan OS kernel rehta hai."
    },
    {
      "id": "u1-q17",
      "unitId": 1,
      "topic": "x86 Privilege Rings",
      "difficulty": "Easy",
      "question": "Where do everyday user applications (browsers, games, Word) execute in x86 architecture?",
      "options": [
        "Ring 0",
        "Ring 1",
        "Ring 2",
        "Ring 3"
      ],
      "correctIndex": 3,
      "englishExplanation": "User applications execute in Ring 3 (lowest privilege) and ask Ring 0 for hardware access.",
      "hinglishExplanation": "Normal user apps Ring 3 mein chalti hain."
    },
    {
      "id": "u1-q18",
      "unitId": 1,
      "topic": "x86 Virtualization",
      "difficulty": "Medium",
      "question": "In a standard x86 architecture without hardware extensions, why does placing an unmodified Guest OS in Ring 1 cause failures?",
      "options": [
        "Ring 1 prevents user apps from making any system calls",
        "Ring 1 disables memory paging permanently",
        "The Guest OS attempts privileged Ring 0 commands that fail in a lower ring",
        "The CPU halts whenever two OSes share a core"
      ],
      "correctIndex": 2,
      "englishExplanation": "An unmodified Guest OS expects Ring 0 privilege; running Ring 0 hardware instructions from Ring 1 fails/crashes.",
      "hinglishExplanation": "Guest OS ko lagta hai wo Ring 0 mein hai, isliye wo Ring 0 commands chalata hai jo Ring 1 mein fail ho jaati hain."
    },
    {
      "id": "u1-q19",
      "unitId": 1,
      "topic": "Full vs Paravirtualization",
      "difficulty": "Difficult",
      "question": "Which statement accurately distinguishes Full Virtualization from Paravirtualization?",
      "options": [
        "Full uses dynamic binary translation; Paravirtualization modifies Guest OS with hypercalls",
        "Full modifies Guest OS via hypercalls; Paravirtualization translates binaries dynamically",
        "Full requires Intel VT-x exclusively; Paravirtualization uses shadow page tables only",
        "Full runs Guest OS in Ring 0; Paravirtualization runs Guest OS in Ring 3"
      ],
      "correctIndex": 0,
      "englishExplanation": "Full Virtualization keeps Guest OS unmodified using runtime Binary Translation; Paravirtualization alters the Guest OS kernel to issue Hypercalls.",
      "hinglishExplanation": "Full Virtualization mein Binary Translation hota hai (OS bina badle), aur Paravirtualization mein OS modify karke Hypercalls bheje jaate hain."
    },
    {
      "id": "u1-q20",
      "unitId": 1,
      "topic": "Paravirtualization",
      "difficulty": "Medium",
      "question": "Why is Paravirtualization often impractical for proprietary operating systems such as Microsoft Windows?",
      "options": [
        "Proprietary OSes cannot run on multi-core x86 CPUs",
        "Proprietary OSes require bare-metal storage arrays",
        "Proprietary OSes reject hypervisor memory mapping",
        "Proprietary OSes do not permit kernel source code modification"
      ],
      "correctIndex": 3,
      "englishExplanation": "Closed-source proprietary OSes like Windows do not let you modify their kernel code to add Hypercalls.",
      "hinglishExplanation": "Windows jaise closed-source OS ka kernel code aap modify nahi kar sakte, isliye Paravirtualization mushkil hai."
    },
    {
      "id": "u1-q21",
      "unitId": 1,
      "topic": "Full Virtualization Overhead",
      "difficulty": "Medium",
      "question": "During Full Virtualization using binary translation, what increases host RAM usage?",
      "options": [
        "Maintaining a code cache that stores translated runtime OS instructions",
        "Duplicating user binaries across all four rings",
        "Allocating dedicated physical NICs to idle virtual disks",
        "Storing hypercall tables in the host OS kernel"
      ],
      "correctIndex": 0,
      "englishExplanation": "Caching translated instruction blocks in memory increases RAM consumption.",
      "hinglishExplanation": "Translated instructions ko baar-baar translate na karna pade isliye ek Code Cache RAM mein rakha jaata hai."
    },
    {
      "id": "u1-q22",
      "unitId": 1,
      "topic": "Hardware-Assisted Virtualization",
      "difficulty": "Difficult",
      "question": "How does Hardware-Assisted Virtualization (Intel VT-x / AMD-V) resolve the x86 ring conflict without binary translation?",
      "options": [
        "By moving user apps to Ring 2",
        "By adding a root privilege level (Ring 0P / Ring -1) below Ring 0 so Guest OS stays in Ring 0D",
        "By embedding a split-driver backend in CPU cache",
        "By disabling Ring 3 isolation"
      ],
      "correctIndex": 1,
      "englishExplanation": "Intel VT-x / AMD-V introduces a root mode (Ring 0P / Ring -1) for the VMM, keeping the unmodified Guest OS in non-root Ring 0 (Ring 0D).",
      "hinglishExplanation": "Intel VT-x aur AMD-V CPU mein ek naya Ring -1 (Ring 0P) add karte hain Hypervisor ke liye, taaki Guest OS bina badle Ring 0 (Ring 0D) mein rahe."
    },
    {
      "id": "u1-q23",
      "unitId": 1,
      "topic": "HVM Execution",
      "difficulty": "Medium",
      "question": "In Hardware-Assisted Virtualization (HVM), what happens when the Guest OS executes a privileged instruction requiring hypervisor intervention?",
      "options": [
        "A VM Exit / trap automatically transfers control to the VMM",
        "The VM is permanently deleted",
        "The instruction is silently ignored",
        "The physical server shuts down"
      ],
      "correctIndex": 0,
      "englishExplanation": "Privileged operations in non-root Ring 0D trigger a hardware VM Exit/trap directly to the VMM.",
      "hinglishExplanation": "Guest OS jab koi privileged command chalata hai toh CPU automatically VM Exit/trap ke zariye control VMM ko de deta hai."
    },
    {
      "id": "u1-q24",
      "unitId": 1,
      "topic": "Virtualization Performance",
      "difficulty": "Easy",
      "question": "Which x86 virtualization technique offers the BEST performance with zero Guest OS modification?",
      "options": [
        "Full Virtualization",
        "Paravirtualization",
        "Hardware-Assisted Virtualization (HVM)",
        "Hosted Emulation"
      ],
      "correctIndex": 2,
      "englishExplanation": "HVM (Intel VT-x / AMD-V) requires no Guest OS modification and delivers the best performance.",
      "hinglishExplanation": "HVM (Intel VT-x / AMD-V) bina OS badle sabse best performance deta hai."
    },
    {
      "id": "u1-q25",
      "unitId": 1,
      "topic": "Memory Virtualization",
      "difficulty": "Difficult",
      "question": "In Memory Virtualization, how does the VMM let a Guest OS see contiguous physical memory while sharing host RAM?",
      "options": [
        "Assigning exclusive non-overlapping RAM sticks to each VM",
        "Converting RAM addresses to thin-provisioned disk blocks",
        "Routing reads through a Domain 0 frontend driver",
        "Mapping guest physical memory to machine memory using shadow page tables (and TLB)"
      ],
      "correctIndex": 3,
      "englishExplanation": "The VMM virtualizes the MMU via shadow page tables (accelerated by the TLB) to map guest physical memory to actual machine memory.",
      "hinglishExplanation": "VMM Shadow Page Tables aur TLB use karke Guest Physical Memory ko asli Machine Memory se map karta hai."
    },
    {
      "id": "u1-q26",
      "unitId": 1,
      "topic": "Memory Virtualization",
      "difficulty": "Easy",
      "question": "In the Memory Virtualization lecture notes, what does TLB stand for?",
      "options": [
        "Total Local Bytes",
        "Table Lookahead Buffer (Translation Lookaside Buffer)",
        "Thread Level Block",
        "Temporal Logical Bus"
      ],
      "correctIndex": 1,
      "englishExplanation": "TLB (Translation Lookaside / Table Lookahead Buffer) caches address translations to speed up virtual memory mapping.",
      "hinglishExplanation": "TLB memory address mapping ko tez karne wala buffer hai (notes mein Table Lookahead Buffer / Translation Lookaside Buffer likha hai)."
    },
    {
      "id": "u1-q27",
      "unitId": 1,
      "topic": "I/O Virtualization",
      "difficulty": "Difficult",
      "question": "How does the I/O virtualization architecture of Xen differ from VMware ESXi?",
      "options": [
        "Xen embeds drivers in the hypervisor; ESXi routes I/O through Domain 0",
        "Xen uses an indirect split-driver model via Domain 0; ESXi embeds optimized drivers directly in the hypervisor",
        "Xen uses SR-IOV only; ESXi requires binary translation for every packet",
        "Xen runs only on Windows; ESXi requires a Linux Host OS"
      ],
      "correctIndex": 1,
      "englishExplanation": "Xen routes Domain U frontend requests through Domain 0 backend drivers (Indirect Split Driver), whereas ESXi locates drivers directly inside the hypervisor (Direct Driver Model).",
      "hinglishExplanation": "Xen mein I/O Domain U se Domain 0 (middleman) ke through jaata hai, jabki VMware ESXi mein drivers seedha hypervisor ke andar hote hain."
    },
    {
      "id": "u1-q28",
      "unitId": 1,
      "topic": "I/O Virtualization",
      "difficulty": "Medium",
      "question": "In Xen’s Split Driver Model, where does the backend driver run?",
      "options": [
        "Domain U",
        "Ring 3",
        "Domain 0",
        "Inside the physical NIC"
      ],
      "correctIndex": 2,
      "englishExplanation": "Front-end drivers run in Domain U (user VMs) and backend drivers run in Domain 0 (management OS).",
      "hinglishExplanation": "Xen mein Frontend Domain U (user VM) mein aur Backend Domain 0 (management OS) mein chalta hai."
    },
    {
      "id": "u1-q29",
      "unitId": 1,
      "topic": "Network Virtualization",
      "difficulty": "Difficult",
      "question": "In Network Virtualization, how does Direct Assignment with SR-IOV differ from standard emulation?",
      "options": [
        "SR-IOV lets VMs access virtualized ports on the physical adapter directly, bypassing the vSwitch",
        "SR-IOV routes every packet through a software vSwitch inside Domain 0",
        "SR-IOV merges all VLANs into one broadcast domain",
        "SR-IOV replaces Ethernet cables with tape arrays"
      ],
      "correctIndex": 0,
      "englishExplanation": "SR-IOV bypasses the software vSwitch so VMs map directly to virtualized physical NIC ports for higher throughput.",
      "hinglishExplanation": "SR-IOV software vSwitch ko bypass karke VMs ko seedha physical NIC ke virtual ports se jod deta hai."
    },
    {
      "id": "u1-q30",
      "unitId": 1,
      "topic": "VLAN",
      "difficulty": "Medium",
      "question": "How do Virtual LANs (VLANs) improve BOTH network performance and security on one physical switch?",
      "options": [
        "By encrypting every Ethernet frame and doubling port speed",
        "By assigning a separate physical fiber cable to every PC",
        "By replacing switches with WAN optical links",
        "By segmenting broadcast domains and blocking direct cross-VLAN traffic without routing rules"
      ],
      "correctIndex": 3,
      "englishExplanation": "Each VLAN is a separate broadcast domain (reducing broadcast noise) and logically isolates devices across VLANs.",
      "hinglishExplanation": "VLAN broadcast traffic ko apne hi group tak seemit rakhta hai (high speed) aur dusre VLANs ko alag rakh kar security badhata hai."
    },
    {
      "id": "u1-q31",
      "unitId": 1,
      "topic": "VSAN",
      "difficulty": "Medium",
      "question": "What is the primary architectural purpose of a Virtual Storage Area Network (VSAN)?",
      "options": [
        "To convert workstation RAM into remote tape backups",
        "To logically partition one physical SAN into isolated departmental SANs",
        "To replace hypervisor scheduling",
        "To eliminate physical switches completely"
      ],
      "correctIndex": 1,
      "englishExplanation": "VSAN divides one physical SAN into multiple isolated logical SANs (e.g., Engineering, Marketing, Accounting) with centralized management.",
      "hinglishExplanation": "VSAN ek physical SAN ko logically alag-alag departments ke isolated virtual SANs mein baant deta hai."
    },
    {
      "id": "u1-q32",
      "unitId": 1,
      "topic": "Enterprise Virtualization",
      "difficulty": "Easy",
      "question": "Which company provides the \"XenServer\" enterprise virtualization solution, and who provides \"VirtualBox\"?",
      "options": [
        "VMware & Microsoft",
        "Citrix & Oracle",
        "Oracle & Red Hat",
        "Microsoft & Citrix"
      ],
      "correctIndex": 1,
      "englishExplanation": "Citrix provides XenServer and Oracle provides VirtualBox (while Microsoft provides Hyper-V and VMware provides ESXi).",
      "hinglishExplanation": "Citrix XenServer banata hai aur Oracle VirtualBox banata hai."
    },
    {
      "id": "u1-q33",
      "unitId": 1,
      "topic": "Parallel Systems",
      "difficulty": "Medium",
      "question": "Which structural limitation is the primary disadvantage of tightly coupled Parallel Systems?",
      "options": [
        "Inability to run instructions concurrently",
        "Absence of a global clock",
        "Lack of scalability between shared global memory and increasing CPU counts",
        "Reliance on slow WAN links"
      ],
      "correctIndex": 2,
      "englishExplanation": "Scaling shared primary memory as CPU counts climb is costly and creates memory contention and programmer synchronization complexity.",
      "hinglishExplanation": "Parallel systems mein ek hi shared RAM hone se zyada CPUs badhane par scalability bottleneck aur synchronization ki dikkat aati hai."
    },
    {
      "id": "u1-q34",
      "unitId": 1,
      "topic": "Serial Computing Limits",
      "difficulty": "Difficult",
      "question": "Which three physical and practical constraints fundamentally limit serial computing and drive hardware-level parallelism?",
      "options": [
        "Network latency, hypervisor overhead, OS licenses",
        "Vendor lock-in, inconsistent DBs, time slices",
        "Shadow page table size, VLAN broadcasts, patch delays",
        "Transmission speeds, miniaturization limits, and economic constraints"
      ],
      "correctIndex": 3,
      "englishExplanation": "Serial systems hit transmission speed limits, chip miniaturization physics, and high fabrication costs—pushing multi-core & pipelined CPUs.",
      "hinglishExplanation": "Transmission speed, chip ko aur chhota karne ki limit (miniaturization), aur mehengai (economic limits) ne serial computing ko roka."
    },
    {
      "id": "u1-q35",
      "unitId": 1,
      "topic": "Parallel Architecture (Von Neumann)",
      "difficulty": "Medium",
      "question": "In computer architecture, which unit fetches instructions/data from memory, decodes them, and sequentially coordinates operations?",
      "options": [
        "Arithmetic Logic Unit (ALU)",
        "Control Unit",
        "Primary Memory",
        "Input/Output Unit"
      ],
      "correctIndex": 1,
      "englishExplanation": "The Control Unit fetches, decodes, and coordinates operations (like an orchestra conductor), while the ALU performs math.",
      "hinglishExplanation": "Control Unit memory se instructions fetch/decode karke poore kaam ko coordinate karta hai (ALU math karta hai)."
    },
    {
      "id": "u1-q36",
      "unitId": 1,
      "topic": "Flynn’s Taxonomy",
      "difficulty": "Difficult",
      "question": "In Flynn’s Classical Taxonomy, which architecture matches applying multiple independent frequency filters to one continuous signal stream?",
      "options": [
        "SISD",
        "SIMD",
        "MIMD",
        "MISD"
      ],
      "correctIndex": 3,
      "englishExplanation": "MISD (Multiple Instruction, Single Data) feeds one single data stream into multiple processing units executing independent instructions.",
      "hinglishExplanation": "MISD mein ek hi data stream par multiple processing units alag-alag instructions chalati hain."
    },
    {
      "id": "u1-q37",
      "unitId": 1,
      "topic": "Flynn’s Taxonomy",
      "difficulty": "Medium",
      "question": "Why is the SIMD architecture particularly effective for graphics rendering and image processing?",
      "options": [
        "All processing units execute the same instruction on different data elements simultaneously",
        "Every processor runs completely unrelated programs asynchronously",
        "Each pixel triggers a separate disk interrupt",
        "Only one instruction and one data element run per clock cycle"
      ],
      "correctIndex": 0,
      "englishExplanation": "SIMD (Single Instruction, Multiple Data) runs one instruction across huge regular arrays of pixel data in parallel.",
      "hinglishExplanation": "SIMD mein saare units ek hi instruction ko alag-alag pixels/data par ek saath chalate hain."
    },
    {
      "id": "u1-q38",
      "unitId": 1,
      "topic": "Flynn’s Taxonomy",
      "difficulty": "Easy",
      "question": "Which Flynn architecture best describes modern multi-core CPUs where every processor can run different instructions on different data?",
      "options": [
        "SISD",
        "SIMD",
        "MISD",
        "MIMD"
      ],
      "correctIndex": 3,
      "englishExplanation": "MIMD (Multiple Instruction, Multiple Data) allows independent instruction streams and independent data streams simultaneously.",
      "hinglishExplanation": "Modern multi-core CPUs aur clusters MIMD (Multiple Instruction, Multiple Data) par kaam karte hain."
    },
    {
      "id": "u1-q39",
      "unitId": 1,
      "topic": "Parallel vs Distributed",
      "difficulty": "Difficult",
      "question": "Which pair of properties accurately contrasts Parallel Systems against Distributed Systems?",
      "options": [
        "Parallel uses distributed memory & Gbps; Distributed uses shared memory & Tbps",
        "Parallel uses shared memory & global clock (Tbps); Distributed uses distributed memory & no global clock (Gbps)",
        "Parallel focuses only on cost savings; Distributed focuses only on scientific supercomputers",
        "Parallel is weakly coupled; Distributed is tightly coupled with one primary RAM"
      ],
      "correctIndex": 1,
      "englishExplanation": "Parallel systems have tightly coupled shared RAM, global clock, and Tbps buses; Distributed systems have weakly coupled nodes, separate memory, no global clock, and Gbps networks.",
      "hinglishExplanation": "Parallel mein shared memory + global clock + Tbps links hote hain; Distributed mein alag memory + no global clock + Gbps network hota hai."
    },
    {
      "id": "u1-q40",
      "unitId": 1,
      "topic": "Distributed Systems",
      "difficulty": "Difficult",
      "question": "Which set lists the four primary requirements that a reliable Distributed System must satisfy?",
      "options": [
        "Global clock, shared RAM, binary translation, thin provisioning",
        "Single-tenant hardware, static IP, vector pipelines, local disk",
        "Security & reliability, consistency of replicated data, concurrent transactions, and fault tolerance",
        "Deterministic SISD flow, VLAN tagging, hosted hypervisors, manual failover"
      ],
      "correctIndex": 2,
      "englishExplanation": "A distributed system must ensure security/reliability, replicated data consistency, concurrent transactions, and fault tolerance.",
      "hinglishExplanation": "Distributed system ki 4 zaruratein hain: Security & Reliability, Data Consistency, Concurrent Transactions, aur Fault Tolerance."
    },
    {
      "id": "u1-q41",
      "unitId": 1,
      "topic": "Computing Environments",
      "difficulty": "Medium",
      "question": "In a Time-Sharing Computing environment, how can 50 concurrent students feel like they each own one central university server?",
      "options": [
        "Giving every student a separate physical CPU chip",
        "Allotting short time slices and rapidly switching the processor among processes in milliseconds",
        "Copying the OS across global AWS Regions",
        "Executing each student’s code one after another from start to finish"
      ],
      "correctIndex": 1,
      "englishExplanation": "Time-sharing rapidly switches CPU execution across users/processes using short millisecond time slices.",
      "hinglishExplanation": "Time-sharing mein CPU sab users ko chhote time slices dekar milliseconds mein switch karta hai."
    },
    {
      "id": "u1-q42",
      "unitId": 1,
      "topic": "Grid vs Cluster Computing",
      "difficulty": "Difficult",
      "question": "How does a Grid Computing environment (e.g., Folding@home) differ operationally from a Cluster Computing environment (e.g., Movie Render Farm)?",
      "options": [
        "Grid pools geographically scattered computers for one problem; Cluster links local computers in one place acting as a single system",
        "Grid requires shared RAM; Cluster runs on offline personal laptops",
        "Grid runs only mobile apps; Cluster is a web browser",
        "Grid uses zero networking; Cluster forbids parallel tasks"
      ],
      "correctIndex": 0,
      "englishExplanation": "Grid computing connects scattered heterogeneous machines worldwide; Cluster computing connects local nodes with high-speed cables as one unified machine.",
      "hinglishExplanation": "Grid mein duniya bhar ke scattered computers milkar kaam karte hain (Folding@home), jabki Cluster mein ek hi room ke computers wire se ek system banate hain (Render Farm)."
    },
    {
      "id": "u1-q43",
      "unitId": 1,
      "topic": "Distributed Systems Examples",
      "difficulty": "Easy",
      "question": "Depositing money at an ATM in Mumbai and immediately withdrawing it from an ATM in Delhi is a classic real-life example of:",
      "options": [
        "Personal Computing Environment",
        "SISD Serial Computing",
        "Distributed Computing Environment",
        "Type 2 Hosted Virtualization"
      ],
      "correctIndex": 2,
      "englishExplanation": "ATMs and regional bank servers are physically separated nodes collaborating over a network while keeping account balances consistent.",
      "hinglishExplanation": "ATM Network Distributed Computing ka classic example hai jahan alag shehron ki machines network par balance sync rakhti hain."
    },
    {
      "id": "u1-q44",
      "unitId": 1,
      "topic": "Client-Server Environment",
      "difficulty": "Easy",
      "question": "In a Client-Server Computing environment (like ordering an Uber ride from your phone), what is the server’s role?",
      "options": [
        "Sending ride requests from the passenger’s screen",
        "Receiving requests over a network from multiple clients and returning fares/driver matches",
        "Disconnecting the smartphone from the internet",
        "Running offline word processing locally"
      ],
      "correctIndex": 1,
      "englishExplanation": "Clients request resources/services over a network, and the server processes requests and returns results to multiple clients.",
      "hinglishExplanation": "Client (aapka phone) request bhejta hai aur Server network ke zariye kai clients ko service/jawab deta hai."
    }
  ],
  "2": [
    {
      "id": "u2-q1",
      "unitId": 2,
      "topic": "Cloud Basics",
      "difficulty": "Easy",
      "question": "Which utility-like billing model is Cloud Computing fundamentally based on?",
      "options": [
        "Fixed 10-year hardware lease",
        "Pay-as-you-go (per-usage)",
        "Free unlimited hardware ownership",
        "One-time software CD purchase"
      ],
      "correctIndex": 1,
      "englishExplanation": "Cloud computing bills consumers based on actual resource usage (\"pay-as-you-go\"), similar to electricity or water utilities.",
      "hinglishExplanation": "Cloud Computing bijli-paani ki tarah \"pay-as-you-go\" model par chalta hai."
    },
    {
      "id": "u2-q2",
      "unitId": 2,
      "topic": "Roots of Cloud",
      "difficulty": "Medium",
      "question": "Which set represents the four main technological roots of Cloud Computing mentioned in Unit II?",
      "options": [
        "Tape drives, CRT monitors, floppy disks, dial-up",
        "Hardware (virtualization/multi-core), Internet tech (SOA/Web services), Distributed computing (clusters/grids), and Systems management (automation)",
        "Only personal laptops and offline word processors",
        "Manual server assembly and static routing tables"
      ],
      "correctIndex": 1,
      "englishExplanation": "Cloud computing evolved from virtualization/multi-core hardware, Web services/SOA/Web 2.0, clusters/grids, and data center automation.",
      "hinglishExplanation": "Cloud Computing ke 4 roots hain: Hardware virtualization, Internet/SOA/REST, Clusters/Grids, aur Data center automation."
    },
    {
      "id": "u2-q3",
      "unitId": 2,
      "topic": "Cloud Evolution",
      "difficulty": "Easy",
      "question": "How did Instagram’s 2010 launch demonstrate the need for Cloud Computing?",
      "options": [
        "It stayed at 10 offline users for 5 years",
        "User sign-ups surged from 25,000 on Day 1 to 1 million in 3 months and 10 million soon after",
        "It ran solely on one desktop PC in a dorm room",
        "It required users to mail physical film photos"
      ],
      "correctIndex": 1,
      "englishExplanation": "A traditional fixed server could never handle jumping from 25,000 to 10 million users rapidly—elastic cloud scaling made it possible.",
      "hinglishExplanation": "Instagram pehle din 25,000 se jaldi hi 1 crore users tak pahunch gaya, jo bina elastic cloud ke sambhalna namumkin tha."
    },
    {
      "id": "u2-q4",
      "unitId": 2,
      "topic": "Virtual Infrastructure Manager",
      "difficulty": "Medium",
      "question": "What is the software toolkit that orchestrates physical servers, storage, and networks for an IaaS cloud called?",
      "options": [
        "Compiler Manager",
        "Virtual Infrastructure (VI) Manager",
        "BIOS Setup Utility",
        "Spreadsheet Engine"
      ],
      "correctIndex": 1,
      "englishExplanation": "A Virtual Infrastructure Manager orchestrates multi-tenancy, self-service provisioning, storage virtualization, dynamic consolidation, and HA.",
      "hinglishExplanation": "IaaS cloud ke servers, storage aur network ko orchestrate karne wale toolkit ko Virtual Infrastructure Manager kehte hain."
    },
    {
      "id": "u2-q5",
      "unitId": 2,
      "topic": "Public Cloud Case Study",
      "difficulty": "Easy",
      "question": "Which company uses AWS Public Cloud to instantly rent thousands of extra servers during peak movie release nights?",
      "options": [
        "Dropbox Magic Pocket",
        "Netflix",
        "NASA Nebula",
        "An offline diary app"
      ],
      "correctIndex": 1,
      "englishExplanation": "Netflix uses AWS Public Cloud to scale up for peak streaming demand and release servers afterward.",
      "hinglishExplanation": "Netflix AWS Public Cloud use karta hai taaki movie release ki bheed mein hazaron servers turant mil sakein."
    },
    {
      "id": "u2-q6",
      "unitId": 2,
      "topic": "Private Cloud Case Study",
      "difficulty": "Medium",
      "question": "Why did Dropbox migrate massive file storage from the public cloud to its custom \"Magic Pocket\" Private Cloud?",
      "options": [
        "Public clouds lacked internet connectivity",
        "Public cloud storage became too costly at huge scale and limited low-level storage control",
        "Public clouds forbade file encryption",
        "Public clouds required users to build data centers first"
      ],
      "correctIndex": 1,
      "englishExplanation": "Building dedicated private servers (\"Magic Pocket\") lowered Dropbox’s massive long-term storage costs and gave total hardware control.",
      "hinglishExplanation": "Bahut bade scale par public cloud mehnga pad raha tha aur control kam tha, isliye Dropbox ne \"Magic Pocket\" Private Cloud banaya."
    },
    {
      "id": "u2-q7",
      "unitId": 2,
      "topic": "Hybrid Cloud Case Study",
      "difficulty": "Medium",
      "question": "How does BMW’s Hybrid Cloud strategy balance European privacy laws with heavy autonomous-driving AI workloads?",
      "options": [
        "Storing sensitive customer/factory data on its Private Cloud while running heavy AI testing on Public Cloud",
        "Running everything on public social media servers",
        "Disabling connected-car telemetry completely",
        "Sharing customer records on a public Community Cloud"
      ],
      "correctIndex": 0,
      "englishExplanation": "BMW keeps sensitive data private for EU compliance and taps public cloud power for heavy AI and traffic analytics.",
      "hinglishExplanation": "BMW sensitive data Private Cloud mein rakhti hai aur heavy AI kaam Public Cloud par chalati hai (Hybrid Cloud)."
    },
    {
      "id": "u2-q8",
      "unitId": 2,
      "topic": "Community Cloud Case Study",
      "difficulty": "Difficult",
      "question": "Why was \"NASA Nebula\" implemented as a Community Cloud rather than a standard Public Cloud?",
      "options": [
        "It enabled government researchers and partners to share scientific datasets under strict federal security compliance",
        "It let retail startups buy cheap ads",
        "It eliminated all governance rules and opened access to the general public",
        "It kept every server completely disconnected from networks"
      ],
      "correctIndex": 0,
      "englishExplanation": "Community Clouds serve closed groups with shared compliance needs—like NASA and federal partners.",
      "hinglishExplanation": "NASA Nebula ek Community Cloud tha taaki government partners strict federal rules ke andar milkar data share kar sakein."
    },
    {
      "id": "u2-q9",
      "unitId": 2,
      "topic": "Community Cloud Disadvantages",
      "difficulty": "Difficult",
      "question": "Which disadvantage is specifically noted for Community Clouds compared to Public Clouds?",
      "options": [
        "Splitting storage space slows performance, setup is costlier than public cloud, and agreeing on shared governance is hard",
        "Complete lack of compliance support for hospitals",
        "Open access to the general public",
        "A single organization pays 100% of setup costs alone"
      ],
      "correctIndex": 0,
      "englishExplanation": "While costs are shared, splitting storage can slow performance, setup costs more than public cloud, and shared governance requires negotiation.",
      "hinglishExplanation": "Community Cloud mein storage split hone se speed kam ho sakti hai aur sab partners ke beech shared rules banana mushkil hota hai."
    },
    {
      "id": "u2-q10",
      "unitId": 2,
      "topic": "Service Models (IaaS)",
      "difficulty": "Easy",
      "question": "In Infrastructure as a Service (IaaS), such as Amazon EC2, what must the USER still manage?",
      "options": [
        "Physical data center cooling and power",
        "Operating System, Middleware, Runtime, Applications, and Data",
        "Only end-user email messages",
        "Physical hypervisor hardware replacement"
      ],
      "correctIndex": 1,
      "englishExplanation": "Under IaaS, the provider manages VMs, storage, networking, and virtualization, while the user manages OS, middleware, runtime, apps, and data.",
      "hinglishExplanation": "IaaS mein aapko OS, middleware, runtime, app aur data khud manage karna padta hai."
    },
    {
      "id": "u2-q11",
      "unitId": 2,
      "topic": "Service Models (PaaS)",
      "difficulty": "Medium",
      "question": "Which exact layers remain the user’s responsibility under Platform as a Service (PaaS)?",
      "options": [
        "Operating system, middleware, and physical servers",
        "Only Application Code and Application Data",
        "Only clicking buttons in Gmail",
        "Data center networking switches"
      ],
      "correctIndex": 1,
      "englishExplanation": "In PaaS (e.g., AWS Elastic Beanstalk, Google App Engine), the provider handles OS, runtime, and middleware; you manage only code and data.",
      "hinglishExplanation": "PaaS mein OS aur runtime provider sambhalta hai; aapko sirf apna Application Code aur Data manage karna hota hai."
    },
    {
      "id": "u2-q12",
      "unitId": 2,
      "topic": "Service Models (SaaS)",
      "difficulty": "Easy",
      "question": "Which of the following is a classic Software as a Service (SaaS) example?",
      "options": [
        "Amazon EC2",
        "Google Docs / Gmail",
        "AWS Elastic Beanstalk",
        "VMware ESXi"
      ],
      "correctIndex": 1,
      "englishExplanation": "Gmail and Google Docs are complete hosted applications delivered over the internet—classic SaaS.",
      "hinglishExplanation": "Gmail aur Google Docs SaaS ke best examples hain jahan software seedha browser mein ready milta hai."
    },
    {
      "id": "u2-q13",
      "unitId": 2,
      "topic": "Service Models Analogy",
      "difficulty": "Medium",
      "question": "In the transportation analogy for cloud service models, how do IaaS, PaaS, and SaaS compare?",
      "options": [
        "IaaS = Own car, PaaS = Leased car, SaaS = Limousine",
        "IaaS = Bus, PaaS = Own car, SaaS = Leased car",
        "IaaS = Leased car, PaaS = Taxi/Uber, SaaS = Shared Bus",
        "IaaS = Taxi/Uber, PaaS = Bus, SaaS = Own car"
      ],
      "correctIndex": 2,
      "englishExplanation": "Traditional = Own car; IaaS = Leased car (you drive); PaaS = Taxi/Uber (you configure route); SaaS = Bus (finished shared ride).",
      "hinglishExplanation": "Traditional = Apni car, IaaS = Leased car, PaaS = Taxi/Uber, aur SaaS = Bus!"
    },
    {
      "id": "u2-q14",
      "unitId": 2,
      "topic": "NIST Characteristics",
      "difficulty": "Easy",
      "question": "Which NIST characteristic means users can provision servers automatically without talking to a human administrator?",
      "options": [
        "On-Demand Self-Service",
        "Measured Service",
        "Resource Pooling",
        "Broad Network Access"
      ],
      "correctIndex": 0,
      "englishExplanation": "On-Demand Self-Service lets consumers unilaterally provision compute/storage without human admin interaction.",
      "hinglishExplanation": "On-Demand Self-Service ka matlab hai bina kisi admin se baat kiye khud automatically resources bana lena."
    },
    {
      "id": "u2-q15",
      "unitId": 2,
      "topic": "NIST Characteristics",
      "difficulty": "Difficult",
      "question": "Which NIST characteristic lets Netflix add thousands of servers during peak traffic and release them hours later?",
      "options": [
        "Broad Network Access",
        "Rapid Elasticity",
        "Measured Service",
        "Resource Pooling"
      ],
      "correctIndex": 1,
      "englishExplanation": "Rapid Elasticity allows capabilities to scale rapidly outward and inward commensurate with demand.",
      "hinglishExplanation": "Rapid Elasticity demand badhne par turant scale out aur ghatne par scale in karne ki power deti hai."
    },
    {
      "id": "u2-q16",
      "unitId": 2,
      "topic": "NIST Characteristics",
      "difficulty": "Easy",
      "question": "Which NIST characteristic tracks resource consumption for monitoring, optimization, and pay-per-use billing?",
      "options": [
        "Measured Service",
        "Broad Network Access",
        "Single Tenancy",
        "Cold Migration"
      ],
      "correctIndex": 0,
      "englishExplanation": "Measured Service uses automated metering to monitor, control, and report usage transparently for billing.",
      "hinglishExplanation": "Measured Service usage ko meter karke billing aur monitoring ke liye report karta hai."
    },
    {
      "id": "u2-q17",
      "unitId": 2,
      "topic": "NIST Framework",
      "difficulty": "Medium",
      "question": "The official NIST Cloud Computing Model consists of:",
      "options": [
        "5 Essential Characteristics + 3 Service Models + 4 Deployment Models",
        "2 Characteristics + 7 Migration Steps + 10 Laws",
        "4 Security Dimensions + 6 Database Engines",
        "3 Hypervisors + 2 Networking Modes"
      ],
      "correctIndex": 0,
      "englishExplanation": "NIST defines Cloud Computing with 5 Characteristics, 3 Service Models (IaaS/PaaS/SaaS), and 4 Deployment Models.",
      "hinglishExplanation": "NIST model mein 5 Characteristics, 3 Service Models aur 4 Deployment Models hote hain."
    },
    {
      "id": "u2-q18",
      "unitId": 2,
      "topic": "Cloud Cube Model",
      "difficulty": "Difficult",
      "question": "How does the Cloud Cube Model extend the standard NIST Cloud framework?",
      "options": [
        "By replacing IaaS with 7 migration stages",
        "By defining EC2 hourly pricing tiers",
        "By adding four security dimensions to classify cloud network formations",
        "By requiring Type 2 hypervisors"
      ],
      "correctIndex": 2,
      "englishExplanation": "The Cloud Cube Model adds four security-oriented axes to help IT managers protect cloud collaborations.",
      "hinglishExplanation": "Cloud Cube Model security ko dhyan mein rakh kar NIST ke upar 4 dimensions add karta hai."
    },
    {
      "id": "u2-q19",
      "unitId": 2,
      "topic": "Cloud Cube Model",
      "difficulty": "Difficult",
      "question": "Which four binary dimensions make up the Cloud Cube Model?",
      "options": [
        "Public/Private, IaaS/PaaS, Elastic/Static, Metered/Free",
        "Internal/External, Proprietary/Open, Perimeterised/De-perimeterised, Insourced/Outsourced",
        "Frontend/Backend, Sync/Async, Live/Cold, Batch/Stream",
        "Tiered/Per-unit, CapEx/OpEx, Local/Global, SSD/HDD"
      ],
      "correctIndex": 1,
      "englishExplanation": "The 4 Cloud Cube dimensions are Internal/External, Proprietary/Open, Perimeterised/De-perimeterised, and Insourced/Outsourced.",
      "hinglishExplanation": "Cloud Cube ki 4 dimensions: Internal/External, Proprietary/Open, Perimeterised/De-perimeterised, aur Insourced/Outsourced."
    },
    {
      "id": "u2-q20",
      "unitId": 2,
      "topic": "Desired Cloud Features",
      "difficulty": "Medium",
      "question": "According to Unit II notes, what four traits must true cloud offerings satisfy?",
      "options": [
        "Self-service, per-usage metered & billed, elastic, customizable",
        "Offline-only, fixed annual fee, non-scalable, proprietary",
        "Manual ticket approval, hardware-locked, single-user, unencrypted",
        "Free forever, no SLA, single-region, no APIs"
      ],
      "correctIndex": 0,
      "englishExplanation": "Cloud offerings must be (i) self-service, (ii) per-usage metered & billed, (iii) elastic, and (iv) customizable.",
      "hinglishExplanation": "Asli cloud mein 4 features hone chahiye: self-service, metered/billed, elastic, aur customizable."
    },
    {
      "id": "u2-q21",
      "unitId": 2,
      "topic": "Cloud Migration Challenges",
      "difficulty": "Medium",
      "question": "Which scenario best illustrates the \"Vendor Lock-In\" challenge during cloud migration?",
      "options": [
        "Forgetting to turn off idle test VMs",
        "Failing to encrypt customer bank records",
        "Relying on proprietary cloud services so moving from AWS to Azure becomes technically hard and expensive",
        "Rushing migration without testing"
      ],
      "correctIndex": 2,
      "englishExplanation": "Vendor lock-in traps an organization in one provider’s proprietary ecosystem, making switching costly.",
      "hinglishExplanation": "Vendor Lock-In ka matlab hai ek provider ki proprietary services par itna depend ho jaana ki dusre cloud par jaana mehnga ya mushkil ho jaaye."
    },
    {
      "id": "u2-q22",
      "unitId": 2,
      "topic": "Migration Approaches",
      "difficulty": "Medium",
      "question": "Before starting a cloud migration, IT and business stakeholders must jointly:",
      "options": [
        "Delete all on-premise backups immediately",
        "Clearly state business objectives, define project scope, and provide guiding principles",
        "Skip testing and switch DNS directly",
        "Buy physical tape libraries"
      ],
      "correctIndex": 1,
      "englishExplanation": "To avoid migration pitfalls, business and IT teams must define objectives, scope, and guiding principles upfront.",
      "hinglishExplanation": "Migration shuru karne se pehle business aur IT ko milkar objectives, scope aur rules tay karne chahiye."
    },
    {
      "id": "u2-q23",
      "unitId": 2,
      "topic": "Seven-Step Migration Model",
      "difficulty": "Difficult",
      "question": "In the Seven-Step Cloud Migration Model, what is the exact sequential order of Steps 2, 3, 4, and 5?",
      "options": [
        "Isolation -> Mapping -> Re-architect/Deploy -> Augmentation",
        "Mapping -> Isolation -> Augmentation -> Re-architect",
        "Assessment -> Testing -> Isolation -> Monitoring",
        "Re-architect -> Isolation -> Testing -> Mapping"
      ],
      "correctIndex": 0,
      "englishExplanation": "The 7 steps are: 1. Assessment -> 2. Isolation -> 3. Mapping -> 4. Re-architect/Deploy -> 5. Augmentation -> 6. Testing -> 7. Monitor & Maintain.",
      "hinglishExplanation": "Sahi sequence hai: 1. Assessment -> 2. Isolation -> 3. Mapping -> 4. Re-architect -> 5. Augmentation -> 6. Testing -> 7. Monitor."
    },
    {
      "id": "u2-q24",
      "unitId": 2,
      "topic": "Seven-Step Case Study",
      "difficulty": "Difficult",
      "question": "In the Banking Credit Card Fraud Detection case study, what happened in Step 5 (Augmentation)?",
      "options": [
        "Cleaning and anonymizing customer data",
        "Containerizing the legacy model onto GPU VMs",
        "Shadow-testing against the old system",
        "Adding native cloud data streaming and auto-scaling for peak shopping events"
      ],
      "correctIndex": 3,
      "englishExplanation": "Step 5 (Augmentation) leverages intrinsic cloud features like native streaming and auto-scaling.",
      "hinglishExplanation": "Step 5 (Augmentation) mein native cloud streaming aur auto-scaling jode gaye the."
    },
    {
      "id": "u2-q25",
      "unitId": 2,
      "topic": "Seven-Step Case Study",
      "difficulty": "Medium",
      "question": "Why did the bank shadow-test its new cloud fraud-detection model against the legacy system in Step 6?",
      "options": [
        "To save GPU fees by shutting down old servers early",
        "To anonymize records before choosing storage",
        "To verify fraud-detection accuracy before retiring the on-premise system",
        "To compare AWS certifications against Azure"
      ],
      "correctIndex": 2,
      "englishExplanation": "Step 6 validates the migrated cloud system with extensive testing (including shadow-testing) before full cutover.",
      "hinglishExplanation": "Step 6 (Testing) mein shadow-testing karke confirm kiya gaya ki naya cloud model purane system jitna hi accurate hai."
    },
    {
      "id": "u2-q26",
      "unitId": 2,
      "topic": "Seven-Step Migration Model",
      "difficulty": "Easy",
      "question": "What is the main focus of Step 1 (Assessment) in the Seven-Step Migration Model?",
      "options": [
        "Understanding code/architecture issues, migration cost, ROI, and choosing the right provider",
        "Shutting down all production servers",
        "Creating automated billing dashboards after launch",
        "Writing REST APIs for SaaS apps"
      ],
      "correctIndex": 0,
      "englishExplanation": "Step 1 assesses application/code/design requirements, migration cost, ROI, and provider selection.",
      "hinglishExplanation": "Step 1 (Assessment) mein cost, ROI, technical issues aur sahi cloud provider ka election hota hai."
    },
    {
      "id": "u2-q27",
      "unitId": 2,
      "topic": "VM Migration",
      "difficulty": "Medium",
      "question": "Which VM Migration type should an admin use to clear a physical server for planned hardware repairs with ZERO user downtime?",
      "options": [
        "Cold Migration",
        "Live Migration",
        "Batch ETL Migration",
        "Offline Snapshot Migration"
      ],
      "correctIndex": 1,
      "englishExplanation": "Live Migration moves active running VMs between physical hosts without stopping user applications.",
      "hinglishExplanation": "Live Migration chalti hui VM ko bina downtime ke dusre physical host par shift kar deta hai."
    },
    {
      "id": "u2-q28",
      "unitId": 2,
      "topic": "VM Migration",
      "difficulty": "Difficult",
      "question": "How does Storage Migration differ from both Live Migration and Cold Migration?",
      "options": [
        "It transfers underlying virtual disks while the VM keeps running",
        "It shuts down the Guest OS to compress RAM",
        "It moves CPU execution while freezing virtual disks permanently",
        "It converts Type 2 VMs into Docker images"
      ],
      "correctIndex": 0,
      "englishExplanation": "Storage Migration moves virtual disk files across storage systems while the VM continues operating.",
      "hinglishExplanation": "Storage Migration mein VM chalti rehti hai aur uski virtual hard disk dusre storage par transfer ho jaati hai."
    },
    {
      "id": "u2-q29",
      "unitId": 2,
      "topic": "VM Migration",
      "difficulty": "Easy",
      "question": "Which VM Migration type powers off the VM before transferring its files to another host?",
      "options": [
        "Live Migration",
        "Cold Migration",
        "Storage Migration",
        "Streaming Migration"
      ],
      "correctIndex": 1,
      "englishExplanation": "Cold Migration shuts down the VM before copying configuration and disk files.",
      "hinglishExplanation": "Cold Migration mein pehle VM ko shut down (band) kiya jaata hai, phir transfer hota hai."
    },
    {
      "id": "u2-q30",
      "unitId": 2,
      "topic": "VM Migration Use Cases",
      "difficulty": "Easy",
      "question": "Moving VMs onto fewer physical servers to reduce electricity and rack space is known as:",
      "options": [
        "Server Consolidation",
        "Vendor Lock-In",
        "Cold Archiving",
        "Binary Translation"
      ],
      "correctIndex": 0,
      "englishExplanation": "Server Consolidation packs VMs onto fewer hosts to save power, cooling, and rack space.",
      "hinglishExplanation": "Kam servers par zyada VMs chalakar bijli aur jagah bachane ko Server Consolidation kehte hain."
    },
    {
      "id": "u2-q31",
      "unitId": 2,
      "topic": "Cloud Middleware",
      "difficulty": "Medium",
      "question": "What primary role does Cloud Middleware play as the \"IT system plumbing layer\"?",
      "options": [
        "Replacing physical hypervisors with BIOS scripts",
        "Calculating monthly tax invoices",
        "Encrypting offline magnetic tapes",
        "Connecting OS/networks and applications while managing data transfer, security, and API routing"
      ],
      "correctIndex": 3,
      "englishExplanation": "Middleware sits between apps/devices and networks, enabling integration, messaging, security (TLS), and dynamic traffic management.",
      "hinglishExplanation": "Cloud Middleware apps aur backend servers ke beech bridge ban kar data transfer, TLS security aur API routing sambhalta hai."
    },
    {
      "id": "u2-q32",
      "unitId": 2,
      "topic": "Cloud Middleware Types",
      "difficulty": "Difficult",
      "question": "Which pairing correctly matches two common Cloud Middleware types with their roles?",
      "options": [
        "API Gateways queue async messages; Message Brokers link SaaS apps",
        "Message Brokers queue async messages; iPaaS links different SaaS environments",
        "Container Services route client APIs; API Gateways manage pods",
        "iPaaS queues disk blocks; Container Services encrypt logins"
      ],
      "correctIndex": 1,
      "englishExplanation": "API Gateways route client-backend traffic, Message Brokers queue async messages, iPaaS links SaaS apps, and Container Services manage distributed workloads.",
      "hinglishExplanation": "Message Brokers async messages queue karte hain aur iPaaS alag-alag SaaS platforms ko aapas mein jodta hai."
    },
    {
      "id": "u2-q33",
      "unitId": 2,
      "topic": "Middleware Components",
      "difficulty": "Medium",
      "question": "Which messaging standards do Cloud Middleware messaging frameworks commonly rely on?",
      "options": [
        "SOAP, REST, and JSON",
        "HDMI and VGA",
        "BIOS and UEFI",
        "FAT32 and NTFS"
      ],
      "correctIndex": 0,
      "englishExplanation": "Common messaging frameworks use SOAP, REST, and JSON over secure protocols like TLS.",
      "hinglishExplanation": "Middleware messaging frameworks SOAP, REST aur JSON jaise open web standards use karte hain."
    },
    {
      "id": "u2-q34",
      "unitId": 2,
      "topic": "Middleware Security",
      "difficulty": "Easy",
      "question": "Which protocol does middleware typically use to establish encrypted connections between front-end apps and back-end data sources?",
      "options": [
        "Transport Layer Security (TLS)",
        "Telnet",
        "Plaintext HTTP",
        "ARP"
      ],
      "correctIndex": 0,
      "englishExplanation": "Middleware secures front-end to back-end communication using TLS and authentication credentials/certificates.",
      "hinglishExplanation": "Middleware secure connection ke liye Transport Layer Security (TLS) use karta hai."
    },
    {
      "id": "u2-q35",
      "unitId": 2,
      "topic": "QoS in Cloud",
      "difficulty": "Difficult",
      "question": "Which three techniques are highlighted in Unit II to achieve Quality of Service (QoS) in cloud computing?",
      "options": [
        "Scheduling, Admission Control, and Dynamic Resource Provisioning (RAS)",
        "Binary Translation, VLAN tagging, and Cold Migration",
        "Fixed-disk allocation, Tape vaulting, and Root user login",
        "Only manual email alerts"
      ],
      "correctIndex": 0,
      "englishExplanation": "QoS (bandwidth, latency, error rate, uptime) is managed via Scheduling (user & system level), Admission Control, and Dynamic Resource Provisioning (RAS).",
      "hinglishExplanation": "Cloud mein QoS ke 3 main tarike hain: Scheduling, Admission Control, aur Dynamic Resource Provisioning (RAS)."
    },
    {
      "id": "u2-q36",
      "unitId": 2,
      "topic": "Data Migration",
      "difficulty": "Easy",
      "question": "What does ETL stand for in cloud Data Migration?",
      "options": [
        "Encrypt, Transfer, Lock",
        "Extract, Transform, Load",
        "Execute, Terminate, Log",
        "Elastic, Thin, Local"
      ],
      "correctIndex": 1,
      "englishExplanation": "Data migration extracts data from sources, transforms/cleans it, loads it into cloud storage, and validates integrity.",
      "hinglishExplanation": "ETL ka full form Extract, Transform, Load hai."
    },
    {
      "id": "u2-q37",
      "unitId": 2,
      "topic": "Data Streaming",
      "difficulty": "Medium",
      "question": "How does Data Streaming complement traditional ETL Data Migration?",
      "options": [
        "It skips all validation checks",
        "It forces applications offline permanently",
        "It provides continuous real-time data transfer supporting live analytics and minimal downtime",
        "It replaces cloud storage with physical CDs"
      ],
      "correctIndex": 2,
      "englishExplanation": "Streaming builds a continuous real-time event pipeline for live analytics and near-zero migration downtime.",
      "hinglishExplanation": "Streaming lagatar real-time data bhejta hai jisse live analytics chalta hai aur downtime bahut kam hota hai."
    },
    {
      "id": "u2-q38",
      "unitId": 2,
      "topic": "Cloud Interoperability",
      "difficulty": "Difficult",
      "question": "Why is Cloud Interoperability critical for enterprises pursuing multi-cloud or hybrid cloud strategies?",
      "options": [
        "It locks workloads into one vendor forever",
        "It removes all network security firewalls",
        "It replaces private servers with public-only servers",
        "It enables cross-platform data exchange using open standards and APIs, reducing vendor lock-in"
      ],
      "correctIndex": 3,
      "englishExplanation": "Interoperability lets clouds exchange and use data together via open standards/APIs, avoiding vendor lock-in.",
      "hinglishExplanation": "Interoperability open standards aur APIs se alag-alag clouds ko milkar kaam karne deta hai aur vendor lock-in kam karta hai."
    },
    {
      "id": "u2-q39",
      "unitId": 2,
      "topic": "Portability Categories",
      "difficulty": "Medium",
      "question": "Which three portability categories are defined under Cloud Interoperability standards?",
      "options": [
        "Data & Application Portability, Platform Portability, and Infrastructure Portability",
        "RAM Portability, Monitor Portability, and Keyboard Portability",
        "Root Portability, Billing Portability, and Cable Portability",
        "SISD, SIMD, and MISD Portability"
      ],
      "correctIndex": 0,
      "englishExplanation": "Interoperability covers Data & Application portability, Platform (IDE) portability, and Infrastructure (VM image) portability.",
      "hinglishExplanation": "3 portability categories hain: Data & Application, Platform (IDE), aur Infrastructure (VM images)."
    },
    {
      "id": "u2-q40",
      "unitId": 2,
      "topic": "Cloud Disadvantages",
      "difficulty": "Easy",
      "question": "Which of the following is a recognized disadvantage or risk of Cloud Computing?",
      "options": [
        "Lower upfront hardware cost",
        "Global team collaboration",
        "Dependency on reliable internet and risk of unexpected bills from unoptimized resources",
        "Automated backups"
      ],
      "correctIndex": 2,
      "englishExplanation": "Cloud computing requires dependable internet, faces potential outage/privacy/lock-in risks, and can incur hidden costs if left unoptimized.",
      "hinglishExplanation": "Cloud ke liye accha internet zaruri hai aur bina optimization ke chhode gaye resources bill badha sakte hain."
    }
  ],
  "3": [
    {
      "id": "u3-q1",
      "unitId": 3,
      "topic": "Cloud Computing Stack",
      "difficulty": "Difficult",
      "question": "In the 9-layer Cloud Computing Stack, which layers shift from customer management to vendor management when moving from IaaS to PaaS?",
      "options": [
        "Networking, Storage, Server HW, Virtualization",
        "Data center power and HVAC cooling",
        "End-user client web browsers",
        "Servers, Databases, Security & Integration, and Runtimes"
      ],
      "correctIndex": 3,
      "englishExplanation": "In IaaS, vendor manages Networking to Virtualization; moving to PaaS shifts Servers, Databases, Security & Integration, and Runtimes to the vendor, leaving Applications to you.",
      "hinglishExplanation": "IaaS se PaaS par aane par Servers, Databases, Security & Integration aur Runtimes bhi vendor manage karne lagta hai."
    },
    {
      "id": "u3-q2",
      "unitId": 3,
      "topic": "Cloud Architecture",
      "difficulty": "Medium",
      "question": "In Cloud Computing Architecture, which components belong strictly to the Back End rather than the Front End?",
      "options": [
        "Client infrastructure, web browsers, mobile GUI",
        "Application, Service (IaaS/PaaS/SaaS), Runtime Cloud, Storage, Infrastructure, Management, and Security",
        "User keyboards and local Wi-Fi routers",
        "Thin client desktop monitors"
      ],
      "correctIndex": 1,
      "englishExplanation": "Front End holds client UI; Back End (connected via Internet) contains Application, Service, Runtime Cloud, Storage, Infra, Management, and Security.",
      "hinglishExplanation": "Front End user ke browser/GUI mein hota hai, jabki Back End mein App, Service, Runtime Cloud, Storage, Infra, Management aur Security aate hain."
    },
    {
      "id": "u3-q3",
      "unitId": 3,
      "topic": "Cloud Architecture",
      "difficulty": "Easy",
      "question": "What acts as the bridge enabling communication between the Frontend and Backend of Cloud Computing Architecture?",
      "options": [
        "The Internet",
        "A USB cable",
        "A local printer",
        "Floppy disks"
      ],
      "correctIndex": 0,
      "englishExplanation": "The Internet connects Frontend client interfaces to Backend cloud provider infrastructure.",
      "hinglishExplanation": "Internet Frontend aur Backend ko aapas mein jodne wala bridge hai."
    },
    {
      "id": "u3-q4",
      "unitId": 3,
      "topic": "Composability",
      "difficulty": "Medium",
      "question": "In the Cloud Computing Stack, what does the design principle of \"Composability\" mean?",
      "options": [
        "Locking every component permanently so nothing can be changed",
        "Providing modular components that can be selected and assembled in various combinations to meet specific user needs",
        "Encrypting XML files with passwords",
        "Running only one monolithic app per server"
      ],
      "correctIndex": 1,
      "englishExplanation": "A highly composable system lets architects pick and combine modular compute, storage, and platform components flexibly.",
      "hinglishExplanation": "Composability ka matlab hai alag-alag modular components ko zarurat ke hisab se alag combinations mein jod kar system banana."
    },
    {
      "id": "u3-q5",
      "unitId": 3,
      "topic": "Capacity Planning",
      "difficulty": "Difficult",
      "question": "In the six-step Capacity Planning loop, why is Step 3 (\"Load the system until it gets overloaded\") performed before predicting future demand?",
      "options": [
        "To crash backend servers for fun",
        "To discover exact resource thresholds required to maintain acceptable performance",
        "To permanently cap CPU at 10%",
        "To erase historical statistical logs"
      ],
      "correctIndex": 1,
      "englishExplanation": "Stress-loading until overload reveals the system’s real performance ceiling and minimum resources needed for acceptable speed.",
      "hinglishExplanation": "System ko overload karke test karne se pata chalta hai ki uski asli limit kya hai aur acchi speed ke liye kitne resources chahiye."
    },
    {
      "id": "u3-q6",
      "unitId": 3,
      "topic": "Capacity Planning",
      "difficulty": "Easy",
      "question": "What is the final step (Step 6) of the Capacity Planning methodology?",
      "options": [
        "Shut down the cloud forever",
        "Repeat Steps 1 through 5 continuously as a loop",
        "Delete all monitoring tools",
        "Switch from cloud to typewriters"
      ],
      "correctIndex": 1,
      "englishExplanation": "Capacity planning is an ongoing iterative loop—workloads change, so Steps 1–5 repeat continuously.",
      "hinglishExplanation": "Capacity planning ek continuous loop hai jisme Step 1 se 5 baar-baar repeat hote hain."
    },
    {
      "id": "u3-q7",
      "unitId": 3,
      "topic": "Workload Distribution",
      "difficulty": "Medium",
      "question": "During the 6-step working of Workload Distribution Architecture, what happens in the \"Self-Healing\" step if a backend server crashes?",
      "options": [
        "The Load Balancer stops all user traffic until manual repair",
        "The Hypervisor deletes every user account",
        "The Load Balancer instantly reroutes incoming traffic to healthy servers with zero downtime",
        "The Monitor shuts down the entire data center"
      ],
      "correctIndex": 2,
      "englishExplanation": "Continuous health checks let the Load Balancer detect failed servers and reroute traffic instantly to healthy ones.",
      "hinglishExplanation": "Self-Healing mein agar ek server crash ho jaaye toh Load Balancer turant traffic dusre healthy servers par mod deta hai (zero downtime)."
    },
    {
      "id": "u3-q8",
      "unitId": 3,
      "topic": "Workload Distribution",
      "difficulty": "Medium",
      "question": "Which component in Workload Distribution Architecture catches all incoming user traffic before it reaches backend servers?",
      "options": [
        "Audit Monitor",
        "Load Balancer",
        "Thin-Provisioning Driver",
        "Showback Reporter"
      ],
      "correctIndex": 1,
      "englishExplanation": "The central Load Balancer intercepts traffic first, checks server health/load, and routes requests algorithmically.",
      "hinglishExplanation": "Load Balancer sabse pehle saara incoming traffic catch karke kam busy server par bhejta hai."
    },
    {
      "id": "u3-q9",
      "unitId": 3,
      "topic": "Workload Distribution Mechanisms",
      "difficulty": "Difficult",
      "question": "Which Workload Distribution mechanism specifically isolates cloud consumer network boundaries and tracks legal/regulatory compliance?",
      "options": [
        "Logical Network Perimeter & Audit Monitor",
        "Fixed-Disk Allocation & Cold Migration",
        "Subscription Pricing & Binary Translation",
        "SISD & Magnetic Tape Vault"
      ],
      "correctIndex": 0,
      "englishExplanation": "Logical Network Perimeter isolates network boundaries, while Audit Monitor tracks runtime processing to fulfill legal/regulatory rules.",
      "hinglishExplanation": "Logical Network Perimeter network boundary alag rakhta hai aur Audit Monitor legal/regulatory tracking karta hai."
    },
    {
      "id": "u3-q10",
      "unitId": 3,
      "topic": "Cloud Bursting",
      "difficulty": "Difficult",
      "question": "Which two core mechanisms work together to power Cloud Bursting Architecture?",
      "options": [
        "Automated Scaling Listener and Resource Replication",
        "Thin-provisioning software and Pay-per-use monitor",
        "Native SLA UI and External Usage Portal",
        "Message Broker and Cost Estimator"
      ],
      "correctIndex": 0,
      "englishExplanation": "The Automated Scaling Listener detects local threshold breaches and redirects overflow to standby cloud resources while Resource Replication syncs state/data.",
      "hinglishExplanation": "Cloud Bursting mein Automated Scaling Listener overflow cloud par bhejta hai aur Resource Replication data sync rakhta hai."
    },
    {
      "id": "u3-q11",
      "unitId": 3,
      "topic": "Cloud Bursting",
      "difficulty": "Easy",
      "question": "In Cloud Bursting, what happens when a peak traffic spike ends and demand returns to normal?",
      "options": [
        "The cloud resources are released and workload \"bursts in\" back to on-premise",
        "On-premise servers are permanently destroyed",
        "Public cloud servers run at 100% forever",
        "Users lose access to the app"
      ],
      "correctIndex": 0,
      "englishExplanation": "Once overflow traffic subsides, standby public cloud instances are released (\"bursts in\") so you stop paying for extra capacity.",
      "hinglishExplanation": "Bheed kam hone par extra public cloud servers band ho jaate hain aur kaam wapas on-premise par aa jaata hai (\"Burst In\")."
    },
    {
      "id": "u3-q12",
      "unitId": 3,
      "topic": "Disk Provisioning",
      "difficulty": "Medium",
      "question": "In the Fixed-Disk Allocation example (three 800 GB drives with a 25 GB Windows Server OS), how much storage is the customer billed for?",
      "options": [
        "25 GB",
        "800 GB",
        "2,400 GB",
        "0 GB"
      ],
      "correctIndex": 2,
      "englishExplanation": "Fixed-disk allocation bills based on predetermined allocated capacity (3 x 800 = 2,400 GB), wasting budget on unused space.",
      "hinglishExplanation": "Fixed-Disk mein chahe sirf 25 GB use ho, bill poore allot kiye gaye 2,400 GB (3x800 GB) ka hi aata hai!"
    },
    {
      "id": "u3-q13",
      "unitId": 3,
      "topic": "Elastic Disk Provisioning",
      "difficulty": "Medium",
      "question": "How does Elastic Disk Provisioning prevent consumers from paying for empty unused storage?",
      "options": [
        "By forcing fixed physical hard drives on every VM",
        "By compressing inactive files to offline tape",
        "By pairing hypervisor thin-provisioning software with a granular pay-per-use monitor",
        "By capping all VMs at 25 GB maximum"
      ],
      "correctIndex": 2,
      "englishExplanation": "Thin-provisioning starts disks near zero and grows dynamically; the pay-per-use monitor bills strictly for actual data consumed.",
      "hinglishExplanation": "Elastic Disk Provisioning thin-provisioning aur pay-per-use monitor se sirf asli use kiye gaye GB ka hi bill leta hai."
    },
    {
      "id": "u3-q14",
      "unitId": 3,
      "topic": "SLA Monitoring",
      "difficulty": "Difficult",
      "question": "In the SLA Monitoring Architecture, how do External Administrators and Internal Administrators view SLA compliance and breach reports?",
      "options": [
        "External uses Usage & Administration Portal; Internal uses the Native SLA UI",
        "External uses Native SLA UI; Internal uses Usage & Admin Portal",
        "External reads raw CPU pins; Internal reads browser cookies",
        "Both edit the Polling Agent directly"
      ],
      "correctIndex": 0,
      "englishExplanation": "External cloud admins access reports via the web Usage & Administration Portal; internal admins use the Native SLA UI.",
      "hinglishExplanation": "External admins \"Usage & Administration Portal\" use karte hain aur Internal admins \"Native SLA UI\" dekhte hain."
    },
    {
      "id": "u3-q15",
      "unitId": 3,
      "topic": "SLA Lifecycle",
      "difficulty": "Medium",
      "question": "In the six-stage SLA Lifecycle, which stage immediately follows \"4. Monitor SLA Violation\"?",
      "options": [
        "1. Discover Service Provider",
        "2. Define SLA",
        "3. Establish Agreement",
        "5. Terminate SLA (followed by 6. Enforce Penalties)"
      ],
      "correctIndex": 3,
      "englishExplanation": "The 6 SLA Lifecycle steps are: 1. Discover -> 2. Define -> 3. Establish -> 4. Monitor -> 5. Terminate -> 6. Enforce Penalties.",
      "hinglishExplanation": "SLA Lifecycle ke 6 steps hain: Discover -> Define -> Establish -> Monitor -> Terminate -> Enforce Penalties."
    },
    {
      "id": "u3-q16",
      "unitId": 3,
      "topic": "SLA Basics",
      "difficulty": "Easy",
      "question": "What happens under an SLA if a cloud provider fails to meet guaranteed uptime or response-time targets?",
      "options": [
        "The customer must pay a double fee",
        "The provider must give compensation such as pricing discounts or service credits",
        "Nothing—SLAs never mention remedies",
        "All user files are deleted"
      ],
      "correctIndex": 1,
      "englishExplanation": "SLAs act like insurance contracts—if minimum guarantees are breached, the provider owes service credits or financial penalties.",
      "hinglishExplanation": "Agar provider SLA uptime guarantee todta hai toh use customer ko service credits ya penalty deni padti hai."
    },
    {
      "id": "u3-q17",
      "unitId": 3,
      "topic": "SLA Types",
      "difficulty": "Medium",
      "question": "Which three SLA levels are listed in the Cloud Architecture notes alongside internal OLAs?",
      "options": [
        "Customer-based SLA, Service-based SLA, and Multi-level SLA",
        "RAM-based, CPU-based, and Disk-based SLA",
        "Public, Private, and Hybrid SLA",
        "SISD, SIMD, and MIMD SLA"
      ],
      "correctIndex": 0,
      "englishExplanation": "SLAs are defined at Customer-based, Service-based, and Multi-level tiers (distinct from internal Operating Level Agreements / OLAs).",
      "hinglishExplanation": "SLA ke 3 levels hain: Customer-based SLA, Service-based SLA, aur Multi-level SLA."
    },
    {
      "id": "u3-q18",
      "unitId": 3,
      "topic": "SOA",
      "difficulty": "Medium",
      "question": "Which architectural property defines Service-Oriented Architecture (SOA)?",
      "options": [
        "Tightly coupled monolithic binaries for one OS",
        "Loosely coupled, self-contained, reusable interoperable services accessed via standard interfaces",
        "Hardware-locked appliances requiring manual cabling",
        "Code scripts bypassing SLAs and discovery"
      ],
      "correctIndex": 1,
      "englishExplanation": "SOA builds modular applications from loosely coupled, reusable business services communicating over SOAP/HTTP or JSON/HTTP.",
      "hinglishExplanation": "SOA mein software ko loosely coupled, reusable services ke roop mein banaya jaata hai jo standard protocols se judti hain."
    },
    {
      "id": "u3-q19",
      "unitId": 3,
      "topic": "SOA Benefits",
      "difficulty": "Easy",
      "question": "How does SOA help companies with older legacy mainframe systems?",
      "options": [
        "By forcing them to throw away all legacy business logic",
        "By wrapping legacy functionality in standard web interfaces so new web/mobile apps can reuse it",
        "By converting mainframes into physical routers",
        "By disabling HTTP communication"
      ],
      "correctIndex": 1,
      "englishExplanation": "SOA wraps locked mainframe capabilities in standard interfaces so modern apps reuse proven business logic.",
      "hinglishExplanation": "SOA purane mainframe systems ke features ko standard API/interface se nayi web/mobile apps mein reuse karne deta hai."
    },
    {
      "id": "u3-q20",
      "unitId": 3,
      "topic": "Cloud Economics",
      "difficulty": "Easy",
      "question": "What is Cloud Economics primarily based on?",
      "options": [
        "Buying servers 10 years in advance",
        "Pay-as-you-go pricing where customers pay only for actual usage",
        "Mandatory hardware ownership",
        "Free unlimited compute without billing"
      ],
      "correctIndex": 1,
      "englishExplanation": "Cloud economics centers on pay-as-you-go pricing, reducing capital, maintenance, and administrative costs upfront.",
      "hinglishExplanation": "Cloud Economics pay-as-you-go par chalta hai jisme jitna use karo utna hi pay karna hota hai."
    },
    {
      "id": "u3-q21",
      "unitId": 3,
      "topic": "TCO",
      "difficulty": "Medium",
      "question": "When evaluating Total Cost of Ownership (TCO) for a college online-exam system over 3–5 years, what must you compare?",
      "options": [
        "Only Day-1 server sticker price vs Month-1 cloud bill",
        "Resale value of desks vs SaaS logo colors",
        "Full lifecycle costs (buying + running power/space/staff + maintaining) of on-premise vs cloud",
        "Developer salaries vs internet cable prices"
      ],
      "correctIndex": 2,
      "englishExplanation": "TCO includes complete buying, power/space/staffing, and maintenance costs over the system’s 3–5 year lifecycle.",
      "hinglishExplanation": "TCO mein kharidne, chalane (bijli, jagah, staff) aur maintenance ka 3–5 saal ka poora kharcha compare kiya jaata hai."
    },
    {
      "id": "u3-q22",
      "unitId": 3,
      "topic": "Up-Front vs On-Going Costs",
      "difficulty": "Difficult",
      "question": "Under what condition can public cloud become MORE expensive than on-premise infrastructure?",
      "options": [
        "When unoptimized cloud servers run 24x7 for years, accumulating continuous leasing & bandwidth fees",
        "When workloads run only during brief 2-week exam periods",
        "When teams use scheduled auto-shutdown on idle dev VMs",
        "When upfront assessment labor is planned carefully"
      ],
      "correctIndex": 0,
      "englishExplanation": "Cloud has low upfront cost, but ongoing leasing/bandwidth/license costs keep building—exceeding on-premise if left running 24x7 unoptimized.",
      "hinglishExplanation": "Agar bina optimization ke cloud servers 24x7 saalon tak chalte rahein toh lagatar aane wala monthly bill on-premise se zyada ho sakta hai."
    },
    {
      "id": "u3-q23",
      "unitId": 3,
      "topic": "Cost Optimization",
      "difficulty": "Easy",
      "question": "A company finds several unused virtual machines running continuously after migration. What should it do?",
      "options": [
        "Increase server capacity for safety",
        "Implement auto-scaling and scheduled shutdowns for idle machines",
        "Buy extra 3-year Reserved Instances for unused servers",
        "Turn off billing alerts"
      ],
      "correctIndex": 1,
      "englishExplanation": "Policy-based governance uses auto-scaling and scheduled shutdowns to eliminate billing on idle VMs.",
      "hinglishExplanation": "Khali chal rahi VMs par bill bachane ke liye auto-scaling aur scheduled shutdown lagana chahiye."
    },
    {
      "id": "u3-q24",
      "unitId": 3,
      "topic": "Cost Management Framework",
      "difficulty": "Medium",
      "question": "Why does \"Visibility on Cloud Inventory\" rank first in cost management, given that 75% of IT pros lack it?",
      "options": [
        "Without visibility, SLAs cannot be signed",
        "Forgotten or unused resources quietly keep running and inflating monthly bills",
        "Hypervisors need dashboards to boot",
        "Visibility converts Subscription pricing into Per-Unit pricing"
      ],
      "correctIndex": 1,
      "englishExplanation": "For example, a forgotten test VM left running all semester silently drains budget unless dashboards expose inventory.",
      "hinglishExplanation": "75% IT pros ke paas poori visibility nahi hoti, isliye bhuli hui test VMs chupchap poore semester bill badhati rehti hain."
    },
    {
      "id": "u3-q25",
      "unitId": 3,
      "topic": "Budgets & Showback",
      "difficulty": "Medium",
      "question": "What specific role do \"Showback Reports\" play under the Budgets pillar of Cloud Cost Management?",
      "options": [
        "Auto-shutting down classroom ACs",
        "Blocking developers from logging in",
        "Showing each department or team exactly what portion of cloud budget it spent",
        "Predicting prices before launching any server"
      ],
      "correctIndex": 2,
      "englishExplanation": "Showback reports create departmental accountability by showing each team exactly what it spent.",
      "hinglishExplanation": "Showback reports har department/team ko dikhati hain ki unhone kitna cloud budget kharch kiya."
    },
    {
      "id": "u3-q26",
      "unitId": 3,
      "topic": "Controlled Stack Templates",
      "difficulty": "Medium",
      "question": "Which cost-management mechanism enforces standardized, repeatable, role-aligned provisioning?",
      "options": [
        "Consumption alerting",
        "Controlled stack templates",
        "Pricing calculators",
        "Showback reports"
      ],
      "correctIndex": 1,
      "englishExplanation": "Controlled stack templates give ready-made secure setups aligned with user roles and permissions (like reusing one Google Form template).",
      "hinglishExplanation": "Controlled stack templates ready-made secure configurations deti hain jo user roles ke hisab se fast deployment karti hain."
    },
    {
      "id": "u3-q27",
      "unitId": 3,
      "topic": "Cost Control",
      "difficulty": "Easy",
      "question": "How can businesses prevent unexpected cloud cost overruns before the bill grows too big?",
      "options": [
        "Set up budget alerts, automated spike notifications, and spending limits",
        "Disable all auto-scaling features",
        "Double VM sizes as a precaution",
        "Never monitor daily usage"
      ],
      "correctIndex": 0,
      "englishExplanation": "Automated alerts and budget thresholds notify admins immediately when costs spike (like bank SMS alerts).",
      "hinglishExplanation": "Budget alerts aur spending limits lagakar aap bill badhne se pehle hi warning paa sakte ho."
    },
    {
      "id": "u3-q28",
      "unitId": 3,
      "topic": "Pricing Strategies",
      "difficulty": "Difficult",
      "question": "Which trio accurately matches the three Cloud Pricing Strategies with the lecture examples?",
      "options": [
        "Tiered: Amazon EC2; Per-unit: GoGrid (RAM/hr); Subscription: most SaaS products",
        "Tiered: GoGrid; Per-unit: SaaS; Subscription: Amazon EC2",
        "Tiered: SaaS; Per-unit: EC2; Subscription: GoGrid",
        "Tiered: Oracle Calculator; Per-unit: Google Docs; Subscription: EC2"
      ],
      "correctIndex": 0,
      "englishExplanation": "Amazon EC2 uses Tiered pricing (fixed tiers), GoGrid uses Per-unit pricing (RAM/hour), and SaaS products use Subscription pricing.",
      "hinglishExplanation": "Tiered = Amazon EC2, Per-unit = GoGrid (RAM/hr), aur Subscription = zyada tar SaaS apps."
    },
    {
      "id": "u3-q29",
      "unitId": 3,
      "topic": "Cost Estimators",
      "difficulty": "Easy",
      "question": "What are the three steps to use a Cloud Cost Estimator (AWS/GCP/Oracle Calculator)?",
      "options": [
        "Pay upfront -> Launch 100 VMs -> Cancel account",
        "1. Pick a service -> 2. Enter specs/hours -> 3. Read the monthly estimate",
        "1. Write SLA -> 2. Migrate DB -> 3. Enforce penalties",
        "1. Enable MFA -> 2. Take Snapshot -> 3. Delete Bucket"
      ],
      "correctIndex": 1,
      "englishExplanation": "Pick a service (compute/storage), enter your expected quantity/hours/OS, and inspect the predicted monthly bill before buying.",
      "hinglishExplanation": "1. Service chuno, 2. Zarurat ke specs/hours dalo, 3. Monthly bill estimate padho."
    },
    {
      "id": "u3-q30",
      "unitId": 3,
      "topic": "CapEx vs OpEx",
      "difficulty": "Medium",
      "question": "An enterprise worried about huge upfront hardware expenses moves to the cloud. Which financial advantage applies?",
      "options": [
        "Cloud requires zero internet",
        "Cloud eliminates all IT costs permanently",
        "Cloud follows an Operational Expense (OpEx) pay-per-use model with low upfront cost",
        "Cloud demands higher initial hardware investment than on-premise"
      ],
      "correctIndex": 2,
      "englishExplanation": "Cloud converts heavy upfront Capital Expense (CapEx) into flexible pay-as-you-go Operational Expense (OpEx).",
      "hinglishExplanation": "Cloud mein shuru ka bada CapEx kharcha hat kar pay-as-you-go OpEx model milta hai."
    },
    {
      "id": "u3-q31",
      "unitId": 3,
      "topic": "Cloudonomics Law 1",
      "difficulty": "Difficult",
      "question": "According to Law 1 of Cloudonomics (\"Utility services cost less even though they cost more\"), when is cloud cheaper than owning servers?",
      "options": [
        "When demand is 100% flat 24x7x365",
        "When demand is spiky—specifically when Peak-to-Average ratio exceeds the cloud’s price premium",
        "When auto-scaling is disabled forever",
        "When hardware prices are zero"
      ],
      "correctIndex": 1,
      "englishExplanation": "Because idle cloud hours cost ₹0, spiky demand (high peak-to-average ratio) makes cloud cheaper than paying 24x7 for underused hardware.",
      "hinglishExplanation": "Jab demand mein utar-chadhav zyada ho (spiky demand, Peak-to-Average ratio > cloud premium), toh idle time mein ₹0 bill hone se cloud sasta padta hai."
    },
    {
      "id": "u3-q32",
      "unitId": 3,
      "topic": "Cloudonomics Law 2",
      "difficulty": "Easy",
      "question": "Which Law of Cloudonomics explains why Flipkart adds servers dynamically during Big Billion Days instead of relying only on old predictions?",
      "options": [
        "Law 2: On-demand trumps forecasting",
        "Law 6: Superiority in numbers",
        "Law 8: Dispersion is the inverse square of latency",
        "Law 10: An object at rest tends to stay at rest"
      ],
      "correctIndex": 0,
      "englishExplanation": "Law 2 (\"On-demand trumps forecasting\") highlights that forecasts are often wrong, so elastic scaling saves cost and captures sudden sales.",
      "hinglishExplanation": "Law 2 (\"On-demand trumps forecasting\") kehta hai ki predictions aksar galat hoti hain, par on-demand scaling Big Billion Days jaisi bheed sambhal leti hai."
    },
    {
      "id": "u3-q33",
      "unitId": 3,
      "topic": "Cloudonomics Law 3",
      "difficulty": "Difficult",
      "question": "Which Law of Cloudonomics explains why one shared cloud serves both IRCTC’s 10 AM Tatkal peak and Netflix’s nighttime peak with less total hardware?",
      "options": [
        "Law 2: On-demand trumps forecasting",
        "Law 3: The peak of the sum is never greater than the sum of the peaks",
        "Law 5: Average unit costs are reduced",
        "Law 7: Space-time is a continuum"
      ],
      "correctIndex": 1,
      "englishExplanation": "Because different customers peak at different times of day, shared cloud capacity is smaller than adding every company’s isolated peak.",
      "hinglishExplanation": "Law 3 kehta hai ki jab IRCTC subah aur Netflix raat ko peak karta hai, toh dono ek hi shared hardware use kar sakte hain."
    },
    {
      "id": "u3-q34",
      "unitId": 3,
      "topic": "Cloudonomics Law 4 & 5",
      "difficulty": "Medium",
      "question": "Combining many customers smooths demand (Law 4) and spreads fixed costs over huge output (Law 5), achieving:",
      "options": [
        "Lower utilization and higher cost per unit",
        "Higher server utilization and reduced average unit costs (economies of scale)",
        "Slower latency everywhere",
        "Single-tenant isolation only"
      ],
      "correctIndex": 1,
      "englishExplanation": "Law 4 improves utilization via smoother aggregate demand, and Law 5 reduces unit cost through massive economies of scale.",
      "hinglishExplanation": "Aggregate demand smooth hone se utilization badhta hai aur economies of scale se per-unit kharcha kam hota hai."
    },
    {
      "id": "u3-q35",
      "unitId": 3,
      "topic": "Cloudonomics Law 6",
      "difficulty": "Easy",
      "question": "Which Law of Cloudonomics explains why hyperscale cloud providers can absorb massive DDoS attacks better than one small company?",
      "options": [
        "Law 6: Superiority in numbers",
        "Law 1: Utility costs less",
        "Law 7: Space-time continuum",
        "Law 10: Object at rest"
      ],
      "correctIndex": 0,
      "englishExplanation": "Law 6 (\"Superiority in numbers\") states large providers have the scale and defense capacity to withstand volumetric cyberattacks.",
      "hinglishExplanation": "Law 6 (\"Superiority in numbers\") kehta hai ki badi army aur capacity ki wajah se cloud providers DDoS attacks rok lete hain."
    },
    {
      "id": "u3-q36",
      "unitId": 3,
      "topic": "Cloudonomics Law 7",
      "difficulty": "Difficult",
      "question": "A college processes semester results in 1 hour on 100 cloud servers instead of 100 hours on 1 server for roughly the same money. Which Law is this?",
      "options": [
        "Law 4: Aggregate demand is smoother",
        "Law 6: Superiority in numbers",
        "Law 7: Space-time is a continuum",
        "Law 9: Don’t put all your eggs in one basket"
      ],
      "correctIndex": 2,
      "englishExplanation": "Law 7 (\"Space-time is a continuum\") shows cloud lets you trade parallel scale for dramatic speed at roughly equal compute cost.",
      "hinglishExplanation": "Law 7 (\"Space-time is a continuum\"): 1 server x 100 ghante aur 100 servers x 1 ghanta lagbhag same paisa leta hai, par result 100x fast milta hai!"
    },
    {
      "id": "u3-q37",
      "unitId": 3,
      "topic": "Cloudonomics Law 8",
      "difficulty": "Difficult",
      "question": "According to Law 8 (\"Dispersion is the inverse square of latency\"), roughly how many times more locations are needed to cut latency in half?",
      "options": [
        "4 times as many locations",
        "2 times as many",
        "8 times as many",
        "16 times as many"
      ],
      "correctIndex": 0,
      "englishExplanation": "By the inverse square relation (1 / (1/2)^2 = 4), halving latency requires roughly 4x as many distributed server locations.",
      "hinglishExplanation": "Inverse square rule ke hisab se latency aadhi karne ke liye lagbhag 4 guna zyada locations chahiye hoti hain."
    },
    {
      "id": "u3-q38",
      "unitId": 3,
      "topic": "Cloudonomics Law 9",
      "difficulty": "Easy",
      "question": "What does Law 9 of Cloudonomics (\"Don’t put all your eggs in one basket\") recommend?",
      "options": [
        "Keep all backups on one USB drive",
        "Spread workloads across multiple data centers and Regions so failure in one keeps others running",
        "Use only one server with zero backups",
        "Turn off fault tolerance"
      ],
      "correctIndex": 1,
      "englishExplanation": "Distributing workloads across multiple data centers/regions provides resilience and high availability.",
      "hinglishExplanation": "Law 9 kehta hai ki data aur apps ko multiple data centers/regions mein faila kar rakho taaki ek fail ho toh dusra chalta rahe."
    },
    {
      "id": "u3-q39",
      "unitId": 3,
      "topic": "Cloudonomics Law 10",
      "difficulty": "Medium",
      "question": "What economic advantage does Law 10 (\"An object at rest tends to stay at rest\") highlight?",
      "options": [
        "Company data centers stay stuck in old locations, whereas cloud providers pick optimal sites with cheap power and natural cooling (e.g., northern Sweden)",
        "Stopped VMs delete themselves instantly",
        "All servers must sit in warm deserts",
        "Only local offices have fast internet"
      ],
      "correctIndex": 0,
      "englishExplanation": "Legacy data centers rarely move from company headquarters, while cloud providers optimize placement for cheap energy, natural cooling, and fiber.",
      "hinglishExplanation": "Company ke data centers purani jagah atke rehte hain, par cloud providers Sweden jaise thande aur sasti bijli wale places par data centers banate hain."
    },
    {
      "id": "u3-q40",
      "unitId": 3,
      "topic": "Role-Based Access & Governance",
      "difficulty": "Easy",
      "question": "Automatically shutting down lab VMs after college hours to stop waste is an example of which cost management tool?",
      "options": [
        "Policy-Based Governance",
        "Cold Migration",
        "Binary Translation",
        "Tiered Subscription Billing"
      ],
      "correctIndex": 0,
      "englishExplanation": "Policy-based governance enforces automated schedules and limits (like turning off VMs after hours) to control costs.",
      "hinglishExplanation": "College hours ke baad VMs ko apne aap band kar dena Policy-Based Governance ka example hai."
    }
  ],
  "4": [
    {
      "id": "u4-q1",
      "unitId": 4,
      "topic": "AWS Global Infrastructure",
      "difficulty": "Easy",
      "question": "What is an AWS Region?",
      "options": [
        "A single physical server rack",
        "A physical geographical area consisting of two or more isolated Availability Zones",
        "A browser plugin for AWS Console",
        "An individual user’s password policy"
      ],
      "correctIndex": 1,
      "englishExplanation": "An AWS Region is a physical geographical location (e.g., London, Mumbai) containing two or more Availability Zones.",
      "hinglishExplanation": "AWS Region ek bada geographical area hota hai jisme 2 ya zyada Availability Zones hoti hain."
    },
    {
      "id": "u4-q2",
      "unitId": 4,
      "topic": "Cross-Region Replication",
      "difficulty": "Medium",
      "question": "When you store data in a specific AWS Region, does AWS automatically replicate it to other Regions?",
      "options": [
        "Yes, to every Region worldwide automatically",
        "No—Regions are isolated, and cross-Region replication is controlled and configured by you",
        "Yes, every 5 minutes without permission",
        "Only if you use a Type 2 hypervisor"
      ],
      "correctIndex": 1,
      "englishExplanation": "For fault tolerance and data sovereignty, Regions are isolated; you decide and configure whether to replicate data across Regions.",
      "hinglishExplanation": "Nahi! Har Region isolated hota hai; ek Region ka data dusre Region mein bhejna aapki apni choice aur configuration hoti hai."
    },
    {
      "id": "u4-q3",
      "unitId": 4,
      "topic": "Selecting a Region",
      "difficulty": "Medium",
      "question": "Which four factors should you consider when selecting an AWS Region?",
      "options": [
        "Data governance/legal laws, proximity (latency), available services, and cost",
        "Monitor resolution, keyboard layout, mouse DPI, and browser theme",
        "Only the alphabetical order of Region names",
        "CPU brand, fan speed, and cable color"
      ],
      "correctIndex": 0,
      "englishExplanation": "Region choice depends on compliance/data residency laws, proximity to users (latency), whether required services exist there, and Regional pricing.",
      "hinglishExplanation": "Region chunte waqt 4 cheezein dekhte hain: Legal/data rules, users ke paas hona (low latency), services available hain ya nahi, aur Region ka cost."
    },
    {
      "id": "u4-q4",
      "unitId": 4,
      "topic": "Availability Zones",
      "difficulty": "Medium",
      "question": "How are Availability Zones (AZs) inside a single Region designed for fault isolation yet fast replication?",
      "options": [
        "They sit inside the exact same server room sharing one power plug",
        "They are separated by many kilometers (within 100 km) with independent power and high-speed private fiber interconnects",
        "They are placed on different continents",
        "They communicate only via floppy disks"
      ],
      "correctIndex": 1,
      "englishExplanation": "AZs are physically separated (<100 km) with independent power/cooling and connected by low-latency dedicated fiber for synchronous replication.",
      "hinglishExplanation": "Ek Region ki AZs kuch kilometers door (100 km ke andar) alag power ke saath hoti hain aur private fast fiber se judi hoti hain."
    },
    {
      "id": "u4-q5",
      "unitId": 4,
      "topic": "AWS Data Centers",
      "difficulty": "Medium",
      "question": "Approximately how many physical servers does a typical AWS data center contain, and can customers select a specific data center?",
      "options": [
        "10 to 50 servers; customers pick exact room numbers",
        "50,000 to 80,000 servers; customers select Availability Zones, NOT specific data centers",
        "500 servers; selected by MAC address",
        "1 million servers in one room"
      ],
      "correctIndex": 1,
      "englishExplanation": "A typical AWS data center has 50,000–80,000 servers at undisclosed secure locations; an AZ is the most granular level customers specify.",
      "hinglishExplanation": "Ek AWS data center mein 50,000–80,000 servers hote hain aur locations secret hoti hain; customer sirf AZ chunta hai, data center nahi."
    },
    {
      "id": "u4-q6",
      "unitId": 4,
      "topic": "Edge Locations & CloudFront",
      "difficulty": "Easy",
      "question": "Which component of AWS Global Infrastructure does Amazon CloudFront use to ensure low-latency content delivery?",
      "options": [
        "AWS Regions",
        "AWS Edge Locations (Points of Presence)",
        "AWS Availability Zones",
        "Amazon VPC"
      ],
      "correctIndex": 1,
      "englishExplanation": "CloudFront (CDN) and Route 53 route users to the nearest Edge Location to deliver content with minimal latency.",
      "hinglishExplanation": "Amazon CloudFront user ke sabse paas wale AWS Edge Location se data deliver karke latency kam karta hai."
    },
    {
      "id": "u4-q7",
      "unitId": 4,
      "topic": "Regional Edge Caches",
      "difficulty": "Difficult",
      "question": "What is the purpose of Regional Edge Caches inside AWS Points of Presence?",
      "options": [
        "To store infrequently accessed content so CloudFront avoids fetching from the origin server every time",
        "To replace IAM policies",
        "To host Windows RDP desktops",
        "To shut down idle EC2 instances"
      ],
      "correctIndex": 0,
      "englishExplanation": "Regional Edge Caches absorb less frequently accessed content between Edge Locations and origin servers.",
      "hinglishExplanation": "Regional Edge Caches kam access hone wale content ko hold karte hain taaki baar-baar origin server tak na jaana pade."
    },
    {
      "id": "u4-q8",
      "unitId": 4,
      "topic": "AWS Region Enablement",
      "difficulty": "Difficult",
      "question": "What is true about AWS Regions introduced after March 20, 2019 (such as Hong Kong or Bahrain)?",
      "options": [
        "They are permanently blocked for all customers",
        "They are disabled by default and must be enabled in the Console before use",
        "They run only S3 Glacier",
        "They have zero Availability Zones"
      ],
      "correctIndex": 1,
      "englishExplanation": "Regions launched before March 20, 2019 are enabled by default; newer opt-in Regions must be enabled before use.",
      "hinglishExplanation": "20 March 2019 ke baad aaye naye Regions default mein disabled hote hain—use karne se pehle unhe enable karna padta hai."
    },
    {
      "id": "u4-q9",
      "unitId": 4,
      "topic": "AWS Service Categories",
      "difficulty": "Easy",
      "question": "Which AWS service translates human-friendly domain names (like www.example.com) into numeric IP addresses?",
      "options": [
        "Amazon Route 53",
        "Amazon S3",
        "AWS KMS",
        "AWS Shield"
      ],
      "correctIndex": 0,
      "englishExplanation": "Amazon Route 53 is AWS’s scalable cloud Domain Name System (DNS) web service.",
      "hinglishExplanation": "Amazon Route 53 AWS ka scalable DNS service hai jo domain names ko IP addresses mein badalta hai."
    },
    {
      "id": "u4-q10",
      "unitId": 4,
      "topic": "Networking Services",
      "difficulty": "Easy",
      "question": "Which AWS service lets you provision a logically isolated virtual network section in the AWS Cloud?",
      "options": [
        "Amazon VPC",
        "AWS Artifact",
        "Amazon Cognito",
        "AWS Budgets"
      ],
      "correctIndex": 0,
      "englishExplanation": "Amazon Virtual Private Cloud (VPC) gives you a logically isolated virtual network where you launch EC2, RDS, etc.",
      "hinglishExplanation": "Amazon VPC (Virtual Private Cloud) aapko AWS ke andar apna alag isolated network section banane deta hai."
    },
    {
      "id": "u4-q11",
      "unitId": 4,
      "topic": "Networking Services",
      "difficulty": "Medium",
      "question": "Which AWS service establishes a dedicated private physical network link from your corporate data center to AWS?",
      "options": [
        "AWS Direct Connect",
        "Amazon CloudFront",
        "AWS Trusted Advisor",
        "Amazon Redshift"
      ],
      "correctIndex": 0,
      "englishExplanation": "AWS Direct Connect creates a dedicated private connection from your office/datacenter to AWS for higher bandwidth and lower network cost.",
      "hinglishExplanation": "AWS Direct Connect aapke office/data center se AWS tak dedicated private line banata hai."
    },
    {
      "id": "u4-q12",
      "unitId": 4,
      "topic": "Management & Governance",
      "difficulty": "Medium",
      "question": "Which pair correctly distinguishes Amazon CloudWatch from AWS CloudTrail?",
      "options": [
        "CloudWatch monitors resource/app metrics; CloudTrail tracks user activity and API calls",
        "CloudWatch tracks user logins; CloudTrail formats EBS disks",
        "CloudWatch is for DNS; CloudTrail is for DDoS attacks",
        "Both are identical billing calculators"
      ],
      "correctIndex": 0,
      "englishExplanation": "CloudWatch monitors performance metrics and alarms; CloudTrail audits API requests and user activity.",
      "hinglishExplanation": "CloudWatch server ki performance/metrics dekhta hai, jabki CloudTrail account mein user activity aur API calls ka record rakhta hai."
    },
    {
      "id": "u4-q13",
      "unitId": 4,
      "topic": "Management & Governance",
      "difficulty": "Medium",
      "question": "Which AWS service tracks resource inventory and configuration changes over time, and which gives optimization tips?",
      "options": [
        "AWS Config tracks inventory/changes; AWS Trusted Advisor optimizes performance and security",
        "AWS Shield tracks inventory; Amazon Cognito optimizes billing",
        "Route 53 tracks inventory; EBS optimizes DNS",
        "IAM tracks metrics; S3 runs containers"
      ],
      "correctIndex": 0,
      "englishExplanation": "AWS Config records resource inventory/configuration changes, while AWS Trusted Advisor advises on cost, performance, and security.",
      "hinglishExplanation": "AWS Config resource inventory/changes track karta hai aur AWS Trusted Advisor security/performance sudharne ki advice deta hai."
    },
    {
      "id": "u4-q14",
      "unitId": 4,
      "topic": "Cost Management Services",
      "difficulty": "Easy",
      "question": "Which AWS service sends alerts when your cloud spending or usage exceeds (or is forecasted to exceed) your set limit?",
      "options": [
        "AWS Budgets",
        "AWS Artifact",
        "Amazon Aurora",
        "AWS Fargate"
      ],
      "correctIndex": 0,
      "englishExplanation": "AWS Budgets lets you define custom cost/usage budgets and get alerts when thresholds are crossed.",
      "hinglishExplanation": "AWS Budgets aapke set kiye limit se bill upar jaane par alert bhejta hai."
    },
    {
      "id": "u4-q15",
      "unitId": 4,
      "topic": "Security & Compliance",
      "difficulty": "Medium",
      "question": "Which AWS service provides on-demand access to AWS security and compliance reports (SOC, ISO, PCI) and online agreements?",
      "options": [
        "AWS Artifact",
        "AWS CloudFormation",
        "Amazon EFS",
        "AWS Batch"
      ],
      "correctIndex": 0,
      "englishExplanation": "AWS Artifact is the central portal for downloading AWS compliance reports and agreements.",
      "hinglishExplanation": "AWS Artifact par AWS ke security aur compliance reports milte hain."
    },
    {
      "id": "u4-q16",
      "unitId": 4,
      "topic": "AWS Console",
      "difficulty": "Easy",
      "question": "Besides the web-based AWS Management Console, what two other official interfaces manage AWS services?",
      "options": [
        "AWS Command Line Interface (CLI) and AWS SDKs",
        "Only Microsoft Paint and Notepad",
        "Only BIOS and GRUB",
        "Only FTP and Telnet"
      ],
      "correctIndex": 0,
      "englishExplanation": "AWS resources can be managed via the Console (web GUI), AWS CLI (terminal), and AWS SDKs (programmatic APIs).",
      "hinglishExplanation": "AWS Console ke alawa AWS CLI (terminal) aur AWS SDKs (programming code) se bhi manage kar sakte hain."
    },
    {
      "id": "u4-q17",
      "unitId": 4,
      "topic": "Shared Responsibility Model",
      "difficulty": "Easy",
      "question": "In the AWS Shared Responsibility Model, how are responsibilities summarized?",
      "options": [
        "AWS is responsible for Security IN the cloud; Customer for Security OF the cloud",
        "AWS is responsible for Security OF the cloud; Customer is responsible for Security IN the cloud",
        "AWS handles 100% of everything including weak customer passwords",
        "Customer guards AWS physical data center gates"
      ],
      "correctIndex": 1,
      "englishExplanation": "AWS secures the cloud infrastructure (\"Security OF the Cloud\"); customers secure their OS patches, IAM, firewalls, and data (\"Security IN the Cloud\").",
      "hinglishExplanation": "AWS ki zimmedari hai \"Security OF the Cloud\" (infra/hardware), aur customer ki hai \"Security IN the Cloud\" (data, IAM, OS updates)."
    },
    {
      "id": "u4-q18",
      "unitId": 4,
      "topic": "Shared Responsibility Model",
      "difficulty": "Medium",
      "question": "Which of the following is STRICTLY AWS’s responsibility under the Shared Responsibility Model?",
      "options": [
        "Configuring EC2 Security Group ports",
        "Patching the Linux Guest OS inside an EC2 instance",
        "Physical security of data centers, storage decommissioning, and virtualization isolation",
        "Setting strong IAM user passwords"
      ],
      "correctIndex": 2,
      "englishExplanation": "Physical data centers, hardware, storage decommissioning, and virtualization layer belong to AWS (\"Security OF the Cloud\").",
      "hinglishExplanation": "Data center ki physical security, hardware aur virtualization isolation AWS ki zimmedari hai."
    },
    {
      "id": "u4-q19",
      "unitId": 4,
      "topic": "Shared Responsibility Model",
      "difficulty": "Medium",
      "question": "Which of the following is the CUSTOMER’S responsibility when running an Amazon EC2 (IaaS) instance?",
      "options": [
        "Replacing failed physical server fans",
        "Guest OS updates/patches, application security, IAM roles, and Security Group firewall rules",
        "Guarding data center perimeter fences",
        "Installing hypervisor firmware on host racks"
      ],
      "correctIndex": 1,
      "englishExplanation": "For IaaS services like EC2, the customer handles Guest OS patching, firewalls/Security Groups, apps, IAM, and data encryption.",
      "hinglishExplanation": "EC2 (IaaS) par Guest OS patching, firewall/Security Group rules aur app/data security customer ki zimmedari hoti hai."
    },
    {
      "id": "u4-q20",
      "unitId": 4,
      "topic": "Shared Responsibility Across Services",
      "difficulty": "Difficult",
      "question": "How does security responsibility change when moving from EC2 (IaaS) to Amazon RDS or AWS Lambda (PaaS/Managed)?",
      "options": [
        "The customer must also manage physical power generators",
        "AWS takes over OS and database patching, firewall setup, and DR so customer focuses on code/data",
        "Customer loses all control over their own data",
        "MFA stops working"
      ],
      "correctIndex": 1,
      "englishExplanation": "In managed PaaS services like RDS, Lambda, and Beanstalk, AWS manages the OS, DB patching, and underlying infrastructure.",
      "hinglishExplanation": "RDS aur Lambda jaise managed services mein OS aur DB patching bhi AWS khud sambhal leta hai."
    },
    {
      "id": "u4-q21",
      "unitId": 4,
      "topic": "IAM Fundamentals",
      "difficulty": "Easy",
      "question": "What is the cost and geographic scope of AWS Identity and Access Management (IAM)?",
      "options": [
        "Paid per user per hour; Regional only",
        "No-cost (free) AWS account feature; Global across all Regions",
        "Free for 7 days only; single AZ only",
        "Paid per JSON policy line"
      ],
      "correctIndex": 1,
      "englishExplanation": "IAM is a free AWS feature and its configurations are global across all AWS Regions.",
      "hinglishExplanation": "IAM bilkul FREE hai aur Global service hai (sabhi Regions par apply hota hai)."
    },
    {
      "id": "u4-q22",
      "unitId": 4,
      "topic": "IAM Authentication",
      "difficulty": "Medium",
      "question": "Which credentials does an IAM user use for Programmatic Access (AWS CLI and SDKs) versus AWS Management Console access?",
      "options": [
        "Programmatic: Access Key ID + Secret Access Key; Console: 12-digit Account ID/alias + IAM username + password (+ MFA)",
        "Programmatic: Password only; Console: Access Key only",
        "Both use `.rdp` files only",
        "Both require your credit card PIN"
      ],
      "correctIndex": 0,
      "englishExplanation": "CLI/SDK use Access Key ID and Secret Access Key; Console login uses Account ID/alias, IAM username, password, and optional MFA.",
      "hinglishExplanation": "CLI/SDK ke liye Access Key ID + Secret Access Key hoti hai, aur Console ke liye Account ID + Username + Password (+ MFA)."
    },
    {
      "id": "u4-q23",
      "unitId": 4,
      "topic": "IAM Policies",
      "difficulty": "Easy",
      "question": "In what data format are AWS IAM Policies written?",
      "options": [
        "CSV",
        "JSON (JavaScript Object Notation)",
        "Binary EXE",
        "HTML"
      ],
      "correctIndex": 1,
      "englishExplanation": "IAM Policies are structured as JSON documents specifying Version, Statement, Effect (Allow/Deny), Action, and Resource.",
      "hinglishExplanation": "IAM Policies JSON format mein likhi jaati hain."
    },
    {
      "id": "u4-q24",
      "unitId": 4,
      "topic": "IAM Permission Logic",
      "difficulty": "Difficult",
      "question": "When an IAM user has one policy that Explicitly Allows S3 access and another policy that Explicitly Denies S3 access, what is the final result?",
      "options": [
        "Allow, because Allow always wins",
        "Deny, because an Explicit Deny ALWAYS overrides any Allow statement",
        "Read-only access",
        "AWS asks the user to pick one"
      ],
      "correctIndex": 1,
      "englishExplanation": "IAM checks Explicit Deny first -> if found, request is denied regardless of any Explicit Allow.",
      "hinglishExplanation": "Rule yaad rakho: Explicit Deny hamesha jeet-ta hai! Agar kahin bhi Explicit Deny hai toh Allow hone par bhi access Deny hoga."
    },
    {
      "id": "u4-q25",
      "unitId": 4,
      "topic": "IAM Permission Logic",
      "difficulty": "Easy",
      "question": "By default, when you create a brand-new IAM user with NO policies attached, what permissions do they have?",
      "options": [
        "Full Administrator access",
        "All permissions are implicitly denied by default",
        "Read-only S3 access",
        "EC2 launch access only"
      ],
      "correctIndex": 1,
      "englishExplanation": "All permissions start implicitly denied until explicitly allowed (Principle of Least Privilege).",
      "hinglishExplanation": "Naye IAM user ko default mein sab kuch \"Implicitly Denied\" hota hai jab tak aap policy se Allow na karo."
    },
    {
      "id": "u4-q26",
      "unitId": 4,
      "topic": "IAM Groups",
      "difficulty": "Medium",
      "question": "Which statement about AWS IAM Groups is TRUE?",
      "options": [
        "IAM groups can be nested endlessly inside other IAM groups",
        "There is a mandatory default group for every user",
        "IAM groups CANNOT be nested, there is no default group, and a user can belong to multiple groups",
        "IAM groups can contain EC2 instances directly"
      ],
      "correctIndex": 2,
      "englishExplanation": "An IAM group is a flat collection of IAM users (cannot be nested), has no default group, and users can join multiple groups.",
      "hinglishExplanation": "IAM Group mein users hote hain; ek group ke andar dusra group nahi daal sakte (no nesting), koi default group nahi hota, aur 1 user kai groups mein ho sakta hai."
    },
    {
      "id": "u4-q27",
      "unitId": 4,
      "topic": "Resource-Based Policies",
      "difficulty": "Difficult",
      "question": "How does a Resource-based policy differ from an Identity-based policy in IAM?",
      "options": [
        "Resource-based policies are attached directly to a resource (like an S3 bucket) and are inline-only, not managed",
        "Resource-based policies attach only to IAM groups",
        "Identity-based policies cannot attach to IAM roles",
        "Resource-based policies are written in SQL"
      ],
      "correctIndex": 0,
      "englishExplanation": "Identity-based policies attach to users/groups/roles; Resource-based policies attach inline directly to supported resources like S3 buckets.",
      "hinglishExplanation": "Identity-based policy User/Group/Role par lagti hai, jabki Resource-based policy seedha S3 bucket jaise resource par inline lagti hai."
    },
    {
      "id": "u4-q28",
      "unitId": 4,
      "topic": "IAM Roles",
      "difficulty": "Medium",
      "question": "An application on an Amazon EC2 instance needs access to an S3 bucket. What is the secure AWS best-practice solution?",
      "options": [
        "Hardcode your Root password inside the application code",
        "Store an IAM user’s Secret Access Key in a public GitHub repo",
        "Create an IAM Role with S3 permissions and attach it to the EC2 instance (temporary credentials)",
        "Make the S3 bucket public to the whole internet"
      ],
      "correctIndex": 2,
      "englishExplanation": "Attaching an IAM Role (via an instance profile) grants temporary rotating credentials to the EC2 instance safely.",
      "hinglishExplanation": "Best practice hai ek IAM Role banakar EC2 instance par attach karna—isse temporary credentials milte hain aur passwords code mein nahi dalne padte!"
    },
    {
      "id": "u4-q29",
      "unitId": 4,
      "topic": "Root User vs IAM",
      "difficulty": "Medium",
      "question": "Which action can ONLY be performed using the AWS Account Root User?",
      "options": [
        "Launching an EC2 instance",
        "Creating an S3 bucket",
        "Changing the AWS Support plan or restoring an IAM user’s permissions",
        "Attaching a Security Group"
      ],
      "correctIndex": 2,
      "englishExplanation": "Only the Root User can update Root password, change the AWS Support plan, restore IAM admin permissions, or change core account settings.",
      "hinglishExplanation": "Support plan badalna, Root password update karna ya Account settings badalna sirf Root User hi kar sakta hai."
    },
    {
      "id": "u4-q30",
      "unitId": 4,
      "topic": "Securing New AWS Account",
      "difficulty": "Easy",
      "question": "What is the very first step recommended to secure a newly created AWS account?",
      "options": [
        "Share Root User credentials with all team members",
        "Stop using the Root User daily, create an Admin IAM user/group, and delete Root access keys",
        "Disable MFA",
        "Leave CloudTrail turned off"
      ],
      "correctIndex": 1,
      "englishExplanation": "Step 1 is stopping daily Root User usage, creating an admin IAM user, and deleting Root access keys.",
      "hinglishExplanation": "Step 1: Root User ka roz use band karo, IAM Admin user banao aur Root ki access keys delete kar do."
    },
    {
      "id": "u4-q31",
      "unitId": 4,
      "topic": "MFA Options",
      "difficulty": "Easy",
      "question": "Which of the following is an example of a virtual Multi-Factor Authentication (MFA) option for AWS?",
      "options": [
        "Google Authenticator or Authy",
        "Notepad.exe",
        "A normal username",
        "An S3 bucket"
      ],
      "correctIndex": 0,
      "englishExplanation": "AWS MFA supports virtual apps (Google Authenticator, Authy), U2F security keys (YubiKey), and hardware tokens.",
      "hinglishExplanation": "Google Authenticator ya Authy virtual MFA apps hain jo login ke time extra security code deti hain."
    },
    {
      "id": "u4-q32",
      "unitId": 4,
      "topic": "AWS CloudTrail",
      "difficulty": "Medium",
      "question": "How many days of management event history does basic free AWS CloudTrail provide by default, and how do you store logs longer?",
      "options": [
        "7 days; store in EC2 RAM",
        "90 days; create a CloudTrail Trail delivering logs to an S3 bucket",
        "1 day; email logs manually",
        "365 days; store in Route 53"
      ],
      "correctIndex": 1,
      "englishExplanation": "Basic CloudTrail Event History keeps the latest 90 days free; creating a Trail saves logs beyond 90 days into S3.",
      "hinglishExplanation": "CloudTrail free mein pichhle 90 din ki Event History rakhta hai; usse zyada ke liye S3 bucket mein Trail banana padta hai."
    },
    {
      "id": "u4-q33",
      "unitId": 4,
      "topic": "Billing Reports",
      "difficulty": "Easy",
      "question": "Where does AWS deliver the daily/hourly AWS Cost and Usage Report when enabled?",
      "options": [
        "To an Amazon S3 bucket you specify",
        "Via WhatsApp",
        "To a local USB stick",
        "To an EC2 Key Pair"
      ],
      "correctIndex": 0,
      "englishExplanation": "AWS Cost and Usage Reports are delivered to a specified Amazon S3 bucket and updated at least once per day.",
      "hinglishExplanation": "AWS Cost and Usage Report aapke chune hue Amazon S3 bucket mein deliver hota hai."
    },
    {
      "id": "u4-q34",
      "unitId": 4,
      "topic": "AWS Organizations & SCPs",
      "difficulty": "Difficult",
      "question": "What is a critical rule about Service Control Policies (SCPs) in AWS Organizations?",
      "options": [
        "SCPs automatically grant full administrator permissions to every user",
        "SCPs NEVER grant permissions—they only specify the MAXIMUM permissions allowed for an organization/OU/account",
        "SCPs work only for S3 Glacier",
        "SCPs replace IAM policies completely"
      ],
      "correctIndex": 1,
      "englishExplanation": "Effective permissions equal the intersection of what SCPs allow and what IAM grants; SCPs only restrict maximum boundaries.",
      "hinglishExplanation": "SCPs kabhi khud permission nahi dete—woh bas account ki MAXIMUM permission limit set karte hain."
    },
    {
      "id": "u4-q35",
      "unitId": 4,
      "topic": "AWS KMS",
      "difficulty": "Medium",
      "question": "Which AWS service creates and manages encryption keys protected by FIPS 140-2 validated Hardware Security Modules (HSMs)?",
      "options": [
        "AWS Key Management Service (KMS)",
        "Amazon Route 53",
        "AWS Elastic Beanstalk",
        "Amazon CloudFront"
      ],
      "correctIndex": 0,
      "englishExplanation": "AWS KMS manages encryption keys across AWS services using FIPS 140-2 validated HSMs and logs key usage in CloudTrail.",
      "hinglishExplanation": "AWS KMS FIPS 140-2 HSMs ke saath encryption keys banata aur manage karta hai."
    },
    {
      "id": "u4-q36",
      "unitId": 4,
      "topic": "Amazon Cognito",
      "difficulty": "Medium",
      "question": "Which AWS service adds user sign-up, sign-in (including Google, Facebook, SAML 2.0), and access control to your web and mobile apps?",
      "options": [
        "Amazon Cognito",
        "AWS Direct Connect",
        "Amazon EBS",
        "AWS Snowball"
      ],
      "correctIndex": 0,
      "englishExplanation": "Amazon Cognito scales to millions of end-users with social and enterprise (SAML 2.0) identity federation.",
      "hinglishExplanation": "Amazon Cognito aapki web/mobile app ke users ke liye sign-up aur Google/Facebook login add karta hai."
    },
    {
      "id": "u4-q37",
      "unitId": 4,
      "topic": "AWS Shield",
      "difficulty": "Easy",
      "question": "What does AWS Shield protect applications from, and what does AWS Shield Standard cost?",
      "options": [
        "SQL typos; $500/month",
        "Distributed Denial of Service (DDoS) attacks; Shield Standard is enabled at NO additional cost",
        "Hard drive wear; $10/GB",
        "Power outages; requires Dedicated Hosts"
      ],
      "correctIndex": 1,
      "englishExplanation": "AWS Shield is a managed DDoS protection service; Shield Standard is included automatically at no extra cost.",
      "hinglishExplanation": "AWS Shield DDoS attacks se bachata hai aur iska Standard version bilkul FREE aur automatic on rehta hai."
    },
    {
      "id": "u4-q38",
      "unitId": 4,
      "topic": "IAM Best Practices",
      "difficulty": "Easy",
      "question": "What does the \"Principle of Least Privilege\" mean in AWS IAM?",
      "options": [
        "Giving every user AdministratorAccess",
        "Granting users ONLY the minimum permissions needed to perform their job",
        "Sharing one password across the whole class",
        "Deleting all IAM users daily"
      ],
      "correctIndex": 1,
      "englishExplanation": "Least Privilege minimizes blast radius by granting only the exact actions and resources required.",
      "hinglishExplanation": "Least Privilege ka matlab hai har user ko sirf utni hi permission dena jitni uske kaam ke liye zaruri hai."
    },
    {
      "id": "u4-q39",
      "unitId": 4,
      "topic": "AWS Cost Explorer",
      "difficulty": "Easy",
      "question": "Which AWS Cost Management tool gives an interactive visual interface to inspect and understand costs over time?",
      "options": [
        "AWS Cost Explorer",
        "Amazon VPC",
        "AWS Lambda",
        "AWS Shield"
      ],
      "correctIndex": 0,
      "englishExplanation": "AWS Cost Explorer provides charts and graphs to analyze historical and forecasted AWS spend.",
      "hinglishExplanation": "AWS Cost Explorer aapko graph aur charts mein AWS kharcha samajhne mein madad karta hai."
    },
    {
      "id": "u4-q40",
      "unitId": 4,
      "topic": "Elastic Load Balancing",
      "difficulty": "Easy",
      "question": "Which AWS Networking service automatically distributes incoming application traffic across multiple EC2 instances, containers, or Lambda functions?",
      "options": [
        "Elastic Load Balancing (ELB)",
        "AWS Artifact",
        "Amazon S3 Glacier",
        "AWS KMS"
      ],
      "correctIndex": 0,
      "englishExplanation": "Elastic Load Balancing distributes incoming traffic across multiple healthy targets in one or more Availability Zones.",
      "hinglishExplanation": "Elastic Load Balancing aane wale traffic ko multiple EC2s ya containers mein barabar baant deta hai."
    }
  ],
  "5": [
    {
      "id": "u5-q1",
      "unitId": 5,
      "topic": "Cloud Compute Basics",
      "difficulty": "Easy",
      "question": "A startup launching an app next month has a tight budget, wants no server room, and wants to pay only for compute power used. Which approach fits best?",
      "options": [
        "Buy powerful physical servers now",
        "Rent processing power from AWS and pay only for usage",
        "Pay a fixed yearly fee regardless of usage",
        "Build a private server room and hire maintenance staff"
      ],
      "correctIndex": 1,
      "englishExplanation": "Cloud compute rents CPU, memory, and networking on demand with pay-per-usage instead of buying hardware.",
      "hinglishExplanation": "AWS se compute rent par lekar sirf jitna use ho utna pay karna startup ke liye best hai."
    },
    {
      "id": "u5-q2",
      "unitId": 5,
      "topic": "Choosing Compute Service",
      "difficulty": "Medium",
      "question": "A company needs a specific Windows version, OS-level custom software, full server control, and new servers in minutes. Which AWS service fits best?",
      "options": [
        "AWS Lambda",
        "AWS Fargate",
        "Amazon EC2",
        "AWS Batch"
      ],
      "correctIndex": 2,
      "englishExplanation": "Amazon EC2 gives full control over the Windows or Linux Guest OS, boots in minutes, and scales easily.",
      "hinglishExplanation": "Jahan OS par poora control chahiye wahan Amazon EC2 sabse best choice hai."
    },
    {
      "id": "u5-q3",
      "unitId": 5,
      "topic": "AMI (Amazon Machine Image)",
      "difficulty": "Easy",
      "question": "A team wants every new EC2 server to start with the same Amazon Linux OS and pre-installed software. Which Launch Wizard choice provides this template?",
      "options": [
        "Amazon Machine Image (AMI)",
        "Security Group",
        "Key Pair",
        "EBS Volume"
      ],
      "correctIndex": 0,
      "englishExplanation": "An AMI is the reusable template containing the OS and pre-installed software used to launch EC2 instances.",
      "hinglishExplanation": "AMI wo template hai jisme OS aur pre-installed software hota hai."
    },
    {
      "id": "u5-q4",
      "unitId": 5,
      "topic": "Security Groups",
      "difficulty": "Medium",
      "question": "A developer can SSH into her EC2 web server, and the web server software is running, but browsers cannot load the webpage. What is the most likely cause?",
      "options": [
        "Wrong OS in the AMI",
        "Not enough RAM to serve a webpage",
        "Lost key pair file",
        "The Security Group does not allow inbound web traffic on port 80 (HTTP)"
      ],
      "correctIndex": 3,
      "englishExplanation": "SSH works so port 22 is open, but browsers need inbound port 80 (HTTP) or 443 (HTTPS) allowed in the Security Group.",
      "hinglishExplanation": "SSH chal raha hai matlab port 22 open hai, par website browser mein khulne ke liye Security Group mein port 80 allow karna padta hai!"
    },
    {
      "id": "u5-q5",
      "unitId": 5,
      "topic": "EC2 Instance Families",
      "difficulty": "Medium",
      "question": "A media company transcodes thousands of raw videos every night—a heavy CPU-bound task. Which EC2 instance family should they choose?",
      "options": [
        "Memory Optimized (R, X)",
        "Compute Optimized (C)",
        "Storage Optimized (I, D)",
        "General Purpose (T, M)"
      ],
      "correctIndex": 1,
      "englishExplanation": "Compute Optimized (`c4, c5`) instances provide high-performance CPUs ideal for video encoding and heavy calculations.",
      "hinglishExplanation": "Heavy CPU calculation (video encoding) ke liye Compute Optimized (C family) best hoti hai."
    },
    {
      "id": "u5-q6",
      "unitId": 5,
      "topic": "EC2 Instance Families",
      "difficulty": "Medium",
      "question": "An online retailer runs an in-memory database and caching layer requiring huge RAM and moderate CPU. Which EC2 family fits best?",
      "options": [
        "Memory Optimized (R, X, Z)",
        "Compute Optimized (C)",
        "Accelerated Computing (P, G)",
        "General Purpose (T, M)"
      ],
      "correctIndex": 0,
      "englishExplanation": "Memory Optimized (`r4, r5, x1, z1`) instances deliver huge RAM for in-memory databases and caching.",
      "hinglishExplanation": "Zyada RAM aur in-memory database ke liye Memory Optimized (R, X) family chuni jaati hai."
    },
    {
      "id": "u5-q7",
      "unitId": 5,
      "topic": "EC2 Instance Families",
      "difficulty": "Medium",
      "question": "Which pair matches (1) a modest internal HR web portal and (2) GPU-accelerated machine learning training?",
      "options": [
        "Portal: Storage Optimized; ML: General Purpose",
        "Portal: Accelerated Computing; ML: General Purpose",
        "Portal: Memory Optimized; ML: Compute Optimized",
        "Portal: General Purpose (T, M); ML: Accelerated Computing (P, G, F)"
      ],
      "correctIndex": 3,
      "englishExplanation": "General Purpose (`T, M`) balances CPU/RAM for portals; Accelerated Computing (`P, G, F`) supplies GPUs/FPGAs for ML.",
      "hinglishExplanation": "Normal portal ke liye General Purpose (T, M) aur GPU/ML training ke liye Accelerated Computing (P, G) use hoti hai."
    },
    {
      "id": "u5-q8",
      "unitId": 5,
      "topic": "EC2 Naming Convention",
      "difficulty": "Easy",
      "question": "A team upgrades an EC2 instance from `m5.large` to `m5.xlarge`. What changes?",
      "options": [
        "Family changes from General Purpose to Compute Optimized",
        "Generation number changes from 5 to 6",
        "The instance gets double vCPU and memory, and hourly price rises (family & generation stay same)",
        "It gets less memory and costs less"
      ],
      "correctIndex": 2,
      "englishExplanation": "`m` (family) and `5` (generation) stay the same; moving from `large` to `xlarge` increases vCPU, RAM, and price.",
      "hinglishExplanation": "`m5` same rehta hai, bas size `large` se `xlarge` hone par vCPU, RAM aur price badh jaata hai."
    },
    {
      "id": "u5-q9",
      "unitId": 5,
      "topic": "EC2 Pricing Models",
      "difficulty": "Easy",
      "question": "A startup wants to test a new app for 2 weeks with unknown traffic and zero long-term contracts. Which EC2 pricing model fits best?",
      "options": [
        "3-year Reserved Instances",
        "On-Demand Instances",
        "1-year Savings Plans",
        "Dedicated Hosts"
      ],
      "correctIndex": 1,
      "englishExplanation": "On-Demand requires no commitment and is ideal for short-term, spiky, or testing workloads.",
      "hinglishExplanation": "Short testing aur bina kisi contract ke liye On-Demand pricing best hai."
    },
    {
      "id": "u5-q10",
      "unitId": 5,
      "topic": "EC2 Pricing Models",
      "difficulty": "Difficult",
      "question": "A bank’s 24x7 payroll app has steady demand for 3 years, but the team expects to change instance types over time. They prefer a $/hour spend commitment. Which option fits?",
      "options": [
        "Savings Plans",
        "Spot Instances",
        "On-Demand",
        "Standard Reserved Instances"
      ],
      "correctIndex": 0,
      "englishExplanation": "Savings Plans offer 1- or 3-year $/hour spend commitments with flexibility to change instance families/sizes.",
      "hinglishExplanation": "Savings Plans mein aap $/hour spend commit karte ho aur baad mein instance types change karne ki flexibility bhi milti hai."
    },
    {
      "id": "u5-q11",
      "unitId": 5,
      "topic": "Spot Instances",
      "difficulty": "Medium",
      "question": "A nightly weather-analysis job saves checkpoints and can restart safely if interrupted. The team wants the lowest possible cost. Which EC2 model should they pick?",
      "options": [
        "On-Demand",
        "Dedicated Hosts",
        "Spot Instances",
        "Reserved Instances"
      ],
      "correctIndex": 2,
      "englishExplanation": "Spot Instances offer up to ~90% discounts over On-Demand and tolerate 2-minute interruption notices via checkpointing.",
      "hinglishExplanation": "Jo kaam interrupt hone par restart ho sake uske liye Spot Instances up to 90% saste padte hain."
    },
    {
      "id": "u5-q12",
      "unitId": 5,
      "topic": "Dedicated Hosts",
      "difficulty": "Medium",
      "question": "A finance firm needs physical servers NOT shared with other customers for compliance and wants to reuse existing physical server software licenses (BYOL). Which option fits?",
      "options": [
        "Spot Instances",
        "Savings Plans",
        "Standard Reserved Instances",
        "Dedicated Hosts"
      ],
      "correctIndex": 3,
      "englishExplanation": "Dedicated Hosts allocate an entire physical server strictly to your account for compliance and BYOL socket/core licensing.",
      "hinglishExplanation": "Dedicated Host poora physical server sirf aapko deta hai, jo compliance aur BYOL licenses ke liye best hai."
    },
    {
      "id": "u5-q13",
      "unitId": 5,
      "topic": "Auto Scaling",
      "difficulty": "Easy",
      "question": "A college result website sees huge traffic for a few hours on result day and almost none at night. How should it stay responsive without paying for idle servers?",
      "options": [
        "Use Amazon EC2 Auto Scaling to add servers when busy and remove them when quiet",
        "Open extra ports in the Security Group",
        "Buy year-round Reserved Instances sized for peak load",
        "Attach larger EBS volumes"
      ],
      "correctIndex": 0,
      "englishExplanation": "EC2 Auto Scaling dynamically launches instances during spikes and terminates them when traffic drops.",
      "hinglishExplanation": "EC2 Auto Scaling bheed badhne par apne aap servers jodta hai aur raat mein kam hone par hata deta hai."
    },
    {
      "id": "u5-q14",
      "unitId": 5,
      "topic": "EC2 Cost Optimization",
      "difficulty": "Medium",
      "question": "A cost audit finds a large EC2 running at 5% CPU plus idle test instances and unused EBS volumes. What should the team do?",
      "options": [
        "Move everything to Dedicated Hosts",
        "Upgrade the large instance to 2xlarge",
        "Right-size the instance, stop/terminate idle instances, and delete unused volumes/snapshots",
        "Buy 3-year Reserved Instances for idle test servers"
      ],
      "correctIndex": 2,
      "englishExplanation": "Following the 4 Pillars: Right-size underused servers, stop/delete idle instances, and clean up unused EBS volumes/snapshots.",
      "hinglishExplanation": "Right-size karke chhota instance lo, aur bekaar pade test servers/volumes band ya delete kar do."
    },
    {
      "id": "u5-q15",
      "unitId": 5,
      "topic": "AWS Lambda",
      "difficulty": "Easy",
      "question": "An online store wants small code to run for a few seconds automatically whenever a customer uploads a photo, paying zero when no uploads occur. Which service fits?",
      "options": [
        "24x7 Amazon EC2",
        "AWS Elastic Beanstalk",
        "Amazon Lightsail",
        "AWS Lambda"
      ],
      "correctIndex": 3,
      "englishExplanation": "AWS Lambda triggers on S3 upload events, requires no servers, and bills only during execution.",
      "hinglishExplanation": "Event par kuch seconds chalne wale code (jaise photo upload par thumbnail banana) ke liye AWS Lambda best hai."
    },
    {
      "id": "u5-q16",
      "unitId": 5,
      "topic": "Elastic Beanstalk",
      "difficulty": "Medium",
      "question": "A small team uploads web app code and wants AWS to automatically provision servers, load balancer, and scaling. What is the service and trade-off?",
      "options": [
        "Amazon EC2 — least effort",
        "AWS Elastic Beanstalk — less infrastructure work, with less low-level control over AWS settings",
        "AWS Batch — best for web load balancers",
        "Amazon Lightsail — built for massive enterprise clusters"
      ],
      "correctIndex": 1,
      "englishExplanation": "Elastic Beanstalk (PaaS) automates provisioning, ELB, and scaling at zero extra fee, trading off some manual control.",
      "hinglishExplanation": "Elastic Beanstalk code upload par khud servers aur load balancer set kar deta hai, bas low-level control thoda kam rehta hai."
    },
    {
      "id": "u5-q17",
      "unitId": 5,
      "topic": "Amazon Lightsail",
      "difficulty": "Easy",
      "question": "A student wants a simple virtual server for a personal blog/portfolio with predictable fixed monthly pricing. Which AWS service is most suitable?",
      "options": [
        "Amazon Lightsail",
        "AWS Batch",
        "Amazon EKS",
        "EC2 Dedicated Host"
      ],
      "correctIndex": 0,
      "englishExplanation": "Amazon Lightsail provides beginner-friendly VPS instances with simple fixed monthly billing.",
      "hinglishExplanation": "Simple blog ya portfolio ke liye fixed monthly price wala Amazon Lightsail sabse aasan hai."
    },
    {
      "id": "u5-q18",
      "unitId": 5,
      "topic": "AWS Batch vs Lambda",
      "difficulty": "Difficult",
      "question": "A genomics lab runs thousands of 2-hour background batch jobs every night. Why should they use AWS Batch instead of AWS Lambda?",
      "options": [
        "Lambda is only for Windows",
        "Lambda has a hard 15-minute maximum timeout per execution, whereas AWS Batch handles multi-hour queued jobs",
        "AWS Batch is a static website host",
        "Lambda cannot use Python"
      ],
      "correctIndex": 1,
      "englishExplanation": "A single Lambda execution times out at 15 minutes max; AWS Batch orchestrates multi-hour background jobs automatically.",
      "hinglishExplanation": "Lambda ek baar mein max 15 minute tak hi chal sakta hai, isliye 2-ghante wali background jobs ke liye AWS Batch chahiye."
    },
    {
      "id": "u5-q19",
      "unitId": 5,
      "topic": "Containers vs VMs",
      "difficulty": "Easy",
      "question": "An app runs on a laptop but breaks on a test server due to mismatched library versions. The team wants lighter packaging than a full VM per app. What should they use?",
      "options": [
        "Larger EC2 instance",
        "Spot Instances",
        "Separate Security Groups",
        "Containers (e.g., Docker)"
      ],
      "correctIndex": 3,
      "englishExplanation": "Containers bundle the app with all libraries/runtime, share the OS kernel, and run identically across environments.",
      "hinglishExplanation": "Docker Containers app aur libraries ko ek saath pack karke har jagah bilkul same tarike se chalate hain, aur VM se bahut light hote hain."
    },
    {
      "id": "u5-q20",
      "unitId": 5,
      "topic": "AWS Container Pipeline",
      "difficulty": "Difficult",
      "question": "A team needs to store Docker images, deploy/orchestrate containers, and run them WITHOUT managing servers. Which AWS combo fits?",
      "options": [
        "Store in Fargate, deploy with ECR, run on ECS",
        "Store in Amazon ECR, deploy with Amazon ECS, run on AWS Fargate",
        "Store in EKS, deploy with Lambda, run on ECR",
        "Store in ECR, deploy with ECS, run on self-managed EC2"
      ],
      "correctIndex": 1,
      "englishExplanation": "Amazon ECR stores images, Amazon ECS orchestrates containers, and AWS Fargate runs them serverlessly.",
      "hinglishExplanation": "Image store karne ke liye ECR, manage karne ke liye ECS, aur bina server chalane ke liye AWS Fargate!"
    },
    {
      "id": "u5-q21",
      "unitId": 5,
      "topic": "EC2 Storage Options",
      "difficulty": "Medium",
      "question": "What happens to data on an Amazon EC2 Instance Store (ephemeral) volume if the instance stops or fails, versus an Amazon EBS root volume?",
      "options": [
        "Both delete data on stop",
        "Instance Store data is deleted when the instance stops/fails; EBS data persists across stop and start",
        "EBS deletes data on stop; Instance Store persists forever",
        "Only EBS-backed instances cannot be stopped"
      ],
      "correctIndex": 1,
      "englishExplanation": "Only EBS-backed instances can be stopped and restarted with data intact; Instance Store is ephemeral.",
      "hinglishExplanation": "Instance Store temporary hota hai (stop hote hi data udd jaata hai), jabki EBS wala data stop/start ke baad bhi safe rehta hai."
    },
    {
      "id": "u5-q22",
      "unitId": 5,
      "topic": "EC2 User Data",
      "difficulty": "Medium",
      "question": "When does an EC2 \"User Data\" bash script run by default?",
      "options": [
        "Every time you log in via SSH",
        "Only the first time the EC2 instance boots/launches",
        "Every 5 minutes via CloudWatch",
        "Only after the instance is terminated"
      ],
      "correctIndex": 1,
      "englishExplanation": "User data scripts run automatically during first launch to customize the runtime environment and reduce custom AMI maintenance.",
      "hinglishExplanation": "User Data script instance ke pehli baar launch/boot hone par automatic chalti hai."
    },
    {
      "id": "u5-q23",
      "unitId": 5,
      "topic": "EC2 Lifecycle",
      "difficulty": "Medium",
      "question": "In the Amazon EC2 instance lifecycle, which state transition is ONLY possible for instances backed by Amazon EBS?",
      "options": [
        "pending -> running",
        "running -> stopping -> stopped (and Stop-Hibernate)",
        "running -> shutting-down -> terminated",
        "running -> rebooting -> running"
      ],
      "correctIndex": 1,
      "englishExplanation": "Only EBS-backed instances support Stop and Hibernate; Instance Store instances can only be rebooted or terminated.",
      "hinglishExplanation": "Sirf EBS-backed EC2 instances ko hi Stop ya Hibernate kiya ja sakta hai."
    },
    {
      "id": "u5-q24",
      "unitId": 5,
      "topic": "EC2 Networking Features",
      "difficulty": "Difficult",
      "question": "What maximum network speed does the Elastic Network Adapter (ENA) enhanced networking feature support on EC2?",
      "options": [
        "Up to 10 Mbps",
        "Up to 1 Gbps",
        "Up to 100 Gbps",
        "Up to 1 Tbps"
      ],
      "correctIndex": 2,
      "englishExplanation": "ENA supports speeds up to 100 Gbps (while Intel 82599 VF supports up to 10 Gbps).",
      "hinglishExplanation": "Elastic Network Adapter (ENA) 100 Gbps tak ki network speed support karta hai."
    },
    {
      "id": "u5-q25",
      "unitId": 5,
      "topic": "EC2 Key Pairs",
      "difficulty": "Easy",
      "question": "In an EC2 Key Pair, where is the Public Key stored and how is the Private Key (`.pem`) used for Windows vs Linux?",
      "options": [
        "AWS stores public key; you keep private key to SSH into Linux or decrypt Windows Administrator password",
        "AWS keeps private key; you keep public key",
        "Used only for billing alerts",
        "Used to resize EBS disks"
      ],
      "correctIndex": 0,
      "englishExplanation": "AWS stores the public key; you keep the `.pem` private key for Linux SSH or decrypting Windows Admin passwords.",
      "hinglishExplanation": "AWS public key rakhta hai aur aap `.pem` private key se Linux mein SSH ya Windows ka password decrypt karte ho."
    },
    {
      "id": "u5-q26",
      "unitId": 5,
      "topic": "EC2 CloudWatch",
      "difficulty": "Medium",
      "question": "How often does Basic (no extra cost) Amazon CloudWatch monitoring send EC2 metrics, and how long does CloudWatch retain history?",
      "options": [
        "Every 5 minutes; retains 15 months of historical data",
        "Every 1 second; retains 24 hours",
        "Every 1 hour; retains 7 days",
        "Once a month; retains 1 week"
      ],
      "correctIndex": 0,
      "englishExplanation": "Basic CloudWatch sends metrics every 5 minutes at no additional cost (Detailed = every 1 min paid) and retains 15 months of history.",
      "hinglishExplanation": "Basic CloudWatch har 5 minute mein free metrics bhejta hai aur 15 mahine ka record rakhta hai."
    },
    {
      "id": "u5-q27",
      "unitId": 5,
      "topic": "EC2 Tags",
      "difficulty": "Easy",
      "question": "What is an EC2 Tag composed of, and what are its main benefits?",
      "options": [
        "A key and an optional value; used for filtering, automation, cost allocation, and access control",
        "An IP address and port number",
        "A Linux kernel patch",
        "A backup snapshot"
      ],
      "correctIndex": 0,
      "englishExplanation": "Tags attach Key-Value metadata to AWS resources for filtering, cost tracking, automation, and IAM access rules.",
      "hinglishExplanation": "Tags Key-Value labels hote hain jo filtering, automation aur cost tracking mein madad karte hain."
    },
    {
      "id": "u5-q28",
      "unitId": 5,
      "topic": "Spot Interruption Notice",
      "difficulty": "Easy",
      "question": "How much advance warning does AWS give before interrupting/reclaiming an EC2 Spot Instance?",
      "options": [
        "30 days",
        "2 hours",
        "2 minutes",
        "Zero seconds"
      ],
      "correctIndex": 2,
      "englishExplanation": "AWS issues a 2-minute interruption notification before terminating, stopping, or hibernating a Spot Instance.",
      "hinglishExplanation": "Spot Instance wapas lene se pehle AWS 2 minute ka notice deta hai."
    },
    {
      "id": "u5-q29",
      "unitId": 5,
      "topic": "Per-Second Billing",
      "difficulty": "Difficult",
      "question": "For which operating systems is per-second EC2 billing available across On-Demand, Reserved, and Spot Instances?",
      "options": [
        "Only macOS",
        "Amazon Linux and Ubuntu",
        "Only Windows 95",
        "Only IBM AIX"
      ],
      "correctIndex": 1,
      "englishExplanation": "Per-second billing applies to On-Demand, Reserved, and Spot instances running Amazon Linux or Ubuntu.",
      "hinglishExplanation": "Amazon Linux aur Ubuntu par EC2 per-second billing support karta hai."
    },
    {
      "id": "u5-q30",
      "unitId": 5,
      "topic": "4 Pillars of Cost Optimization",
      "difficulty": "Medium",
      "question": "Which set lists the Four Pillars of AWS EC2 Cost Optimization?",
      "options": [
        "Right size, Increase elasticity, Optimal pricing model, Optimize storage choices",
        "Buy Dedicated Hosts, Disable CloudWatch, Never delete snapshots, Pick xlarge",
        "Use Root user, Disable MFA, Open port 22 globally, Skip tags",
        "Only use On-Demand"
      ],
      "correctIndex": 0,
      "englishExplanation": "The 4 pillars are: Right size (\"right size, then reserve\"), Increase elasticity, Optimal pricing model, and Optimize storage choices.",
      "hinglishExplanation": "Cost Optimization ke 4 pillars: Right size, Increase elasticity, Optimal pricing model, aur Optimize storage choices."
    },
    {
      "id": "u5-q31",
      "unitId": 5,
      "topic": "Storage Optimization Pillar",
      "difficulty": "Difficult",
      "question": "Under Pillar 4 (Optimize storage choices), approximately how much does EBS Throughput-Optimized HDD (`st1`) cost compared to default General Purpose SSD (`gp2`)?",
      "options": [
        "Ten times more",
        "Typically half as much (for suitable throughput workloads)",
        "Exact same price",
        "Free forever"
      ],
      "correctIndex": 1,
      "englishExplanation": "Module 6 notes that EBS Throughput-Optimized HDD (`st1`) typically costs half as much as `gp2` SSD when high IOPS aren’t required.",
      "hinglishExplanation": "`st1` (Throughput Optimized HDD) default `gp2` SSD se lagbhag aadhe daam mein aata hai."
    },
    {
      "id": "u5-q32",
      "unitId": 5,
      "topic": "AMI Sources",
      "difficulty": "Medium",
      "question": "Which AMI source contains pre-configured third-party software templates, and which contains templates shared by other users (\"use at your own risk\")?",
      "options": [
        "AWS Marketplace (third-party); Community AMIs (shared by others)",
        "Quick Start (third-party); My AMIs (community)",
        "CloudTrail (third-party); IAM (community)",
        "EFS (third-party); S3 Glacier (community)"
      ],
      "correctIndex": 0,
      "englishExplanation": "AMI choices: Quick Start (AWS), My AMIs (your own), AWS Marketplace (3rd-party vendors), Community AMIs (public users).",
      "hinglishExplanation": "Third-party templates AWS Marketplace mein hote hain aur users ke shared templates Community AMIs mein."
    },
    {
      "id": "u5-q33",
      "unitId": 5,
      "topic": "Lambda Limits",
      "difficulty": "Difficult",
      "question": "What is the maximum memory allocation and maximum execution timeout for a single AWS Lambda function?",
      "options": [
        "512 MB RAM and 30 seconds",
        "10,240 MB RAM and 15 minutes",
        "64 GB RAM and 24 hours",
        "128 MB RAM and 1 minute"
      ],
      "correctIndex": 1,
      "englishExplanation": "Hard limits per individual Lambda function: Max memory = 10,240 MB, Max timeout = 15 minutes.",
      "hinglishExplanation": "Ek Lambda function ki max limit 10,240 MB memory aur 15 minutes timeout hoti hai."
    },
    {
      "id": "u5-q34",
      "unitId": 5,
      "topic": "Lambda Quotas",
      "difficulty": "Difficult",
      "question": "What is the default soft limit for concurrent AWS Lambda executions per Region and unzipped deployment package size?",
      "options": [
        "10 concurrent; 5 MB unzipped",
        "1,000 concurrent executions; 250 MB unzipped (10 GB container image)",
        "100,000 concurrent; 5 TB",
        "1 concurrent; 1 GB"
      ],
      "correctIndex": 1,
      "englishExplanation": "Default soft concurrent execution limit = 1,000 per Region; unzipped deployment package limit = 250 MB (10 GB container).",
      "hinglishExplanation": "Lambda ki soft concurrency limit 1,000 per Region aur unzipped package limit 250 MB hoti hai."
    },
    {
      "id": "u5-q35",
      "unitId": 5,
      "topic": "Lambda Event Sources",
      "difficulty": "Easy",
      "question": "Which of the following AWS services can act as an event source to trigger an AWS Lambda function?",
      "options": [
        "Amazon S3, Amazon DynamoDB, Amazon API Gateway, SNS, SQS, and CloudWatch events",
        "Only physical USB keyboards",
        "Only offline BIOS firmware",
        "Only VMware Workstation NAT"
      ],
      "correctIndex": 0,
      "englishExplanation": "Lambda triggers seamlessly from S3, DynamoDB, API Gateway, SNS, SQS, ALB, CloudWatch schedules, and SDK/CLI.",
      "hinglishExplanation": "S3, DynamoDB, API Gateway, SNS, SQS aur CloudWatch schedule sab Lambda ko trigger kar sakte hain."
    },
    {
      "id": "u5-q36",
      "unitId": 5,
      "topic": "Elastic Beanstalk Pricing",
      "difficulty": "Easy",
      "question": "How much extra fee does AWS charge for the AWS Elastic Beanstalk orchestration service itself?",
      "options": [
        "$50 per deployed file",
        "No additional charge—you pay only for the underlying AWS resources (like EC2/S3) created",
        "$10 per hour",
        "10% of app revenue"
      ],
      "correctIndex": 1,
      "englishExplanation": "Elastic Beanstalk itself is free; you pay only for the EC2 instances, load balancers, and storage it provisions.",
      "hinglishExplanation": "Elastic Beanstalk ka apna koi extra charge nahi hota—sirf neeche chalne wale EC2/resources ka paisa lagta hai."
    },
    {
      "id": "u5-q37",
      "unitId": 5,
      "topic": "Elastic Beanstalk Languages",
      "difficulty": "Medium",
      "question": "Which platforms/languages does AWS Elastic Beanstalk support out of the box?",
      "options": [
        "Only Assembly and COBOL",
        "Java, .NET, PHP, Node.js, Python, Ruby, Go, and Docker",
        "Only HTML without CSS",
        "Only proprietary mainframe JCL"
      ],
      "correctIndex": 1,
      "englishExplanation": "Elastic Beanstalk supports Java, .NET, PHP, Node.js, Python, Ruby, Go, and Docker across Apache, NGINX, Passenger, Puma, and IIS.",
      "hinglishExplanation": "Elastic Beanstalk Java, .NET, PHP, Node.js, Python, Ruby, Go aur Docker sab support karta hai."
    },
    {
      "id": "u5-q38",
      "unitId": 5,
      "topic": "Kubernetes & EKS",
      "difficulty": "Medium",
      "question": "How do Docker and Kubernetes / Amazon EKS complement each other?",
      "options": [
        "Docker packages and runs containers on a host; Kubernetes (and Amazon EKS) orchestrates multiple container nodes at scale",
        "Kubernetes replaces Linux completely",
        "Docker is an SQL database; EKS is an S3 bucket",
        "They cannot work together"
      ],
      "correctIndex": 0,
      "englishExplanation": "Docker runs containers on one host, while Kubernetes/Amazon EKS automates provisioning, networking, load balancing, and scaling across clusters.",
      "hinglishExplanation": "Docker ek machine par containers chalata hai, aur Kubernetes (Amazon EKS) multiple machines ke containers ko scale aur manage karta hai."
    },
    {
      "id": "u5-q39",
      "unitId": 5,
      "topic": "ECS Options",
      "difficulty": "Medium",
      "question": "When creating an Amazon ECS cluster, when should you choose ECS backed by EC2 versus ECS backed by AWS Fargate?",
      "options": [
        "Choose EC2 for granular control over underlying servers/OS; choose Fargate to avoid managing servers completely",
        "Choose Fargate when you want to manually patch Linux kernels",
        "Choose EC2 when you want zero server control",
        "Both require installing VMware Workstation"
      ],
      "correctIndex": 0,
      "englishExplanation": "ECS on EC2 lets you manage underlying EC2 container instances; ECS on Fargate lets AWS manage the compute infrastructure completely.",
      "hinglishExplanation": "Servers par control chahiye toh ECS on EC2 lo; bina server manage kiye containers chalane hain toh ECS on Fargate lo!"
    },
    {
      "id": "u5-q40",
      "unitId": 5,
      "topic": "AMI Cross-Region Copy",
      "difficulty": "Medium",
      "question": "If you create a custom AMI (`MyAMI`) in Region A and want to launch identical instances in Region B, what must you do?",
      "options": [
        "Nothing—AMIs appear in all Regions automatically",
        "Copy the AMI from Region A to Region B",
        "Recreate the OS from scratch with floppy disks",
        "Attach an EBS volume across continents"
      ],
      "correctIndex": 1,
      "englishExplanation": "AMIs are Regional resources; you can copy a custom AMI to any other AWS Region where you want to launch instances.",
      "hinglishExplanation": "AMI ek Region ke andar rehti hai, dusre Region mein use karne ke liye use copy karna padta hai."
    }
  ],
  "6": [
    {
      "id": "u6-q1",
      "unitId": 6,
      "topic": "Block vs Object Storage",
      "difficulty": "Medium",
      "question": "If you want to change just ONE character in a 1 GB file, how do Block Storage (EBS) and Object Storage (S3) behave?",
      "options": [
        "Block updates only the single small block containing that character; Object must update/re-upload the entire 1 GB file",
        "Object updates 1 byte; Block re-uploads 1 GB",
        "Both re-upload 1 GB every time",
        "Neither allows file changes"
      ],
      "correctIndex": 0,
      "englishExplanation": "Block storage modifies only the specific changed block (faster, less bandwidth), whereas object storage replaces the entire object.",
      "hinglishExplanation": "Block storage (EBS) sirf us chhote block ko badalta hai jisme character hai, par Object storage (S3) ko poori 1 GB file update karni padti hai!"
    },
    {
      "id": "u6-q2",
      "unitId": 6,
      "topic": "Amazon EBS Scope",
      "difficulty": "Medium",
      "question": "Which statement accurately describes where an Amazon EBS volume lives and how it attaches?",
      "options": [
        "It spans all Regions globally and attaches to 100 EC2s simultaneously",
        "It is automatically replicated within ONE Availability Zone and attaches to ONE EC2 instance in that same AZ",
        "It can only attach to AWS Lambda",
        "It deletes all data when EC2 is stopped"
      ],
      "correctIndex": 1,
      "englishExplanation": "EBS volumes are AZ-scoped, replicated within that AZ, and mount to one EC2 instance at a time in the same AZ.",
      "hinglishExplanation": "EBS ek AZ ke andar rehta hai aur ek time par same AZ ke ek hi EC2 instance se attach hota hai."
    },
    {
      "id": "u6-q3",
      "unitId": 6,
      "topic": "EBS Volume Types",
      "difficulty": "Difficult",
      "question": "Which Amazon EBS volume types CANNOT be used as the boot volume for an EC2 instance?",
      "options": [
        "General Purpose SSD and Provisioned IOPS SSD",
        "Throughput-Optimized HDD and Cold HDD",
        "Only General Purpose SSD",
        "All EBS volumes can boot EC2"
      ],
      "correctIndex": 1,
      "englishExplanation": "Only SSD-backed EBS volumes (General Purpose & Provisioned IOPS) can serve as EC2 boot volumes; HDD volumes cannot.",
      "hinglishExplanation": "Sirf SSD volumes boot volume ban sakti hain; Throughput-Optimized HDD aur Cold HDD boot volume nahi ban saktin!"
    },
    {
      "id": "u6-q4",
      "unitId": 6,
      "topic": "EBS Volume Specs",
      "difficulty": "Difficult",
      "question": "What is the maximum IOPS/volume for Provisioned IOPS SSD versus General Purpose SSD in the Unit 6 storage table?",
      "options": [
        "Provisioned IOPS: 64,000 IOPS; General Purpose: 16,000 IOPS (both max 16 TiB)",
        "Provisioned IOPS: 500 IOPS; General Purpose: 250 IOPS",
        "Both max 100 IOPS",
        "Provisioned IOPS: 1,000 IOPS; General Purpose: 64,000 IOPS"
      ],
      "correctIndex": 0,
      "englishExplanation": "Provisioned IOPS SSD delivers up to 64,000 IOPS (1,000 MiB/s) vs General Purpose SSD up to 16,000 IOPS (250 MiB/s).",
      "hinglishExplanation": "Provisioned IOPS SSD 64,000 IOPS tak aur General Purpose SSD 16,000 IOPS tak deta hai (dono max 16 TiB)."
    },
    {
      "id": "u6-q5",
      "unitId": 6,
      "topic": "EBS Snapshots",
      "difficulty": "Medium",
      "question": "Where are Amazon EBS snapshots stored, and how do subsequent snapshots work?",
      "options": [
        "Stored in Amazon S3; the first is a baseline snapshot and later snapshots capture only incremental differences",
        "Stored on local laptop hard drives",
        "Every snapshot copies 100% of empty disk space again",
        "Stored in DynamoDB tables"
      ],
      "correctIndex": 0,
      "englishExplanation": "EBS snapshots are incremental backups stored durably in Amazon S3 and can be copied across Regions for DR.",
      "hinglishExplanation": "EBS Snapshots S3 mein save hote hain; pehla baseline full hota hai aur baaki sirf changed data save karte hain."
    },
    {
      "id": "u6-q6",
      "unitId": 6,
      "topic": "EBS Features & Pricing",
      "difficulty": "Easy",
      "question": "How much extra does AWS charge to enable encryption on an Amazon EBS volume?",
      "options": [
        "$10 per GB",
        "No additional cost",
        "Double the EC2 hourly fee",
        "Only available with Cold HDD"
      ],
      "correctIndex": 1,
      "englishExplanation": "Encrypted EBS volumes are available at no additional cost, encrypting data at rest and in transit to the EC2 host.",
      "hinglishExplanation": "EBS encryption lagane ka koi extra charge nahi lagta!"
    },
    {
      "id": "u6-q7",
      "unitId": 6,
      "topic": "Amazon S3 Basics",
      "difficulty": "Easy",
      "question": "What is the maximum size of a single object stored in Amazon S3, and what durability is S3 designed for?",
      "options": [
        "100 GB max; 99% durability",
        "5 TB maximum object size; 11 9s (99.999999999%) durability",
        "40 TB max; 2 9s durability",
        "1 GB max; no redundancy"
      ],
      "correctIndex": 1,
      "englishExplanation": "A single S3 object can be up to 5 TB, and S3 stores data redundantly across >=3 facilities for 11 9s durability.",
      "hinglishExplanation": "Amazon S3 mein ek single file max 5 TB tak ho sakti hai aur S3 11 9s durability deta hai."
    },
    {
      "id": "u6-q8",
      "unitId": 6,
      "topic": "S3 Bucket Naming",
      "difficulty": "Easy",
      "question": "Which rule applies to every Amazon S3 bucket name?",
      "options": [
        "Bucket names must be globally unique across ALL of Amazon S3 and DNS-compliant",
        "Two different AWS accounts can share the exact same S3 bucket name",
        "Names must start with uppercase letters",
        "Names only need to be unique inside your own laptop"
      ],
      "correctIndex": 0,
      "englishExplanation": "Because S3 uses HTTP/HTTPS DNS endpoints, bucket names must be globally unique worldwide.",
      "hinglishExplanation": "Poore world ke sabhi AWS accounts mein har S3 bucket ka naam globally unique aur DNS-compliant hona zaruri hai."
    },
    {
      "id": "u6-q9",
      "unitId": 6,
      "topic": "S3 Storage Classes",
      "difficulty": "Medium",
      "question": "Which S3 storage class automatically monitors access patterns and moves objects untouched for 30 days to a cheaper tier with NO retrieval fees?",
      "options": [
        "S3 Standard",
        "S3 Intelligent-Tiering",
        "S3 One Zone-IA",
        "S3 Glacier Deep Archive"
      ],
      "correctIndex": 1,
      "englishExplanation": "S3 Intelligent-Tiering auto-moves objects after 30 consecutive inactive days to infrequent access for a tiny monitoring fee with zero retrieval fees.",
      "hinglishExplanation": "S3 Intelligent-Tiering 30 din use na hone par files ko khud saste tier mein bhej deta hai aur wapas laane ki koi retrieval fee nahi leta."
    },
    {
      "id": "u6-q10",
      "unitId": 6,
      "topic": "S3 One Zone-IA",
      "difficulty": "Medium",
      "question": "How does S3 One Zone-Infrequent Access differ from S3 Standard-IA?",
      "options": [
        "One Zone-IA stores data in a SINGLE Availability Zone at lower cost (good for recreatable data/secondary backups)",
        "One Zone-IA stores data in 10 Regions automatically",
        "One Zone-IA takes 12 hours to restore",
        "One Zone-IA is only for block boot drives"
      ],
      "correctIndex": 0,
      "englishExplanation": "Other S3 classes store across >=3 AZs/facilities, whereas One Zone-IA stores in 1 AZ at lower cost for easily recreatable data.",
      "hinglishExplanation": "S3 One Zone-IA sirf ek hi Availability Zone mein data rakhta hai, isliye sasta hota hai (recreatable backups ke liye best)."
    },
    {
      "id": "u6-q11",
      "unitId": 6,
      "topic": "S3 Glacier Deep Archive",
      "difficulty": "Medium",
      "question": "Which is the lowest-cost Amazon S3 storage class, designed for 7–10 year regulatory data accessed once or twice a year (restored within 12 hours)?",
      "options": [
        "S3 Standard",
        "S3 Intelligent-Tiering",
        "S3 Glacier Deep Archive",
        "EBS Provisioned IOPS"
      ],
      "correctIndex": 2,
      "englishExplanation": "S3 Glacier Deep Archive is the lowest-cost S3 class for long-term digital preservation and regulatory tape replacement.",
      "hinglishExplanation": "7–10 saal ke compliance data ke liye sabse sasti class S3 Glacier Deep Archive hai (12 ghante mein restore)."
    },
    {
      "id": "u6-q12",
      "unitId": 6,
      "topic": "S3 Pricing",
      "difficulty": "Medium",
      "question": "Which data transfers are FREE in Amazon S3?",
      "options": [
        "Only transfers OUT to another Region",
        "Data transfers IN to Amazon S3, and transfers OUT from S3 to CloudFront or EC2 in the SAME Region",
        "Everything including 100 TB downloads to public internet",
        "Only PUT requests"
      ],
      "correctIndex": 1,
      "englishExplanation": "Transfers IN to S3 are free, as are transfers OUT to CloudFront or EC2 inside the same Region; outbound internet/cross-region transfers incur charges.",
      "hinglishExplanation": "S3 mein data upload karna (Transfer IN) aur same Region ke CloudFront/EC2 ko bhejna bilkul FREE hota hai."
    },
    {
      "id": "u6-q13",
      "unitId": 6,
      "topic": "S3 Lifecycle Policies",
      "difficulty": "Easy",
      "question": "What do Amazon S3 Lifecycle Policies allow you to automate?",
      "options": [
        "Automatically moving or deleting S3 objects based on age (e.g., Standard -> Standard-IA -> Glacier -> Delete)",
        "Formatting EC2 CPUs",
        "Creating IAM passwords",
        "Rebooting Wi-Fi routers"
      ],
      "correctIndex": 0,
      "englishExplanation": "Lifecycle rules automate transitioning aging objects to cheaper storage classes and expiring/deleting old files.",
      "hinglishExplanation": "Lifecycle Policies object ki umar (age) ke hisab se use sasti classes mein shift ya delete kar deti hain."
    },
    {
      "id": "u6-q14",
      "unitId": 6,
      "topic": "S3 Encryption",
      "difficulty": "Difficult",
      "question": "What are the three ways to implement Server-Side Encryption (SSE) in Amazon S3?",
      "options": [
        "SSE-S3 (S3-managed AES-256 keys), SSE-C (Customer-provided keys), and SSE-KMS (AWS KMS keys)",
        "HTTP, FTP, and Telnet",
        "VLAN, VSAN, and NAT",
        "SISD, SIMD, and MIMD"
      ],
      "correctIndex": 0,
      "englishExplanation": "S3 supports SSE-S3 (Amazon S3-managed AES-256 keys), SSE-C (customer-provided keys), and SSE-KMS (AWS KMS CMKs with audit logging).",
      "hinglishExplanation": "S3 mein server-side encryption ke 3 options hain: SSE-S3, SSE-C, aur SSE-KMS."
    },
    {
      "id": "u6-q15",
      "unitId": 6,
      "topic": "Amazon EFS",
      "difficulty": "Easy",
      "question": "Which protocol does Amazon Elastic File System (EFS) use, and how many EC2 instances can mount it concurrently?",
      "options": [
        "NFSv4.0 / 4.1; thousands of Linux EC2 instances across multiple Availability Zones can mount it simultaneously",
        "RDP; only 1 Windows EC2",
        "HTTP only; cannot be mounted as a filesystem",
        "FTP; max 2 instances in 1 AZ"
      ],
      "correctIndex": 0,
      "englishExplanation": "EFS provides a shared elastic NFSv4 file system mountable concurrently by thousands of Linux EC2s across multiple AZs.",
      "hinglishExplanation": "EFS NFSv4 protocol use karta hai aur multiple AZs ke hazaron Linux EC2 instances ek saath ise mount kar sakte hain."
    },
    {
      "id": "u6-q16",
      "unitId": 6,
      "topic": "EFS Architecture",
      "difficulty": "Medium",
      "question": "What subresource must you create inside your VPC subnets so EC2 instances can connect to an Amazon EFS file system?",
      "options": [
        "Mount Targets (recommended 1 per Availability Zone)",
        "Glacier Vaults",
        "Read Replicas",
        "Binary Translators"
      ],
      "correctIndex": 0,
      "englishExplanation": "To access EFS from a VPC, you create Mount Targets in subnets (one per Availability Zone recommended).",
      "hinglishExplanation": "VPC subnets mein EFS access karne ke liye Mount Targets (har AZ mein ek) banane padte hain."
    },
    {
      "id": "u6-q17",
      "unitId": 6,
      "topic": "S3 Glacier Terms",
      "difficulty": "Medium",
      "question": "In Amazon S3 Glacier, what are an \"Archive\", a \"Vault\", and a \"Vault Lock\"?",
      "options": [
        "Archive = stored object (up to 40 TB); Vault = container for archives; Vault Lock = immutable policy enforcing compliance",
        "Archive = VPC; Vault = EC2; Vault Lock = Key Pair",
        "Archive = SQL table; Vault = DynamoDB; Vault Lock = TTL",
        "Archive = 5 TB limit; Vault = CloudFront edge"
      ],
      "correctIndex": 0,
      "englishExplanation": "Archives (up to 40 TB) live inside Vaults; Vault Lock prevents altering/deleting archives to meet regulatory compliance (e.g., SEC Rule 17a-4(f)).",
      "hinglishExplanation": "Glacier mein file ko Archive (40 TB tak), folder ko Vault, aur compliance lock ko Vault Lock kehte hain."
    },
    {
      "id": "u6-q18",
      "unitId": 6,
      "topic": "Glacier Retrieval Times",
      "difficulty": "Medium",
      "question": "What are the three retrieval options and typical durations in Amazon S3 Glacier?",
      "options": [
        "Expedited (1–5 min), Standard (3–5 hrs), Bulk (5–12 hrs)",
        "Instant (1 ms), Fast (10 sec), Slow (1 min)",
        "Hourly (1 hr), Weekly (7 days), Yearly (1 yr)",
        "Only 24 hours fixed"
      ],
      "correctIndex": 0,
      "englishExplanation": "Expedited takes 1–5 min (highest cost), Standard takes 3–5 hours, and Bulk takes 5–12 hours (lowest cost).",
      "hinglishExplanation": "Glacier mein 3 retrieval speeds hain: Expedited (1–5 min), Standard (3–5 ghante), aur Bulk (5–12 ghante)."
    },
    {
      "id": "u6-q19",
      "unitId": 6,
      "topic": "S3 vs Glacier",
      "difficulty": "Difficult",
      "question": "Which comparison between Amazon S3 and Amazon S3 Glacier is TRUE?",
      "options": [
        "S3 max item = 5 TB & optional SSE; Glacier max item = 40 TB & encrypted by default with AES-256",
        "S3 max item = 40 TB; Glacier max item = 5 TB",
        "Glacier has faster millisecond latency than S3",
        "S3 bills only UPLOAD/Retrieval; Glacier bills GET/PUT/COPY"
      ],
      "correctIndex": 0,
      "englishExplanation": "S3 caps items at 5 TB (ms latency, app initiates SSE); Glacier allows 40 TB items (min/hr latency, AES-256 encrypted by default).",
      "hinglishExplanation": "S3 mein max 5 TB aur SSE khud on karna padta hai; Glacier mein max 40 TB aur AES-256 encryption default on rehta hai."
    },
    {
      "id": "u6-q20",
      "unitId": 6,
      "topic": "Storage Selection",
      "difficulty": "Easy",
      "question": "A web app needs shared file storage mounted concurrently by 20 Linux EC2 instances across 3 Availability Zones. Which AWS storage service fits best?",
      "options": [
        "Amazon EBS",
        "Amazon EFS",
        "EC2 Instance Store",
        "Amazon S3 Glacier"
      ],
      "correctIndex": 1,
      "englishExplanation": "EBS only attaches to 1 EC2 in 1 AZ; EFS supports concurrent multi-AZ mounting across thousands of Linux EC2s.",
      "hinglishExplanation": "Alag-alag AZs ke multiple Linux EC2s par ek saath shared folder mount karne ke liye Amazon EFS use hota hai."
    },
    {
      "id": "u6-q21",
      "unitId": 6,
      "topic": "Unmanaged vs Managed Services",
      "difficulty": "Easy",
      "question": "How does running a relational database on Amazon RDS differ from running one inside an Amazon EC2 instance?",
      "options": [
        "On EC2, you manage OS & DB patching and backups; on RDS, AWS automates OS/DB patching, backups, scaling, and HA",
        "On RDS, you must rack physical servers yourself",
        "EC2 databases cannot run SQL",
        "RDS has zero backups"
      ],
      "correctIndex": 0,
      "englishExplanation": "Amazon RDS is a managed service automating hardware, OS/DB installation & patching, backups, and Multi-AZ HA.",
      "hinglishExplanation": "EC2 par DB chalane mein OS update aur backup aapko karna hota hai; RDS mein yeh sab AWS khud manage karta hai."
    },
    {
      "id": "u6-q22",
      "unitId": 6,
      "topic": "Amazon RDS Engines",
      "difficulty": "Medium",
      "question": "Which six relational database engines does Amazon RDS support (as listed in Unit 6)?",
      "options": [
        "MySQL, PostgreSQL, MariaDB, Oracle, Microsoft SQL Server, and IBM DB2",
        "DynamoDB, MongoDB, Redis, Cassandra, Neo4j, and S3",
        "HTML, CSS, JS, Python, Java, and Go",
        "EBS, EFS, Glacier, Redshift, KMS, and Shield"
      ],
      "correctIndex": 0,
      "englishExplanation": "Amazon RDS supports MySQL, IBM DB2, Microsoft SQL Server, PostgreSQL, MariaDB, and Oracle.",
      "hinglishExplanation": "Amazon RDS 6 engines support karta hai: MySQL, PostgreSQL, MariaDB, Oracle, MS SQL Server, aur IBM DB2."
    },
    {
      "id": "u6-q23",
      "unitId": 6,
      "topic": "RDS in a VPC",
      "difficulty": "Medium",
      "question": "Where should an Amazon RDS database instance typically be placed inside a VPC for security?",
      "options": [
        "In a Private Subnet accessible only to authorized application instances (not directly exposed to the public internet)",
        "In an unencrypted public S3 bucket",
        "Directly in a Public Subnet with port 3306 open to `0.0.0.0/0`",
        "Inside an Edge Location"
      ],
      "correctIndex": 0,
      "englishExplanation": "Isolating RDS inside a Private Subnet protects sensitive data from direct internet exposure.",
      "hinglishExplanation": "Security ke liye RDS ko hamesha VPC ke Private Subnet mein rakhte hain taaki internet se seedha koi attack na kar sake."
    },
    {
      "id": "u6-q24",
      "unitId": 6,
      "topic": "RDS Multi-AZ",
      "difficulty": "Difficult",
      "question": "How does an Amazon RDS Multi-AZ deployment provide High Availability and automatic failover?",
      "options": [
        "It asynchronously copies data once per week to another continent",
        "It maintains a standby copy in another AZ via SYNCHRONOUS replication and switches the DNS endpoint automatically if the primary fails",
        "It shuts down the database during maintenance",
        "It stores everything in S3 Glacier"
      ],
      "correctIndex": 1,
      "englishExplanation": "Multi-AZ uses synchronous replication to a standby in another AZ and fails over automatically using the same RDS DNS endpoint.",
      "hinglishExplanation": "Multi-AZ dusre AZ mein ek standby copy synchronous tarike se sync rakhta hai aur fail hone par automatic DNS switch kar deta hai."
    },
    {
      "id": "u6-q25",
      "unitId": 6,
      "topic": "RDS Read Replicas",
      "difficulty": "Difficult",
      "question": "How do Amazon RDS Read Replicas differ from RDS Multi-AZ deployments?",
      "options": [
        "Read Replicas use ASYNCHRONOUS replication to offload heavy read queries (and can be cross-Region); Multi-AZ uses synchronous replication for HA failover",
        "Read Replicas handle writes only",
        "Multi-AZ is used to offload analytics queries across continents",
        "Read Replicas replace backups completely"
      ],
      "correctIndex": 0,
      "englishExplanation": "Read Replicas asynchronously scale read-heavy workloads (even cross-Region) and require manual promotion; Multi-AZ provides automatic HA failover.",
      "hinglishExplanation": "Read Replicas asynchronous hote hain aur read load kam karne ke liye bante hain, jabki Multi-AZ synchronous High Availability failover ke liye hota hai."
    },
    {
      "id": "u6-q26",
      "unitId": 6,
      "topic": "When NOT to Use RDS",
      "difficulty": "Difficult",
      "question": "Which workload should NOT use Amazon RDS (and instead consider DynamoDB or DB on EC2)?",
      "options": [
        "Standard e-commerce orders needing up to 15,000 reads + 15,000 writes/sec",
        "Massive write rates like 150,000 writes/second, horizontal sharding, or deep RDBMS/OS customization",
        "Medium web/mobile relational transactions",
        "Apps needing automated backups"
      ],
      "correctIndex": 1,
      "englishExplanation": "RDS handles up to ~30,000 IOPS on a single worker/shard; 150,000+ writes/sec or sharding fits DynamoDB, while deep RDBMS customization fits EC2.",
      "hinglishExplanation": "Bahut zyada writes (150,000/sec) ya sharding ke liye DynamoDB lo, aur agar OS/DB customize karna ho toh EC2 par DB chalao—RDS nahi."
    },
    {
      "id": "u6-q27",
      "unitId": 6,
      "topic": "RDS Storage Pricing",
      "difficulty": "Medium",
      "question": "How much backup storage is included at NO additional charge for an active Amazon RDS DB instance?",
      "options": [
        "Zero GB",
        "Up to 100% of your provisioned database storage",
        "Only 1 MB",
        "Up to 10 TB regardless of DB size"
      ],
      "correctIndex": 1,
      "englishExplanation": "Active RDS instances get free backup storage equal to 100% of provisioned DB storage; terminated DB backups and extra storage bill per GB-month.",
      "hinglishExplanation": "Active RDS database ke size ke 100% barabar backup storage bilkul FREE milta hai."
    },
    {
      "id": "u6-q28",
      "unitId": 6,
      "topic": "SQL vs NoSQL",
      "difficulty": "Easy",
      "question": "How do Non-Relational (NoSQL) databases differ from Relational (SQL) databases in schema and scaling?",
      "options": [
        "SQL uses fixed schemas & vertical scaling; NoSQL uses dynamic schemas (key-value/document/graph) & scales horizontally",
        "SQL is schemaless; NoSQL requires rigid fixed columns",
        "NoSQL cannot store JSON documents",
        "SQL scales horizontally better than NoSQL automatically"
      ],
      "correctIndex": 0,
      "englishExplanation": "Relational DBs enforce fixed table schemas and scale vertically; NoSQL supports dynamic schemas and horizontal scaling.",
      "hinglishExplanation": "SQL fixed columns aur vertical scaling par chalta hai, jabki NoSQL dynamic schema aur horizontal scaling support karta hai."
    },
    {
      "id": "u6-q29",
      "unitId": 6,
      "topic": "Amazon DynamoDB",
      "difficulty": "Easy",
      "question": "What are the three core components of Amazon DynamoDB, and what latency does it deliver?",
      "options": [
        "Buckets, Objects, Vaults; hours of latency",
        "Tables, Items, and Attributes; consistent single-digit millisecond latency on SSDs",
        "Clusters, Leader Nodes, Cubes; 10-second latency",
        "AMIs, Key Pairs, Security Groups; 5-minute latency"
      ],
      "correctIndex": 1,
      "englishExplanation": "DynamoDB organizes data into Tables, Items, and Attributes on SSDs for single-digit millisecond latency at any scale.",
      "hinglishExplanation": "DynamoDB ke 3 main parts hain: Tables, Items aur Attributes—aur yeh SSD par single-digit millisecond speed deta hai."
    },
    {
      "id": "u6-q30",
      "unitId": 6,
      "topic": "DynamoDB Primary Keys",
      "difficulty": "Medium",
      "question": "What are the two kinds of primary keys supported by Amazon DynamoDB?",
      "options": [
        "Simple Primary Key (Partition Key) and Composite Primary Key (Partition Key + Sort Key)",
        "SSH Key and RDP Key",
        "Public Key and Bucket Policy",
        "Primary Key and Foreign Tape Key"
      ],
      "correctIndex": 0,
      "englishExplanation": "DynamoDB supports a single Partition Key (e.g., `ProductID`) or a Composite Key made of Partition Key + Sort Key (e.g., `Author` + `Title`).",
      "hinglishExplanation": "DynamoDB mein 2 tarah ki Primary Keys hoti hain: Simple (sirf Partition Key) aur Composite (Partition Key + Sort Key)."
    },
    {
      "id": "u6-q31",
      "unitId": 6,
      "topic": "DynamoDB Query vs Scan",
      "difficulty": "Medium",
      "question": "Why is a DynamoDB \"Query\" operation more efficient than a \"Scan\" operation?",
      "options": [
        "Query uses the Primary Key index to jump directly to items, whereas Scan reads through every item in the table",
        "Scan deletes old records first",
        "Query reads every table in the Region",
        "Scan uses SSDs while Query uses tape"
      ],
      "correctIndex": 0,
      "englishExplanation": "Query leverages Primary Key partitioning for fast lookups; Scan inspects every item across the whole table.",
      "hinglishExplanation": "Query Primary Key se seedha sahi data nikalta hai (tez), jabki Scan poori table ko ek-ek karke padhta hai (slow)."
    },
    {
      "id": "u6-q32",
      "unitId": 6,
      "topic": "DynamoDB Features",
      "difficulty": "Medium",
      "question": "Which DynamoDB feature automatically replicates tables across multiple AWS Regions, and which auto-expires old items?",
      "options": [
        "Global Tables (multi-Region replication) and TTL / Time-to-Live (auto-expiry)",
        "Multi-AZ and Vault Lock",
        "Redshift Spectrum and User Data",
        "Mount Targets and Binary Translation"
      ],
      "correctIndex": 0,
      "englishExplanation": "DynamoDB Global Tables replicate across chosen Regions; Time-to-Live (TTL) automatically deletes expired items.",
      "hinglishExplanation": "Global Tables multi-Region replication karti hain aur TTL (Time-to-Live) purane items apne aap delete karta hai."
    },
    {
      "id": "u6-q33",
      "unitId": 6,
      "topic": "Amazon Redshift",
      "difficulty": "Easy",
      "question": "What kind of AWS database service is Amazon Redshift best suited for?",
      "options": [
        "Running petabyte-scale business intelligence (BI) analytics and enterprise data warehousing",
        "Hosting static HTML files",
        "Storing single-user mobile session cookies",
        "Serving as an EC2 boot drive"
      ],
      "correctIndex": 0,
      "englishExplanation": "Amazon Redshift is a fully managed data warehouse optimized for fast analytic queries over petabytes of data.",
      "hinglishExplanation": "Amazon Redshift Petabytes data par tezi se BI analytics aur data warehousing karne ke liye bana hai."
    },
    {
      "id": "u6-q34",
      "unitId": 6,
      "topic": "Redshift Architecture",
      "difficulty": "Difficult",
      "question": "In Amazon Redshift’s Massively Parallel Processing (MPP) architecture, what are the roles of the Leader Node and Compute Nodes?",
      "options": [
        "Leader Node plans queries and aggregates final results; Compute Nodes execute compiled steps in parallel on columnar local disks",
        "Compute Nodes talk directly to end-user browsers; Leader Node sleeps",
        "Leader Node stores only photos; Compute Nodes handle IAM passwords",
        "Both are identical S3 buckets"
      ],
      "correctIndex": 0,
      "englishExplanation": "The Leader Node manages client/BI connections, compiles execution plans, assigns work to Compute Nodes, and aggregates results.",
      "hinglishExplanation": "Leader Node query plan banakar kaam Compute Nodes mein baant deta hai, aur Compute Nodes parallel mein process karke result wapas bhejti hain."
    },
    {
      "id": "u6-q35",
      "unitId": 6,
      "topic": "Redshift Spectrum",
      "difficulty": "Difficult",
      "question": "What does the \"Amazon Redshift Spectrum\" feature allow you to do?",
      "options": [
        "Run analytic SQL queries directly against exabytes of data stored in Amazon S3 without loading it first",
        "Launch Windows RDP desktops",
        "Convert SQL to NoSQL keys",
        "Encrypt EBS boot drives"
      ],
      "correctIndex": 0,
      "englishExplanation": "Redshift Spectrum queries exabytes of data directly inside Amazon S3 using standard SQL.",
      "hinglishExplanation": "Redshift Spectrum ki madad se aap seedha Amazon S3 mein pade exabytes data par bhi SQL analytics query chala sakte ho."
    },
    {
      "id": "u6-q36",
      "unitId": 6,
      "topic": "Amazon Aurora Performance",
      "difficulty": "Medium",
      "question": "Which open-source database engines is Amazon Aurora drop-in compatible with, and how much faster is it?",
      "options": [
        "MongoDB and Redis (2x faster)",
        "MySQL (up to 5x faster) and PostgreSQL (up to 3x faster)",
        "Oracle and DB2 (10x faster)",
        "SQLite only"
      ],
      "correctIndex": 1,
      "englishExplanation": "Amazon Aurora is MySQL-compatible (up to 5x faster) and PostgreSQL-compatible (up to 3x faster).",
      "hinglishExplanation": "Amazon Aurora MySQL se 5x fast aur PostgreSQL se 3x fast hota hai aur unke saath drop-in compatible hai."
    },
    {
      "id": "u6-q37",
      "unitId": 6,
      "topic": "Amazon Aurora Resilience",
      "difficulty": "Difficult",
      "question": "How many Read Replicas can Amazon Aurora support, and why is its crash recovery typically under 60 seconds?",
      "options": [
        "Up to 15 Read Replicas; it performs redo on reads and decouples the buffer cache from the DB process",
        "Only 1 Read Replica; it reboots the whole Region",
        "Up to 2 Read Replicas; it replays 30 days of logs on startup",
        "Zero Read Replicas; uses Cold Migration"
      ],
      "correctIndex": 0,
      "englishExplanation": "Aurora stores copies across multiple AZs with continuous S3 backups, supports up to 15 Read Replicas, and recovers in <60 seconds via read-time redo & separate buffer cache.",
      "hinglishExplanation": "Aurora 15 Read Replicas tak deta hai aur alag buffer cache + read-time redo ki wajah se 60 seconds se kam mein crash recover kar leta hai!"
    },
    {
      "id": "u6-q38",
      "unitId": 6,
      "topic": "Database Migration to Aurora",
      "difficulty": "Easy",
      "question": "Which two AWS tools integrate with Amazon Aurora to help move datasets from existing databases into Aurora?",
      "options": [
        "AWS Database Migration Service (DMS) and AWS Schema Conversion Tool",
        "AWS Shield and Amazon Cognito",
        "Amazon CloudFront and Route 53",
        "AWS Batch and Lightsail"
      ],
      "correctIndex": 0,
      "englishExplanation": "AWS DMS and the AWS Schema Conversion Tool simplify migrating schemas and data into Amazon Aurora.",
      "hinglishExplanation": "Purane database ko Aurora mein lane ke liye AWS DMS aur AWS Schema Conversion Tool use hote hain."
    },
    {
      "id": "u6-q39",
      "unitId": 6,
      "topic": "Redshift Compatibility",
      "difficulty": "Easy",
      "question": "Which standard connectors allow SQL clients and BI tools to connect seamlessly to Amazon Redshift?",
      "options": [
        "JDBC and ODBC connectors",
        "VGA and HDMI",
        "NFSv4 and SMB",
        "SSH and RDP"
      ],
      "correctIndex": 0,
      "englishExplanation": "Redshift supports standard SQL via high-performance Java Database Connectivity (JDBC) and Open Database Connectivity (ODBC) drivers.",
      "hinglishExplanation": "BI tools aur SQL clients Redshift se JDBC aur ODBC connectors ke through judte hain."
    },
    {
      "id": "u6-q40",
      "unitId": 6,
      "topic": "Right Tool for the Job",
      "difficulty": "Easy",
      "question": "Which AWS database matches each need: (A) Fast schemaless NoSQL, (B) Managed enterprise SQL, (C) OS-level DB customization?",
      "options": [
        "(A) DynamoDB, (B) Amazon RDS / Aurora, (C) Database on Amazon EC2",
        "(A) Redshift, (B) DynamoDB, (C) S3 Glacier",
        "(A) RDS, (B) S3, (C) Lambda",
        "(A) EFS, (B) EBS, (C) Route 53"
      ],
      "correctIndex": 0,
      "englishExplanation": "Use DynamoDB for flexible low-latency NoSQL, RDS/Aurora for managed SQL, and DB on EC2 when full OS/RDBMS customization is required.",
      "hinglishExplanation": "NoSQL ke liye DynamoDB, managed SQL ke liye RDS/Aurora, aur full OS customization ke liye EC2 par database!"
    }
  ]
};
window.CSE423_DATA.TOTAL_MCQ_COUNT = 244;
