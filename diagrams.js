window.CSE423_DIAGRAMS = (function () {
  var state = {
    u1Hypervisor: 'type1',
    u1X86: 'hvm',
    u1Flynn: 'SIMD',
    u2Service: 'PaaS',
    u2Step: 1,
    u3ServerDown: false,
    u3DiskGb: 25,
    u3Servers: 100,
    u4Model: 'IaaS',
    u4Deny: false,
    u4Allow: true,
    u5State: 'running',
    u5Family: 't',
    u6Need: 'boot',
    labNet: 'nat',
  };

  var MIGRATION_STEPS = [
    { step: 1, name: 'Assessment', generic: 'Assess app code, design, cost & ROI; select cloud provider.', bank: 'Selected AWS for strict financial compliance & GPU AI power.', hi: 'Kharcha, ROI aur sahi cloud provider (jaise AWS) chuno.' },
    { step: 2, name: 'Isolation', generic: 'Isolate systemic/environmental dependencies inside local data center.', bank: 'Cleaned, formatted, and anonymized sensitive credit card records.', hi: 'Local dependencies alag karo aur sensitive data clean/anonymize karo.' },
    { step: 3, name: 'Mapping', generic: 'Map what stays on-premise vs what moves to cloud & pick storage.', bank: 'Assigned cloud archives for history & fast DBs for live transactions.', hi: 'Decide karo kya local rahega aur kya cloud storage par jayega.' },
    { step: 4, name: 'Re-architect & Deploy', generic: 'Redesign, re-architect & reimplement app components on the cloud.', bank: 'Containerized legacy fraud model onto GPU-enabled virtual machines.', hi: 'App ko re-architect karke cloud VMs/containers par deploy karo.' },
    { step: 5, name: 'Augmentation', generic: 'Leverage native cloud features (auto-scaling, streaming) to upgrade app.', bank: 'Added native cloud data streaming & auto-scaling for shopping peaks.', hi: 'Cloud ke auto-scaling aur live streaming jaise features jodo.' },
    { step: 6, name: 'Testing', generic: 'Run extensive test suites across migrated cloud components.', bank: 'Shadow-tested the new cloud model alongside the old system for accuracy.', hi: 'Purane system ke saath shadow-test karke accuracy verify karo.' },
    { step: 7, name: 'Monitor & Maintain', generic: 'Iterate, optimize mixed results, and continuously monitor cost & speed.', bank: 'Built automated dashboards tracking performance, cost, and AI accuracy.', hi: 'Dashboards lagakar lagatar performance aur cost optimize karo.' },
  ];

  function esc(s) {
    return String(s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function renderUnit1(langMode) {
    var showEn = langMode === 'both' || langMode === 'english';
    var showHi = langMode === 'both' || langMode === 'hinglish';
    var h = state.u1Hypervisor;
    var x = state.u1X86;
    var f = state.u1Flynn;

    return (
      '<div style="display:flex;flex-direction:column;gap:1.25rem;">' +
      // 1.1 Hypervisor
      '<div class="card surf-lavender">' +
        '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0.75rem;margin-bottom:0.9rem;">' +
          '<div><span class="pill surf-lavender tx-lavender" style="border:1px solid var(--pastel-lavender-bd);">Interactive Diagram 1.1</span>' +
          '<h3 class="font-hand" style="font-size:1.6rem;margin:0.25rem 0 0;">Hypervisor Architecture: Type 1 vs Type 2</h3></div>' +
          '<div style="display:flex;gap:0.4rem;">' +
            '<button class="btn ' + (h === 'type1' ? 'btn-primary' : '') + '" data-diag="u1Hypervisor:type1">Type 1 (Bare-Metal)</button>' +
            '<button class="btn ' + (h === 'type2' ? 'btn-primary' : '') + '" data-diag="u1Hypervisor:type2">Type 2 (Hosted)</button>' +
          '</div>' +
        '</div>' +
        '<div class="grid-2" style="align-items:center;">' +
          '<div style="display:flex;flex-direction:column;gap:0.45rem;">' +
            '<div class="grid-3" style="gap:0.4rem;">' +
              ['VM 1 (Ubuntu)', 'VM 2 (Windows)', 'VM 3 (Kali)'].map(function (vm, i) {
                return '<div class="box surf-blue" style="text-align:center;padding:0.55rem;"><div style="font-size:11px;font-weight:800;">App ' + (i + 1) + '</div><div style="font-size:11px;background:var(--bg-paper);border-radius:6px;margin:3px 0;padding:2px;">Guest OS</div><div style="font-size:11px;font-weight:700;">' + vm + '</div></div>';
              }).join('') +
            '</div>' +
            '<div class="box surf-lavender tx-lavender" style="text-align:center;font-weight:800;font-size:0.96rem;">' +
              (h === 'type1' ? 'Type 1 Bare-Metal Hypervisor (VMware ESXi, Hyper-V, KVM, Xen)' : 'Type 2 Hosted Hypervisor (Oracle VirtualBox, VMware Workstation)') +
            '</div>' +
            (h === 'type2' ? '<div class="box surf-peach tx-peach" style="text-align:center;font-weight:800;font-size:0.96rem;">Host Operating System (Windows 11 / macOS / Linux) — Extra Layer!</div>' : '') +
            '<div class="box surf-mint tx-mint" style="text-align:center;font-weight:800;font-size:0.96rem;">Physical Hardware (CPU, RAM, SSD, NIC)</div>' +
          '</div>' +
          '<div class="box surf-alt" style="font-size:1.0rem;">' +
            (h === 'type1'
              ? '<strong class="tx-lavender">Bare-Metal (Type 1)</strong>' +
                (showEn ? '<p style="margin:0.4rem 0 0;">Runs <strong>directly on physical hardware</strong> with NO Host OS in between. Delivers maximum speed &amp; enterprise isolation.</p>' : '') +
                (showHi ? '<p style="margin:0.4rem 0 0;color:var(--text-muted);"><strong>Hinglish:</strong> Seedha hardware par chalta hai (koi Host OS nahi). Data centers aur Cloud mein yahi use hota hai!</p>' : '')
              : '<strong class="tx-peach">Hosted (Type 2)</strong>' +
                (showEn ? '<p style="margin:0.4rem 0 0;">Installed as an app on top of your existing <strong>Host OS</strong>. Easy for students and labs, with slight Host OS overhead.</p>' : '') +
                (showHi ? '<p style="margin:0.4rem 0 0;color:var(--text-muted);"><strong>Hinglish:</strong> Windows/Mac ke andar ek normal software ki tarah chalta hai. Practice labs ke liye best hai!</p>' : '')
            ) +
          '</div>' +
        '</div>' +
      '</div>' +

      // 1.2 x86 Rings
      '<div class="card surf-blue">' +
        '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0.75rem;margin-bottom:0.9rem;">' +
          '<div><span class="pill surf-blue tx-blue" style="border:1px solid var(--pastel-blue-bd);">Interactive Diagram 1.2</span>' +
          '<h3 class="font-hand" style="font-size:1.6rem;margin:0.25rem 0 0;">x86 Privilege Rings &amp; Solving the Ring 0 Conflict</h3></div>' +
          '<div style="display:flex;flex-wrap:wrap;gap:0.35rem;">' +
            '<button class="btn ' + (x === 'full' ? 'btn-blue' : '') + '" data-diag="u1X86:full">Full (Binary Translation)</button>' +
            '<button class="btn ' + (x === 'para' ? 'btn-blue' : '') + '" data-diag="u1X86:para">Paravirtualization (Hypercalls)</button>' +
            '<button class="btn ' + (x === 'hvm' ? 'btn-blue' : '') + '" data-diag="u1X86:hvm">Hardware-Assisted (VT-x/AMD-V)</button>' +
          '</div>' +
        '</div>' +
        '<div class="grid-2" style="align-items:center;">' +
          '<div class="box surf-alt" style="display:flex;flex-direction:column;gap:0.35rem;text-align:center;font-size:0.92rem;font-weight:700;">' +
            '<div class="box" style="padding:0.45rem;background:var(--bg-paper);">Ring 3: User Applications (Browser, Games)</div>' +
            '<div class="box" style="padding:0.35rem;border-style:dashed;color:var(--text-soft);">Ring 2: Device Drivers (Mostly Unused)</div>' +
            '<div class="box ' + (x !== 'hvm' ? 'surf-peach tx-peach' : '') + '" style="padding:0.45rem;">' +
              (x === 'full' ? 'Ring 1: Unmodified Guest OS (Translated)' : x === 'para' ? 'Ring 1: Modified Guest OS (Hypercalls)' : 'Ring 1: Unused in HVM') +
            '</div>' +
            '<div class="box surf-mint tx-mint" style="padding:0.5rem;">' +
              (x === 'hvm' ? 'Ring 0 (0D): Unmodified Guest OS Kernel!' : 'Ring 0: Hypervisor / VMM Controls Hardware') +
            '</div>' +
            (x === 'hvm' ? '<div class="box surf-lavender tx-lavender" style="padding:0.5rem;">Ring -1 (0P Root Mode): VMM / Hypervisor (Intel VT-x / AMD-V)</div>' : '') +
          '</div>' +
          '<div class="box surf-alt" style="font-size:1.0rem;">' +
            (x === 'full'
              ? '<strong class="tx-peach">Full Virtualization (Binary Translation)</strong>' +
                (showEn ? '<p style="margin:0.4rem 0 0;">Guest OS stays unmodified in Ring 1; Hypervisor translates Ring 0 instructions at runtime (cached in RAM). Works on Windows, moderate slowdown.</p>' : '') +
                (showHi ? '<p style="margin:0.4rem 0 0;color:var(--text-muted);"><strong>Hinglish:</strong> Bina Guest OS badle Ring 1 mein chalate hain; Hypervisor live translator ban kar commands translate karta hai.</p>' : '')
              : x === 'para'
              ? '<strong class="tx-peach">Paravirtualization (Hypercalls)</strong>' +
                (showEn ? '<p style="margin:0.4rem 0 0;">Guest OS kernel is modified to send direct <strong>Hypercalls</strong> to the Hypervisor. Faster than Full, but impossible for closed-source Windows.</p>' : '') +
                (showHi ? '<p style="margin:0.4rem 0 0;color:var(--text-muted);"><strong>Hinglish:</strong> Guest OS code edit karke direct Hypercalls bhejte hain—fast hai par Windows mein nahi chalta!</p>' : '')
              : '<strong class="tx-lavender">Hardware-Assisted (Intel VT-x / AMD-V)</strong>' +
                (showEn ? '<p style="margin:0.4rem 0 0;">CPU adds root mode (Ring 0P / -1) for VMM so unmodified Guest OS stays in Ring 0D; privileged ops trap via <strong>VM Exit</strong>. Best performance!</p>' : '') +
                (showHi ? '<p style="margin:0.4rem 0 0;color:var(--text-muted);"><strong>Hinglish:</strong> CPU ne Hypervisor ko Ring -1 de diya! Bina OS badle sabse tez speed milti hai.</p>' : '')
            ) +
          '</div>' +
        '</div>' +
      '</div>' +

      // 1.3 I/O & VLAN/VSAN
      '<div class="grid-2">' +
        '<div class="card surf-mint">' +
          '<span class="pill surf-mint tx-mint" style="border:1px solid var(--pastel-mint-bd);">Diagram 1.3 • I/O &amp; Network</span>' +
          '<h4 class="font-hand" style="font-size:1.35rem;margin:0.3rem 0 0.6rem;">Xen Split Driver vs VMware ESXi Direct</h4>' +
          '<div style="display:flex;flex-direction:column;gap:0.5rem;font-size:0.92rem;">' +
            '<div class="box surf-peach"><strong>Xen (Indirect Split Driver):</strong> VM (Domain U Frontend) ➔ Management OS (Domain 0 Backend) ➔ Physical Hardware</div>' +
            '<div class="box surf-mint"><strong>VMware ESXi (Direct Driver):</strong> VM ➔ Optimized Drivers INSIDE Hypervisor ➔ Hardware (Faster!)</div>' +
            '<div class="box surf-blue"><strong>Network:</strong> Standard uses vSwitch; <strong>SR-IOV</strong> maps VMs directly to physical NIC ports!</div>' +
          '</div>' +
        '</div>' +
        '<div class="card surf-yellow">' +
          '<span class="pill surf-yellow tx-yellow" style="border:1px solid var(--pastel-yellow-bd);">Diagram 1.4 • VLAN &amp; VSAN</span>' +
          '<h4 class="font-hand" style="font-size:1.35rem;margin:0.3rem 0 0.6rem;">Logical Segmentation on Shared Hardware</h4>' +
          '<div class="grid-3" style="gap:0.4rem;text-align:center;font-size:1.0rem;margin-bottom:0.5rem;">' +
            '<div class="box surf-lavender" style="padding:0.5rem;"><strong>Engineering</strong><br>VLAN 10 / VSAN A</div>' +
            '<div class="box surf-blue" style="padding:0.5rem;"><strong>Marketing</strong><br>VLAN 20 / VSAN B</div>' +
            '<div class="box surf-mint" style="padding:0.5rem;"><strong>Accounting</strong><br>VLAN 30 / VSAN C</div>' +
          '</div>' +
          '<div style="font-size:0.92rem;color:var(--text-muted);">• <strong>VLAN:</strong> Isolated broadcast domains on shared switches.<br>• <strong>VSAN:</strong> Isolated storage pools inside one physical SAN.</div>' +
        '</div>' +
      '</div>' +

      // 1.5 Flynn
      '<div class="card surf-pink">' +
        '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0.75rem;margin-bottom:0.9rem;">' +
          '<div><span class="pill surf-pink tx-pink" style="border:1px solid var(--pastel-pink-bd);">Interactive Diagram 1.5</span>' +
          '<h3 class="font-hand" style="font-size:1.6rem;margin:0.25rem 0 0;">Flynn’s Classical Taxonomy Explorer</h3></div>' +
          '<div style="display:flex;gap:0.35rem;">' +
            ['SISD', 'SIMD', 'MISD', 'MIMD'].map(function (m) {
              return '<button class="btn ' + (f === m ? 'btn-pink' : '') + '" data-diag="u1Flynn:' + m + '">' + m + '</button>';
            }).join('') +
          '</div>' +
        '</div>' +
        '<div class="grid-2" style="align-items:center;">' +
          '<div class="box surf-alt font-mono" style="font-size:1.0rem;">' +
            (f === 'SISD' ? '<strong>1 Instruction ➔ 1 CPU ➔ 1 Data</strong><div class="box" style="margin-top:0.4rem;padding:0.45rem;background:var(--bg-paper);">load A; load B; C = A + B; store C</div>' : '') +
            (f === 'SIMD' ? '<strong>1 Same Instruction ➔ P1, P2, Pn ➔ Different Data</strong><div class="grid-3" style="gap:0.35rem;margin-top:0.4rem;"><div class="box surf-blue" style="padding:0.4rem;">P1: C[1]=A[1]*B[1]</div><div class="box surf-blue" style="padding:0.4rem;">P2: C[2]=A[2]*B[2]</div><div class="box surf-blue" style="padding:0.4rem;">Pn: C[n]=A[n]*B[n]</div></div>' : '') +
            (f === 'MISD' ? '<strong>Different Instructions ➔ P1, P2, Pn ➔ 1 Data</strong><div class="grid-3" style="gap:0.35rem;margin-top:0.4rem;"><div class="box surf-peach" style="padding:0.4rem;">P1: C1=A(1)*1</div><div class="box surf-peach" style="padding:0.4rem;">P2: C2=A(1)*2</div><div class="box surf-peach" style="padding:0.4rem;">Pn: Cn=A(1)*n</div></div>' : '') +
            (f === 'MIMD' ? '<strong>Different Instructions ➔ P1, P2, Pn ➔ Different Data</strong><div class="grid-3" style="gap:0.35rem;margin-top:0.4rem;"><div class="box surf-mint" style="padding:0.4rem;">P1: C[1]=A[1]*B[1]</div><div class="box surf-mint" style="padding:0.4rem;">P2: funcD(x,y)</div><div class="box surf-mint" style="padding:0.4rem;">Pn: Loop(1..N)</div></div>' : '') +
          '</div>' +
          '<div style="font-size:1.0rem;">' +
            (f === 'SISD' ? '<strong>Single Instruction, Single Data:</strong> Classic serial non-parallel computer (following one recipe step-by-step).' : '') +
            (f === 'SIMD' ? '<strong>Single Instruction, Multiple Data:</strong> All units run the same instruction on different data—best for GPUs &amp; image processing.' : '') +
            (f === 'MISD' ? '<strong>Multiple Instruction, Single Data:</strong> Multiple units run independent instructions on one signal stream (e.g., frequency filters).' : '') +
            (f === 'MIMD' ? '<strong>Multiple Instruction, Multiple Data:</strong> Modern multi-core CPUs &amp; cloud clusters running independent tasks on separate data.' : '') +
          '</div>' +
        '</div>' +
      '</div>' +
      '</div>'
    );
  }

  function renderUnit2(langMode) {
    var showHi = langMode === 'both' || langMode === 'hinglish';
    var tab = state.u2Service;
    var cur = MIGRATION_STEPS.find(function (s) { return s.step === state.u2Step; }) || MIGRATION_STEPS[0];
    var layers = [
      { name: 'Applications & Data', iaas: 'YOU', paas: 'YOU (Code & Data)', saas: 'PROVIDER (You: Data only)' },
      { name: 'Runtime & Middleware', iaas: 'YOU', paas: 'PROVIDER', saas: 'PROVIDER' },
      { name: 'Operating System', iaas: 'YOU', paas: 'PROVIDER', saas: 'PROVIDER' },
      { name: 'Virtualization & Servers', iaas: 'PROVIDER', paas: 'PROVIDER', saas: 'PROVIDER' },
      { name: 'Storage & Networking', iaas: 'PROVIDER', paas: 'PROVIDER', saas: 'PROVIDER' },
    ];

    return (
      '<div style="display:flex;flex-direction:column;gap:1.25rem;">' +
        '<div class="card surf-blue">' +
          '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0.75rem;margin-bottom:0.9rem;">' +
            '<div><span class="pill surf-blue tx-blue" style="border:1px solid var(--pastel-blue-bd);">Interactive Diagram 2.1</span>' +
            '<h3 class="font-hand" style="font-size:1.6rem;margin:0.25rem 0 0;">IaaS vs PaaS vs SaaS Responsibility Stack</h3></div>' +
            '<div style="display:flex;gap:0.35rem;">' +
              ['IaaS', 'PaaS', 'SaaS'].map(function (t) {
                return '<button class="btn ' + (tab === t ? 'btn-blue' : '') + '" data-diag="u2Service:' + t + '">' + t + '</button>';
              }).join('') +
            '</div>' +
          '</div>' +
          '<div class="grid-2" style="align-items:center;">' +
            '<div style="display:flex;flex-direction:column;gap:0.35rem;font-size:0.92rem;font-weight:700;">' +
              layers.map(function (l) {
                var owner = tab === 'IaaS' ? l.iaas : tab === 'PaaS' ? l.paas : l.saas;
                var isYou = owner.indexOf('YOU') === 0;
                return '<div class="box ' + (isYou ? 'surf-blue tx-blue' : 'surf-alt') + '" style="padding:0.45rem 0.75rem;display:flex;justify-content:space-between;align-items:center;"><span>' + l.name + '</span><span style="background:var(--bg-paper);padding:2px 7px;border-radius:6px;font-size:11px;">' + owner + '</span></div>';
              }).join('') +
            '</div>' +
            '<div class="box surf-alt" style="font-size:1.0rem;">' +
              (tab === 'IaaS' ? '<strong class="tx-blue">IaaS (Amazon EC2) • Leased Car</strong><p style="margin:0.4rem 0 0;">Rent virtual hardware and manage OS, runtime, middleware, and apps yourself.</p>' + (showHi ? '<p style="margin:0.4rem 0 0;color:var(--text-muted);"><strong>Hinglish:</strong> Rent ki car—gadi provider ki, chalani aur OS sambhalna aapka!</p>' : '') : '') +
              (tab === 'PaaS' ? '<strong class="tx-mint">PaaS (Elastic Beanstalk / App Engine) • Taxi/Uber</strong><p style="margin:0.4rem 0 0;">Provider manages OS, runtime &amp; tools; you manage ONLY code &amp; data.</p>' + (showHi ? '<p style="margin:0.4rem 0 0;color:var(--text-muted);"><strong>Hinglish:</strong> Uber jaisa—bas code/destination do, baaki provider sambhalega!</p>' : '') : '') +
              (tab === 'SaaS' ? '<strong class="tx-lavender">SaaS (Gmail / Google Docs) • Public Bus</strong><p style="margin:0.4rem 0 0;">Ready-to-use software over internet; provider handles updates &amp; security.</p>' + (showHi ? '<p style="margin:0.4rem 0 0;color:var(--text-muted);"><strong>Hinglish:</strong> Bus mein travel karne jaisa—seedha app kholo aur use karo!</p>' : '') : '') +
            '</div>' +
          '</div>' +
        '</div>' +

        '<div class="card surf-mint">' +
          '<span class="pill surf-mint tx-mint" style="border:1px solid var(--pastel-mint-bd);">Interactive Flowchart 2.2 • Click Any Step</span>' +
          '<h3 class="font-hand" style="font-size:1.6rem;margin:0.25rem 0 0.75rem;">The Seven-Step Cloud Migration Model (+ Banking Case Study)</h3>' +
          '<div style="display:flex;flex-wrap:wrap;gap:0.4rem;margin-bottom:0.85rem;">' +
            MIGRATION_STEPS.map(function (s) {
              return '<button class="btn ' + (state.u2Step === s.step ? 'btn-mint' : '') + '" data-diag="u2Step:' + s.step + '">' + s.step + '. ' + s.name + '</button>';
            }).join('') +
          '</div>' +
          '<div class="box surf-mint" style="font-size:1.0rem;">' +
            '<strong class="tx-mint" style="font-size:1rem;">Step ' + cur.step + ': ' + cur.name + '</strong>' +
            '<p style="margin:0.35rem 0 0;"><strong>What happens:</strong> ' + cur.generic + '</p>' +
            '<p style="margin:0.35rem 0 0;"><strong>Banking Fraud ML Case Study:</strong> ' + cur.bank + '</p>' +
            (showHi ? '<p style="margin:0.35rem 0 0;color:var(--text-muted);"><strong>Hinglish:</strong> ' + cur.hi + '</p>' : '') +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }

  function renderUnit3(langMode) {
    var showHi = langMode === 'both' || langMode === 'hinglish';
    var down = state.u3ServerDown;
    var used = state.u3DiskGb;
    var pct = Math.round(((2400 - used) / 2400) * 100);
    var srv = state.u3Servers;
    var hrs = (100 / srv).toFixed(1);

    return (
      '<div style="display:flex;flex-direction:column;gap:1.25rem;">' +
        '<div class="card surf-mint">' +
          '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0.75rem;margin-bottom:0.85rem;">' +
            '<div><span class="pill surf-mint tx-mint" style="border:1px solid var(--pastel-mint-bd);">Interactive Simulator 3.1</span>' +
            '<h3 class="font-hand" style="font-size:1.6rem;margin:0.25rem 0 0;">Workload Distribution &amp; Self-Healing Load Balancer</h3></div>' +
            '<button class="btn ' + (down ? 'btn-mint' : 'btn-danger') + '" data-diag="u3ServerDown:' + (!down) + '">' +
              (down ? 'Restore Server B' : 'Simulate Server B Crash') +
            '</button>' +
          '</div>' +
          '<div class="grid-3" style="align-items:center;text-align:center;font-size:0.92rem;font-weight:700;">' +
            '<div class="box surf-blue">Users Sending Requests ➔<div style="font-weight:400;color:var(--text-muted);">Frontend / Browser</div></div>' +
            '<div class="box surf-lavender">Central Load Balancer + Monitors<div style="font-weight:400;color:var(--text-muted);margin-top:3px;">' +
              (down ? 'Health check failed on Server B! Rerouting 100% traffic to A &amp; C (0 downtime!)' : 'Routing traffic evenly across A, B, and C') +
            '</div></div>' +
            '<div style="display:flex;flex-direction:column;gap:0.3rem;">' +
              '<div class="box surf-mint" style="padding:0.45rem;">Server A: HEALTHY (' + (down ? '50%' : '33%') + ')</div>' +
              '<div class="box ' + (down ? 'surf-danger tx-danger' : 'surf-mint') + '" style="padding:0.45rem;' + (down ? 'text-decoration:line-through;' : '') + '">Server B: ' + (down ? 'CRASHED (0%)' : 'HEALTHY (33%)') + '</div>' +
              '<div class="box surf-mint" style="padding:0.45rem;">Server C: HEALTHY (' + (down ? '50%' : '33%') + ')</div>' +
            '</div>' +
          '</div>' +
        '</div>' +

        '<div class="card surf-peach">' +
          '<span class="pill surf-peach tx-peach" style="border:1px solid var(--pastel-peach-bd);">Interactive Calculator 3.2</span>' +
          '<h3 class="font-hand" style="font-size:1.6rem;margin:0.25rem 0 0.75rem;">Fixed-Disk (3 × 800 GB = 2,400 GB) vs Elastic Thin Provisioning</h3>' +
          '<div class="grid-2" style="align-items:center;">' +
            '<div>' +
              '<label style="display:block;font-size:0.98rem;font-weight:700;margin-bottom:0.4rem;">Actual Data Written: <span class="font-mono tx-peach">' + used + ' GB</span> / 2,400 GB</label>' +
              '<input type="range" min="25" max="2400" step="25" value="' + used + '" data-range="u3DiskGb" style="width:100%;cursor:pointer;" />' +
              (showHi ? '<p style="font-size:0.92rem;color:var(--text-muted);margin:0.4rem 0 0;"><strong>Hinglish:</strong> Fixed-Disk poore 2,400 GB ka bill leta hai, par Elastic Thin Provisioning sirf ' + used + ' GB ka!</p>' : '') +
            '</div>' +
            '<div class="grid-2" style="text-align:center;">' +
              '<div class="box surf-danger tx-danger"><div style="font-size:1.0rem;font-weight:700;">Fixed-Disk Billed</div><div class="font-mono" style="font-size:1.45rem;font-weight:800;">2,400 GB</div><div style="font-size:0.98rem;">Waste: ' + (2400 - used) + ' GB</div></div>' +
              '<div class="box surf-mint tx-mint"><div style="font-size:1.0rem;font-weight:700;">Elastic Thin Billed</div><div class="font-mono" style="font-size:1.45rem;font-weight:800;">' + used + ' GB</div><div style="font-size:0.98rem;font-weight:700;">Saved ' + pct + '%!</div></div>' +
            '</div>' +
          '</div>' +
        '</div>' +

        '<div class="card surf-yellow">' +
          '<span class="pill surf-yellow tx-yellow" style="border:1px solid var(--pastel-yellow-bd);">Interactive Law 7 • Space-Time Continuum</span>' +
          '<h4 class="font-hand" style="font-size:1.45rem;margin:0.25rem 0 0.5rem;">1 Server × 100 hrs ≈ 100 Servers × 1 hr</h4>' +
          '<label style="display:block;font-size:0.96rem;font-weight:700;margin-bottom:0.35rem;">Cloud Servers Used for 100 Server-Hour Job: <span class="font-mono">' + srv + ' servers</span></label>' +
          '<input type="range" min="1" max="100" value="' + srv + '" data-range="u3Servers" style="width:100%;cursor:pointer;" />' +
          '<div class="box surf-yellow" style="margin-top:0.5rem;display:flex;justify-content:space-between;font-size:0.96rem;font-weight:700;">' +
            '<span>Completion Time: ' + hrs + ' hours</span><span>Compute Cost: ~100 server-hrs (Same!)</span>' +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }

  function renderUnit4(langMode) {
    var showHi = langMode === 'both' || langMode === 'hinglish';
    var m = state.u4Model;
    var decision = state.u4Deny ? 'DENY (Explicit Deny Always Wins!)' : state.u4Allow ? 'ALLOW' : 'DENY (Implicit Default Deny)';

    return (
      '<div style="display:flex;flex-direction:column;gap:1.25rem;">' +
        '<div class="card surf-peach">' +
          '<span class="pill surf-peach tx-peach" style="border:1px solid var(--pastel-peach-bd);">Diagram 4.1 • AWS Global Infrastructure</span>' +
          '<h3 class="font-hand" style="font-size:1.6rem;margin:0.25rem 0 0.75rem;">Regions, Availability Zones (&lt;100 km), Data Centers &amp; Edge Locations</h3>' +
          '<div class="grid-4" style="font-size:0.92rem;">' +
            '<div class="box surf-peach"><strong class="tx-peach">1. AWS Region</strong><p style="margin:0.3rem 0 0;">Geographical area (<code class="inline-code">eu-west-1</code>, <code class="inline-code">ap-south-1</code>). Isolated unless replicated by you.</p></div>' +
            '<div class="box surf-blue"><strong class="tx-blue">2. Availability Zones</strong><p style="margin:0.3rem 0 0;">2+ isolated clusters (&lt;100 km), separate power &amp; private fiber.</p></div>' +
            '<div class="box surf-mint"><strong class="tx-mint">3. Data Centers</strong><p style="margin:0.3rem 0 0;">50,000–80,000 servers per facility at undisclosed secure locations.</p></div>' +
            '<div class="box surf-lavender"><strong class="tx-lavender">4. Edge Locations</strong><p style="margin:0.3rem 0 0;">Points of Presence + Regional Edge Caches for CloudFront &amp; Route 53.</p></div>' +
          '</div>' +
        '</div>' +

        '<div class="card surf-blue">' +
          '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0.75rem;margin-bottom:0.85rem;">' +
            '<div><span class="pill surf-blue tx-blue" style="border:1px solid var(--pastel-blue-bd);">Interactive Diagram 4.2</span>' +
            '<h3 class="font-hand" style="font-size:1.6rem;margin:0.25rem 0 0;">AWS Shared Responsibility Model</h3></div>' +
            '<div style="display:flex;gap:0.35rem;">' +
              ['IaaS', 'PaaS', 'SaaS'].map(function (t) {
                return '<button class="btn ' + (m === t ? 'btn-blue' : '') + '" data-diag="u4Model:' + t + '">' + t + '</button>';
              }).join('') +
            '</div>' +
          '</div>' +
          '<div class="grid-2" style="font-size:0.96rem;">' +
            '<div class="box surf-blue"><strong class="tx-blue">Customer: Security IN the Cloud</strong><div style="margin-top:0.35rem;">• Data &amp; Encryption • IAM Users, Roles, MFA<br>' +
              (m === 'IaaS' ? '<strong>• Guest OS Patching (EC2) • Security Groups &amp; Firewalls</strong>' : m === 'PaaS' ? '• App Code &amp; Config (RDS / Beanstalk / Lambda)' : '• User access &amp; uploaded data only') +
            '</div></div>' +
            '<div class="box surf-peach"><strong class="tx-peach">AWS: Security OF the Cloud</strong><div style="margin-top:0.35rem;">• Physical Data Centers, Hardware, Regions &amp; AZs<br>• Virtualization &amp; Instance Isolation' +
              (m !== 'IaaS' ? '<br><strong>• OS &amp; Database Patching, Firewall &amp; DR!</strong>' : '') +
            '</div></div>' +
          '</div>' +
        '</div>' +

        '<div class="card surf-lavender">' +
          '<span class="pill surf-lavender tx-lavender" style="border:1px solid var(--pastel-lavender-bd);">Interactive Simulator 4.3 • IAM Permission Logic</span>' +
          '<h3 class="font-hand" style="font-size:1.6rem;margin:0.25rem 0 0.75rem;">Test IAM Policy Evaluation Rules</h3>' +
          '<div class="grid-2" style="align-items:center;font-size:0.98rem;">' +
            '<div style="display:flex;flex-direction:column;gap:0.45rem;">' +
              '<label class="box surf-alt" style="display:flex;align-items:center;gap:0.5rem;cursor:pointer;padding:0.6rem 0.8rem;"><input type="checkbox" ' + (state.u4Deny ? 'checked' : '') + ' data-check="u4Deny"> <span>Policy has <strong>Explicit DENY</strong> for S3</span></label>' +
              '<label class="box surf-alt" style="display:flex;align-items:center;gap:0.5rem;cursor:pointer;padding:0.6rem 0.8rem;"><input type="checkbox" ' + (state.u4Allow ? 'checked' : '') + ' data-check="u4Allow"> <span>Policy has <strong>Explicit ALLOW</strong> for S3</span></label>' +
              (showHi ? '<p style="font-size:0.92rem;color:var(--text-muted);margin:0;"><strong>Hinglish:</strong> Explicit Deny lagte hi Allow bhi kaam nahi karta!</p>' : '') +
            '</div>' +
            '<div class="box box-2 ' + (decision.indexOf('ALLOW') === 0 ? 'surf-mint tx-mint' : 'surf-danger tx-danger') + '" style="text-align:center;font-weight:800;">' +
              '<div style="font-size:11px;text-transform:uppercase;">Final IAM Decision</div>' +
              '<div style="font-size:1.05rem;margin:0.25rem 0;">' + decision + '</div>' +
              '<div style="font-size:11px;font-weight:500;">Order: Explicit Deny ➔ Explicit Allow ➔ Implicit Deny</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }

  function renderUnit5(langMode) {
    var showHi = langMode === 'both' || langMode === 'hinglish';
    var st = state.u5State;
    var fam = state.u5Family;
    var fams = {
      t: { name: 'General Purpose (T, M)', ex: 't3.large / m5.large', specs: 'Balanced vCPU & RAM', use: 'Web portals, dev/test' },
      c: { name: 'Compute Optimized (C)', ex: 'c5.xlarge', specs: 'High-speed CPU ratio', use: 'Video encoding, gaming, HPC' },
      r: { name: 'Memory Optimized (R, X, Z)', ex: 'r5.large', specs: 'Huge RAM capacity', use: 'In-memory DBs, caching' },
      p: { name: 'Accelerated Computing (P, G, F)', ex: 'p3.2xlarge / g4dn', specs: 'GPUs / FPGAs', use: 'ML training, 3D graphics' },
      i: { name: 'Storage Optimized (I, D, H)', ex: 'i3.large / d2', specs: 'High disk I/O', use: 'Distributed file systems' },
    };

    return (
      '<div style="display:flex;flex-direction:column;gap:1.25rem;">' +
        '<div class="card surf-pink">' +
          '<span class="pill surf-pink tx-pink" style="border:1px solid var(--pastel-pink-bd);">Interactive State Machine 5.1</span>' +
          '<h3 class="font-hand" style="font-size:1.6rem;margin:0.25rem 0 0.75rem;">Amazon EC2 Instance Lifecycle</h3>' +
          '<div style="display:flex;flex-wrap:wrap;gap:0.45rem;margin-bottom:0.7rem;">' +
            ['pending', 'running', 'stopped', 'terminated'].map(function (s) {
              return '<div class="box ' + (st === s ? 'btn-pink' : 'surf-alt') + '" style="padding:0.45rem 0.9rem;font-size:1.0rem;font-weight:800;text-transform:uppercase;' + (st !== s ? 'opacity:0.6;' : '') + '">' + s + '</div>';
            }).join('') +
          '</div>' +
          '<div style="display:flex;flex-wrap:wrap;gap:0.45rem;margin-bottom:0.7rem;">' +
            '<button class="btn surf-mint tx-mint" data-diag="u5State:running">Launch / Start / Reboot</button>' +
            '<button class="btn surf-yellow tx-yellow" data-diag="u5State:stopped">Stop / Hibernate (EBS-backed only!)</button>' +
            '<button class="btn surf-danger tx-danger" data-diag="u5State:terminated">Terminate (Permanent Delete)</button>' +
          '</div>' +
          '<div class="box surf-alt" style="font-size:0.96rem;">' +
            (st === 'running' ? 'RUNNING: Compute billing active. Can SSH/RDP, Reboot, Stop (if EBS), or Terminate.' : st === 'stopped' ? 'STOPPED: EBS-backed only! Compute billing stops, EBS storage still bills; data safe.' : 'TERMINATED: Instance permanently shut down &amp; deleted.') +
            (showHi ? '<div style="margin-top:0.25rem;color:var(--text-muted);"><strong>Hinglish:</strong> Sirf EBS-backed machine hi Stop ho sakti hai; Terminate hamesha ke liye delete karta hai!</div>' : '') +
          '</div>' +
        '</div>' +

        '<div class="card surf-lavender">' +
          '<span class="pill surf-lavender tx-lavender" style="border:1px solid var(--pastel-lavender-bd);">Interactive Decoder 5.2</span>' +
          '<h3 class="font-hand" style="font-size:1.6rem;margin:0.25rem 0 0.75rem;">Decode EC2 Names (<code class="inline-code">t3.large</code> = Family + Gen + Size)</h3>' +
          '<div style="display:flex;flex-wrap:wrap;gap:0.35rem;margin-bottom:0.75rem;">' +
            ['t', 'c', 'r', 'p', 'i'].map(function (k) {
              return '<button class="btn ' + (fam === k ? 'btn-primary' : '') + '" data-diag="u5Family:' + k + '">' + fams[k].name + '</button>';
            }).join('') +
          '</div>' +
          '<div class="box surf-lavender grid-3" style="font-size:0.98rem;">' +
            '<div><strong>Example:</strong> <code class="inline-code">' + fams[fam].ex + '</code></div>' +
            '<div><strong>Strength:</strong> ' + fams[fam].specs + '</div>' +
            '<div><strong>Best For:</strong> ' + fams[fam].use + '</div>' +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }

  function renderUnit6(langMode) {
    var showHi = langMode === 'both' || langMode === 'hinglish';
    var n = state.u6Need;
    var recs = {
      boot: { svc: 'Amazon EBS (General Purpose / Provisioned IOPS SSD)', why: 'Persistent block disk for 1 EC2 in same AZ; updates single blocks fast.', hi: '1 EC2 ke boot disk ya DB ke liye EBS (SSD) best hai.' },
      web: { svc: 'Amazon S3', why: 'Unlimited URL object storage (up to 5 TB/object, 11 9s durability) + static web hosting.', hi: 'Website photos, static sites aur backups ke liye S3.' },
      shared: { svc: 'Amazon EFS (NFSv4)', why: 'Shared elastic file system mounted concurrently by thousands of Linux EC2s across AZs.', hi: 'Kai Linux EC2s par ek saath shared folder mount karne ke liye EFS.' },
      archive: { svc: 'Amazon S3 Glacier / Deep Archive', why: 'Ultra-low-cost cold archival (up to 40 TB, default AES-256) with 1-5m / 3-5h / 5-12h retrieval.', hi: '7-10 saal purana data saste mein rakhne ke liye Glacier.' },
      sql: { svc: 'Amazon RDS or Amazon Aurora', why: 'Managed SQL (6 engines in RDS; 5x MySQL / 3x Postgres + 15 replicas in Aurora) with Multi-AZ HA.', hi: 'Normal SQL ke liye RDS aur high-speed resilient MySQL/Postgres ke liye Aurora.' },
      nosql: { svc: 'Amazon DynamoDB', why: 'Serverless key-value/document NoSQL on SSDs with single-digit millisecond latency.', hi: 'Shopping carts, gaming aur <10ms NoSQL ke liye DynamoDB.' },
      olap: { svc: 'Amazon Redshift', why: 'Petabyte MPP columnar Data Warehouse (+ Spectrum on S3) for fast BI analytics.', hi: 'Petabytes data par BI analytics aur reports ke liye Redshift.' },
    };

    return (
      '<div style="display:flex;flex-direction:column;gap:1.25rem;">' +
        '<div class="card surf-yellow">' +
          '<span class="pill surf-yellow tx-yellow" style="border:1px solid var(--pastel-yellow-bd);">Diagram 6.1 • Block vs Object</span>' +
          '<h3 class="font-hand" style="font-size:1.6rem;margin:0.25rem 0 0.75rem;">Changing 1 Character in a 1 GB File</h3>' +
          '<div class="grid-2" style="font-size:0.96rem;">' +
            '<div class="box surf-mint"><strong class="tx-mint">Block Storage (EBS)</strong><div class="grid-5" style="gap:4px;margin:0.45rem 0;text-align:center;"><div class="box" style="padding:0.3rem;background:var(--bg-paper);">B1</div><div class="box" style="padding:0.3rem;background:#fcd34d;color:#451a03;font-weight:800;">B2*</div><div class="box" style="padding:0.3rem;background:var(--bg-paper);">B3</div><div class="box" style="padding:0.3rem;background:var(--bg-paper);">B4</div><div class="box" style="padding:0.3rem;background:var(--bg-paper);">B5</div></div>Updates <strong>ONLY Block B2*</strong>! Super fast.</div>' +
            '<div class="box surf-blue"><strong class="tx-blue">Object Storage (S3)</strong><div class="box" style="margin:0.45rem 0;padding:0.45rem;text-align:center;font-weight:800;background:var(--bg-paper);">Entire 1 GB Object Replaced</div>Entire file must be updated &amp; re-uploaded.</div>' +
          '</div>' +
        '</div>' +

        '<div class="card surf-mint">' +
          '<span class="pill surf-mint tx-mint" style="border:1px solid var(--pastel-mint-bd);">Interactive Recommender 6.2</span>' +
          '<h3 class="font-hand" style="font-size:1.6rem;margin:0.25rem 0 0.75rem;">Which AWS Storage or Database Should I Pick?</h3>' +
          '<div style="display:flex;flex-wrap:wrap;gap:0.35rem;margin-bottom:0.8rem;">' +
            [
              ['boot', 'EC2 Boot Disk'],
              ['web', 'Photos / Static Site'],
              ['shared', 'Shared Linux Folder'],
              ['archive', '10-Yr Cold Archive'],
              ['sql', 'Relational SQL'],
              ['nosql', 'Millisecond NoSQL'],
              ['olap', 'Petabyte BI Analytics'],
            ].map(function (p) {
              return '<button class="btn ' + (n === p[0] ? 'btn-mint' : '') + '" data-diag="u6Need:' + p[0] + '">' + p[1] + '</button>';
            }).join('') +
          '</div>' +
          '<div class="box surf-mint" style="font-size:1.0rem;">' +
            '<strong class="tx-mint" style="font-size:1rem;">Recommended: ' + recs[n].svc + '</strong>' +
            '<p style="margin:0.3rem 0 0;">' + recs[n].why + '</p>' +
            (showHi ? '<p style="margin:0.3rem 0 0;color:var(--text-muted);"><strong>Hinglish:</strong> ' + recs[n].hi + '</p>' : '') +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }

  function renderPracticalLab1(langMode) {
    var showHi = langMode === 'both' || langMode === 'hinglish';
    var m = state.labNet;
    return (
      '<div class="card surf-blue">' +
        '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0.75rem;margin-bottom:0.85rem;">' +
          '<div><span class="pill surf-blue tx-blue" style="border:1px solid var(--pastel-blue-bd);">Practical 1 Interactive Diagram</span>' +
          '<h3 class="font-hand" style="font-size:1.6rem;margin:0.25rem 0 0;">VMware Networking Modes: NAT vs Bridged vs Host-Only</h3></div>' +
          '<div style="display:flex;flex-wrap:wrap;gap:0.35rem;">' +
            '<button class="btn ' + (m === 'nat' ? 'btn-blue' : '') + '" data-diag="labNet:nat">1. NAT (VMnet8)</button>' +
            '<button class="btn ' + (m === 'bridged' ? 'btn-mint' : '') + '" data-diag="labNet:bridged">2. Bridged (VMnet0)</button>' +
            '<button class="btn ' + (m === 'hostonly' ? 'btn-danger' : '') + '" data-diag="labNet:hostonly">3. Host-Only (VMnet1)</button>' +
          '</div>' +
        '</div>' +
        '<div class="grid-2" style="align-items:center;font-size:0.96rem;">' +
          '<div class="box surf-alt" style="text-align:center;font-weight:700;display:flex;flex-direction:column;gap:0.45rem;">' +
            (m === 'nat' ? '<div class="box surf-blue">Internet ☁️ ➔ Physical Router ➔ Host (192.168.1.10)</div><div>↓ VMware NAT (VMnet8) ↓</div><div class="grid-2"><div class="box" style="background:var(--bg-paper);">VM1: 192.168.100.128</div><div class="box" style="background:var(--bg-paper);">GW: 192.168.100.2</div></div>' : '') +
            (m === 'bridged' ? '<div class="box surf-mint">Internet ☁️ ➔ Physical Router via VMnet0</div><div>↓ Same LAN Subnet (192.168.1.0/24) ↓</div><div class="grid-3"><div class="box" style="background:var(--bg-paper);">Host: .1.10</div><div class="box" style="background:var(--bg-paper);">VM1: .1.20</div><div class="box" style="background:var(--bg-paper);">VM2: .1.21</div></div>' : '') +
            (m === 'hostonly' ? '<div class="box surf-danger tx-danger">Internet ☁️ ✖ BLOCKED (Private Lab!)</div><div>Host (192.168.56.1) ↔ VMnet1 Switch</div><div class="grid-2"><div class="box" style="background:var(--bg-paper);">VM1: 192.168.56.10</div><div class="box" style="background:var(--bg-paper);">VM2: 192.168.56.11</div></div>' : '') +
          '</div>' +
          '<div>' +
            (m === 'nat' ? '<strong class="tx-blue">NAT (VMnet8)</strong><p style="margin:0.3rem 0 0;">Shares Host internet; external devices cannot reach VM directly.</p>' + (showHi ? '<p style="margin:0.3rem 0 0;color:var(--text-muted);"><strong>Hinglish:</strong> Internet chalega par bahar ke log VM ko direct access nahi kar sakte.</p>' : '') : '') +
            (m === 'bridged' ? '<strong class="tx-mint">Bridged (VMnet0)</strong><p style="margin:0.3rem 0 0;">VM gets its own IP from your physical router and acts like a separate LAN device.</p>' + (showHi ? '<p style="margin:0.3rem 0 0;color:var(--text-muted);"><strong>Hinglish:</strong> Router se alag IP milta hai, bilkul real laptop ki tarah!</p>' : '') : '') +
            (m === 'hostonly' ? '<strong class="tx-danger">Host-Only (VMnet1)</strong><p style="margin:0.3rem 0 0;">Private network between Host and VMs only; no internet access (best for security labs).</p>' + (showHi ? '<p style="margin:0.3rem 0 0;color:var(--text-muted);"><strong>Hinglish:</strong> Sirf Host aur VMs ke beech private network, bina internet ke!</p>' : '') : '') +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }

  return {
    state: state,
    renderUnit: function (unitId, langMode) {
      if (unitId === 1) return renderUnit1(langMode);
      if (unitId === 2) return renderUnit2(langMode);
      if (unitId === 3) return renderUnit3(langMode);
      if (unitId === 4) return renderUnit4(langMode);
      if (unitId === 5) return renderUnit5(langMode);
      if (unitId === 6) return renderUnit6(langMode);
      return '';
    },
    renderPracticalLab1: renderPracticalLab1,
  };
})();
