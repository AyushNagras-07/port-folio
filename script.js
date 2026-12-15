/**
 * AYUSH NAGRAS — DATA ENGINEERING & BACKEND SYSTEMS PORTFOLIO
 * Interactive data stream mesh, 3D tilt physics, scroll reveal,
 * dual-mode Lakehouse & DAG simulator with SVG quality gauge & CLI control console
 */

document.addEventListener('DOMContentLoaded', () => {
    initDataStreamCanvas();
    initScrambleText();
    initScrollProgressAndParallax();
    initScrollReveal();
    initCapabilityBars();
    init3DTiltAndSpotlight();
    initMagneticButtons();
    initTypewriter();
    initInteractiveTerminal();
    initMetricsCounter();
    initPipelineSimulator();
    initCopyActions();
    initContactForm();
    initNavigation();
    initScrollTop();
});

/* ==========================================================================
   1. Data Stream Canvas (HiDPI Distributed Nodes & Flowing Packets)
   ========================================================================== */
function initDataStreamCanvas() {
    const canvas = document.getElementById('data-stream-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let width = 0;
    let height = 0;
    let nodes = [];
    let packets = [];
    const nodeCount = 50;
    const mouse = { x: null, y: null, radius: 150 };

    function resize() {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = width * dpr;
        canvas.height = height * dpr;
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        createNodes();
    }

    class Node {
        constructor() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.vx = (Math.random() - 0.5) * 0.55;
            this.vy = (Math.random() - 0.5) * 0.55;
            this.isHub = Math.random() < 0.16;
            this.radius = this.isHub ? 3.4 : Math.random() * 1.8 + 1.1;
            this.pulsePhase = Math.random() * Math.PI * 2;
        }

        update() {
            this.x += this.vx;
            this.y += this.vy;
            this.pulsePhase += 0.04;

            if (this.x < 0 || this.x > width) this.vx *= -1;
            if (this.y < 0 || this.y > height) this.vy *= -1;

            if (mouse.x !== null) {
                const dx = mouse.x - this.x;
                const dy = mouse.y - this.y;
                const dist = Math.hypot(dx, dy);
                if (dist < mouse.radius && dist > 0) {
                    const angle = Math.atan2(dy, dx);
                    const force = (1 - dist / mouse.radius) * 1.8;
                    this.x -= Math.cos(angle) * force;
                    this.y -= Math.sin(angle) * force;
                }
            }
        }

        draw() {
            const r = this.isHub ? this.radius + Math.sin(this.pulsePhase) * 0.6 : this.radius;
            ctx.beginPath();
            ctx.arc(this.x, this.y, r, 0, Math.PI * 2);
            ctx.fillStyle = this.isHub ? '#10b981' : '#38bdf8';
            ctx.shadowBlur = this.isHub ? 14 : 6;
            ctx.shadowColor = this.isHub ? '#10b981' : '#38bdf8';
            ctx.fill();
            ctx.shadowBlur = 0;
        }
    }

    class Packet {
        constructor(from, to) {
            this.from = from;
            this.to = to;
            this.progress = 0;
            this.speed = Math.random() * 0.016 + 0.008;
            const palette = ['#38bdf8', '#10b981', '#a855f7'];
            this.color = palette[Math.floor(Math.random() * palette.length)];
        }

        update() {
            this.progress += this.speed;
        }

        draw() {
            const x = this.from.x + (this.to.x - this.from.x) * this.progress;
            const y = this.from.y + (this.to.y - this.from.y) * this.progress;
            ctx.beginPath();
            ctx.arc(x, y, 2.4, 0, Math.PI * 2);
            ctx.fillStyle = this.color;
            ctx.shadowBlur = 10;
            ctx.shadowColor = this.color;
            ctx.fill();
            ctx.shadowBlur = 0;
        }
    }

    function createNodes() {
        nodes = [];
        for (let i = 0; i < nodeCount; i++) {
            nodes.push(new Node());
        }
    }

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
    }, { passive: true });
    window.addEventListener('mouseout', () => {
        mouse.x = null;
        mouse.y = null;
    });

    resize();

    setInterval(() => {
        if (nodes.length < 2) return;
        const from = nodes[Math.floor(Math.random() * nodes.length)];
        let nearest = null;
        let minDist = 185;
        for (const other of nodes) {
            if (other === from) continue;
            const dist = Math.hypot(from.x - other.x, from.y - other.y);
            if (dist < minDist) {
                minDist = dist;
                nearest = other;
            }
        }
        if (nearest && packets.length < 30) {
            packets.push(new Packet(from, nearest));
        }
    }, 340);

    function animate() {
        ctx.clearRect(0, 0, width, height);

        for (let i = 0; i < nodes.length; i++) {
            for (let j = i + 1; j < nodes.length; j++) {
                const dist = Math.hypot(nodes[i].x - nodes[j].x, nodes[i].y - nodes[j].y);
                if (dist < 145) {
                    const alpha = (1 - dist / 145) * 0.2;
                    ctx.beginPath();
                    ctx.moveTo(nodes[i].x, nodes[i].y);
                    ctx.lineTo(nodes[j].x, nodes[j].y);
                    ctx.strokeStyle = `rgba(56, 189, 248, ${alpha})`;
                    ctx.lineWidth = 1;
                    ctx.stroke();
                }
            }
        }

        nodes.forEach((node) => {
            node.update();
            node.draw();
        });

        for (let i = packets.length - 1; i >= 0; i--) {
            const p = packets[i];
            p.update();
            p.draw();
            if (p.progress >= 1) packets.splice(i, 1);
        }

        requestAnimationFrame(animate);
    }

    animate();
}

/* ==========================================================================
   2. Matrix Scramble Decode Text Effect
   ========================================================================== */
function initScrambleText() {
    const els = document.querySelectorAll('.scramble-text');
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*';

    els.forEach((el) => {
        const finalText = el.getAttribute('data-final') || el.textContent;
        let iteration = 0;
        const interval = setInterval(() => {
            el.textContent = finalText
                .split('')
                .map((char, idx) => {
                    if (char === ' ' || char === '•' || char === '.' || char === '@') return char;
                    if (idx < iteration) return finalText[idx];
                    return chars[Math.floor(Math.random() * chars.length)];
                })
                .join('');

            iteration += 1.2;
            if (iteration >= finalText.length) {
                el.textContent = finalText;
                clearInterval(interval);
            }
        }, 28);
    });
}

/* ==========================================================================
   3. Scroll Progress Telemetry Bar & Ambient Parallax
   ========================================================================== */
function initScrollProgressAndParallax() {
    const progressBar = document.getElementById('scroll-progress-bar');
    const glow1 = document.getElementById('glow-1');
    const glow2 = document.getElementById('glow-2');

    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? Math.min((scrollTop / docHeight) * 100, 100) : 0;
        if (progressBar) {
            progressBar.style.width = `${pct}%`;
        }
    }, { passive: true });

    if (window.matchMedia('(pointer: fine)').matches) {
        window.addEventListener('mousemove', (e) => {
            const nx = (e.clientX / window.innerWidth - 0.5) * 32;
            const ny = (e.clientY / window.innerHeight - 0.5) * 32;
            if (glow1) glow1.style.transform = `translate(${nx}px, ${ny}px)`;
            if (glow2) glow2.style.transform = `translate(${-nx * 0.8}px, ${-ny * 0.8}px)`;
        }, { passive: true });
    }
}

/* ==========================================================================
   4. Scroll-Triggered Staggered Reveal & Capability Bars
   ========================================================================== */
function initScrollReveal() {
    const elements = document.querySelectorAll('.reveal-on-scroll');
    if (!elements.length) return;

    function revealVisible() {
        const vh = window.innerHeight || document.documentElement.clientHeight;
        elements.forEach((el) => {
            if (el.classList.contains('is-visible')) return;
            const rect = el.getBoundingClientRect();
            if (rect.top < vh + 40) {
                el.classList.add('is-visible');
            }
        });
    }

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.04, rootMargin: '0px 0px -10px 0px' });

    elements.forEach((el) => observer.observe(el));
    window.addEventListener('scroll', revealVisible, { passive: true });
    revealVisible();
}

function initCapabilityBars() {
    const container = document.getElementById('capability-bars');
    if (!container) return;

    const bars = container.querySelectorAll('.cap-progress');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                bars.forEach((bar, i) => {
                    const targetWidth = bar.getAttribute('data-width') || '85%';
                    setTimeout(() => {
                        bar.style.width = targetWidth;
                    }, i * 110);
                });
                observer.unobserve(container);
            }
        });
    }, { threshold: 0.25 });

    observer.observe(container);
}

/* ==========================================================================
   5. 3D Perspective Card Tilt + Specular Spotlight + Magnetic Buttons
   ========================================================================== */
function init3DTiltAndSpotlight() {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const tiltCards = document.querySelectorAll('[data-tilt-3d]');
    const glowCards = document.querySelectorAll('.glass-card, .metric-card');

    glowCards.forEach((card) => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
        });
    });

    if (!finePointer) return;

    tiltCards.forEach((card) => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const px = (e.clientX - rect.left) / rect.width;
            const py = (e.clientY - rect.top) / rect.height;
            const maxTilt = card.classList.contains('terminal-card') ? 4.5 : 6;
            const rotateY = (px - 0.5) * maxTilt * 2;
            const rotateX = (0.5 - py) * maxTilt * 2;
            card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-3px)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
    });
}

function initMagneticButtons() {
    if (!window.matchMedia('(pointer: fine)').matches) return;
    const magneticBtns = document.querySelectorAll('.btn-magnetic');

    magneticBtns.forEach((btn) => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const dx = e.clientX - (rect.left + rect.width / 2);
            const dy = e.clientY - (rect.top + rect.height / 2);
            btn.style.transform = `translate(${dx * 0.18}px, ${dy * 0.18}px)`;
        });

        btn.addEventListener('mouseleave', () => {
            btn.style.transform = '';
        });
    });
}

/* ==========================================================================
   6. Dynamic Typewriter Effect
   ========================================================================== */
function initTypewriter() {
    const target = document.getElementById('typewriter-text');
    if (!target) return;

    const phrases = [
        "MyDataHub: Azure ADLS Gen2 + Databricks Delta Medallion Lakehouse",
        "6 Months Backend Eng Experience @ Bynry Inc. (Django & PostgreSQL)",
        "Grounded AI Gold Analytics with Read-Only SQL Guard & Citations",
        "Orchestrating Producer–Consumer & Medallion DAGs in Apache Airflow",
        "Built Custom MCP Server for QA Automation & 75–90+ War Room Fixes",
        "90 Automated ETL & Postgres Integration Tests • HackerRank SQL Adv."
    ];

    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let delay = 90;

    function tick() {
        const current = phrases[phraseIndex];

        if (isDeleting) {
            target.textContent = current.substring(0, charIndex - 1);
            charIndex--;
            delay = 32;
        } else {
            target.textContent = current.substring(0, charIndex + 1);
            charIndex++;
            delay = 72;
        }

        if (!isDeleting && charIndex === current.length) {
            isDeleting = true;
            delay = 2100;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            delay = 420;
        }

        setTimeout(tick, delay);
    }

    setTimeout(tick, 500);
}

/* ==========================================================================
   7. Interactive CLI Control Console (History + Autocomplete)
   ========================================================================== */
function initInteractiveTerminal() {
    const input = document.getElementById('term-input');
    const history = document.getElementById('term-history');
    const chips = document.querySelectorAll('.term-chip');
    if (!input || !history) return;

    const cmdHistory = [];
    let historyIndex = -1;

    const commands = {
        'help': `Available system commands:
  • <span class="json-key">whoami</span>       : Profile overview &amp; academic credentials
  • <span class="json-key">experience</span>   : 6-month internship @ Bynry Inc. (May – Nov 2026)
  • <span class="json-key">projects</span>     : MyDataHub Lakehouse &amp; Producer–Consumer ETL
  • <span class="json-key">lakehouse</span>    : Inspect MyDataHub Bronze/Silver/Gold + SQL Guard
  • <span class="json-key">airflow</span>      : Show active Airflow DAG orchestration status
  • <span class="json-key">skills</span>       : Technical stack (Databricks, Azure, AWS, PySpark, Airflow)
  • <span class="json-key">metrics</span>      : Quantitative impact summary
  • <span class="json-key">contact</span>      : Direct email, phone &amp; LinkedIn channels
  • <span class="json-key">resume</span>       : Open / download latest resume PDF
  • <span class="json-key">clear</span>        : Clear terminal output`,

        'whoami': `<div class="term-json">{
  <span class="json-key">"name"</span>: <span class="json-val">"Ayush Pravin Nagras"</span>,
  <span class="json-key">"degree"</span>: <span class="json-val">"B.Tech in Electronics &amp; Telecommunication (2023 - 2027)"</span>,
  <span class="json-key">"institution"</span>: <span class="json-val">"MIT Academy of Engineering, Pune"</span>,
  <span class="json-key">"cgpa"</span>: <span class="json-val">"8.55 / 10"</span>,
  <span class="json-key">"internship"</span>: <span class="json-val">"6 Months Backend Engineering Intern @ Bynry Inc."</span>,
  <span class="json-key">"target_roles"</span>: <span class="json-val">"Data Engineer / Data Platform Engineer"</span>
}</div>`,

        'cat skills': `<div class="term-json">{
  <span class="json-key">"Programming"</span>: [<span class="json-val">"Python"</span>, <span class="json-val">"SQL"</span>, <span class="json-val">"JavaScript (Basics)"</span>],
  <span class="json-key">"Data Engineering"</span>: [<span class="json-val">"PySpark"</span>, <span class="json-val">"Databricks Delta Lake"</span>, <span class="json-val">"Apache Airflow"</span>, <span class="json-val">"Unity Catalog"</span>, <span class="json-val">"Parquet"</span>],
  <span class="json-key">"Databases"</span>: [<span class="json-val">"PostgreSQL"</span>, <span class="json-val">"MySQL"</span>, <span class="json-val">"MariaDB"</span>, <span class="json-val">"SQLite"</span>, <span class="json-val">"MongoDB"</span>],
  <span class="json-key">"Cloud &amp; DevOps"</span>: [<span class="json-val">"Azure ADLS Gen2"</span>, <span class="json-val">"Entra ID RBAC"</span>, <span class="json-val">"AWS (S3, EC2, Lambda, RDS)"</span>, <span class="json-val">"Docker"</span>, <span class="json-val">"Linux"</span>],
  <span class="json-key">"Analytics &amp; AI"</span>: [<span class="json-val">"Pandas"</span>, <span class="json-val">"NumPy"</span>, <span class="json-val">"Scikit-learn"</span>, <span class="json-val">"Grounded Gemini AI"</span>, <span class="json-val">"Read-Only SQL Guard"</span>],
  <span class="json-key">"Backend"</span>: [<span class="json-val">"Django"</span>, <span class="json-val">"Django REST Framework"</span>, <span class="json-val">"Django ORM"</span>, <span class="json-val">"Custom MCP Server"</span>]
}</div>`,

        'skills': 'cat skills',

        'cat experience': `<div class="term-json">{
  <span class="json-key">"company"</span>: <span class="json-val">"Bynry Inc. (Pune, India)"</span>,
  <span class="json-key">"role"</span>: <span class="json-val">"Backend Engineering Intern"</span>,
  <span class="json-key">"tenure"</span>: <span class="json-val">"May 2026 - November 2026 (6 Months Completed)"</span>,
  <span class="json-key">"highlights"</span>: {
    <span class="json-key">"war_room_stabilization"</span>: <span class="json-val">"Resolved ~75-90+ QA issues in 2-week War Room"</span>,
    <span class="json-key">"modules_shipped"</span>: <span class="json-val">"Activity Logs, Billing Flows, Template Rendering &amp; Distribution"</span>,
    <span class="json-key">"automation_tooling"</span>: <span class="json-val">"Built custom MCP server supporting Automation QA/testing"</span>,
    <span class="json-key">"stack"</span>: <span class="json-val">"Python, Django, DRF, PostgreSQL, Django ORM"</span>
  }
}</div>`,

        'experience': 'cat experience',

        'projects': `Engineered Data Systems:
  1. <a href="https://github.com/AyushNagras-07/MyDataHub" target="_blank" style="color:#d8b4fe; font-weight:700; text-decoration:underline;">MyDataHub — Medallion Lakehouse &amp; Grounded AI Platform</a>
     • Azure ADLS Gen2 (SHA-256 + Entra ID RBAC) + PostgreSQL OLTP (10 tables + audit)
     • Databricks Medallion: Bronze (_metadata) -&gt; Silver (11 DQ checks + Quarantine) -&gt; Gold (Streaks &amp; Time Travel)
     • Docker Airflow LocalExecutor + Read-Only SQL-Guarded Gemini AI + 90 automated tests
  2. <strong style="color:var(--cyan-primary)">Airflow-Based Producer–Consumer ETL Pipeline</strong>
     • Automated API -&gt; AWS S3 ingestion (150+ records/batch across 30+ scheduled runs)
     • PySpark &amp; Pandas validation, DAG retries &amp; idempotent PostgreSQL loading`,

        'pipelines': 'projects',

        'lakehouse status': `<div style="color:#d8b4fe; margin:6px 0;">
  [LAKEHOUSE: MyDataHub | Azure ADLS Gen2 + Databricks Unity Catalog]
  • Bronze Layer         : 01_bronze_ingest (left_anti snapshot OK)
  • Silver + Quarantine  : 02_silver_transform (11 DQ checks PASS, MERGE INTO OK)
  • Gold Analytics       : 03_gold_analytics (7d rolling + Time Travel ready)
  • Grounded AI Guard    : SELECT-only Gold allowlist • PII blocked • LIMIT &lt;= 100
  • Test Suite           : <span style="color:var(--emerald-primary); font-weight:700;">90 / 90 PASSING (84 unit + 6 Postgres integration)</span>
</div>`,

        'lakehouse': 'lakehouse status',

        'airflow status': `<div style="color:var(--emerald-primary); margin:6px 0;">
  [DAG: mydatahub_daily_pipeline]      STATUS: SUCCESS (ADLS + Postgres + 3-Task Databricks Job)
  [DAG: producer_consumer_batch_etl]   STATUS: SUCCESS (30+ scheduled runs)
  [EXECUTOR: Docker LocalExecutor]     STATUS: HEALTHY (Idempotent Upsert OK)
  All Airflow scheduler workers online.
</div>`,

        'airflow': 'airflow status',

        'metrics': `Key Engineering Metrics:
  • <span class="json-key">Internship</span>     : 6 Months Backend Engineering @ Bynry Inc.
  • <span class="json-key">War Room QA</span>    : 75–90+ Production Issues Resolved
  • <span class="json-key">Lakehouse QA</span>   : 90 Automated Tests (84 Unit + 6 Live Postgres)
  • <span class="json-key">Batch ETL</span>      : 150+ Recs/Batch across 30+ Scheduled Runs
  • <span class="json-key">DSA &amp; SQL</span>      : 250+ Problems Solved &amp; HackerRank SQL Advanced
  • <span class="json-key">Academics</span>      : 8.55 CGPA @ MITAOE Pune`,

        'contact': `Direct Communication Channels:
  • Email   : <a href="mailto:ayushnagrascr@gmail.com" style="color:var(--cyan-primary)">ayushnagrascr@gmail.com</a>
  • Phone   : <a href="tel:+918668402958" style="color:var(--cyan-primary)">+91 8668402958</a>
  • LinkedIn: <a href="https://www.linkedin.com/in/ayush-nagras-b726822a3" target="_blank" style="color:var(--cyan-primary)">linkedin.com/in/ayush-nagras-b726822a3</a>
  • GitHub  : <a href="https://github.com/AyushNagras-07" target="_blank" style="color:var(--cyan-primary)">github.com/AyushNagras-07</a>
  • LeetCode: <a href="https://leetcode.com/wsBKTxARVI" target="_blank" style="color:var(--cyan-primary)">leetcode.com/wsBKTxARVI</a>`,

        'resume': `Opening resume PDF... <a href="Ayush_Nagras_Resume.pdf" target="_blank" style="color:var(--emerald-primary); text-decoration:underline;">Download Ayush_Nagras_Resume.pdf</a>`
    };

    function executeCommand(rawCmd) {
        const cmd = rawCmd.trim().toLowerCase();
        if (!cmd) return;

        cmdHistory.unshift(rawCmd.trim());
        historyIndex = -1;

        if (cmd === 'clear') {
            history.innerHTML = '';
            input.value = '';
            return;
        }

        const cmdRow = document.createElement('div');
        cmdRow.className = 'term-line';
        cmdRow.innerHTML = `<span class="term-prompt">ayush@node-01:~$</span> <span class="term-command">${escapeHtml(rawCmd)}</span>`;
        history.appendChild(cmdRow);

        let resolvedCmd = cmd;
        if (commands[cmd] && typeof commands[cmd] === 'string' && commands[commands[cmd]]) {
            resolvedCmd = commands[cmd];
        }

        const responseRow = document.createElement('div');
        responseRow.className = 'term-line';

        if (commands[resolvedCmd]) {
            responseRow.innerHTML = commands[resolvedCmd];
        } else {
            responseRow.innerHTML = `<span style="color:#ef4444">command not found: ${escapeHtml(rawCmd)}</span>. Type <span class="cmd-hint">'help'</span> for available commands.`;
        }

        history.appendChild(responseRow);
        input.value = '';

        const terminalBody = document.getElementById('interactive-terminal');
        terminalBody.scrollTop = terminalBody.scrollHeight;
    }

    input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            executeCommand(input.value);
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            if (cmdHistory.length > 0 && historyIndex < cmdHistory.length - 1) {
                historyIndex++;
                input.value = cmdHistory[historyIndex];
            }
        } else if (e.key === 'ArrowDown') {
            e.preventDefault();
            if (historyIndex > 0) {
                historyIndex--;
                input.value = cmdHistory[historyIndex];
            } else {
                historyIndex = -1;
                input.value = '';
            }
        } else if (e.key === 'Tab') {
            e.preventDefault();
            const val = input.value.trim().toLowerCase();
            if (!val) return;
            const match = Object.keys(commands).find((k) => k.startsWith(val));
            if (match) input.value = match;
        }
    });

    chips.forEach((chip) => {
        chip.addEventListener('click', () => {
            const cmd = chip.getAttribute('data-cmd');
            input.value = cmd;
            executeCommand(cmd);
        });
    });

    function escapeHtml(str) {
        return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    }
}

/* ==========================================================================
   8. Live Telemetry / Metrics Counter
   ========================================================================== */
function initMetricsCounter() {
    const cards = document.querySelectorAll('.metric-card');
    let hasAnimated = false;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting && !hasAnimated) {
                hasAnimated = true;
                animateMetrics();
            }
        });
    }, { threshold: 0.3 });

    cards.forEach((card) => observer.observe(card));

    function animateMetrics() {
        const numbers = document.querySelectorAll('.metric-number');
        numbers.forEach((el) => {
            const target = parseFloat(el.getAttribute('data-target'));
            const suffix = el.getAttribute('data-suffix') || '';
            const prefix = el.getAttribute('data-prefix') || '';
            const decimal = parseInt(el.getAttribute('data-decimal') || '0', 10);
            const rangeText = el.getAttribute('data-range');
            const duration = 1650;
            const startTime = performance.now();

            function updateCounter(currentTime) {
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);
                const easeOut = 1 - Math.pow(1 - progress, 3);
                const currentVal = target * easeOut;

                if (rangeText) {
                    el.textContent = progress < 1 ? `${Math.floor(currentVal)}+` : rangeText;
                } else if (decimal > 0) {
                    el.textContent = `${prefix}${currentVal.toFixed(decimal)}${suffix}`;
                } else {
                    el.textContent = `${prefix}${Math.floor(currentVal)}${suffix}`;
                }

                if (progress < 1) {
                    requestAnimationFrame(updateCounter);
                } else {
                    if (rangeText) el.textContent = rangeText;
                    else if (decimal > 0) el.textContent = `${prefix}${target.toFixed(decimal)}${suffix}`;
                    else el.textContent = `${prefix}${target}${suffix}`;
                }
            }

            requestAnimationFrame(updateCounter);
        });
    }
}

/* ==========================================================================
   9. Dual-Mode Pipeline Architecture Simulator + SVG Failure Risk Gauge
   ========================================================================== */
function initPipelineSimulator() {
    const triggerBtn = document.getElementById('trigger-pipeline-btn');
    const resetBtn = document.getElementById('reset-pipeline-btn');
    const clearLogsBtn = document.getElementById('clear-sim-logs');
    const statusText = document.getElementById('pipeline-status-text');
    const logStream = document.getElementById('sim-log-stream');
    const modeBtns = document.querySelectorAll('.mode-btn');

    const gaugeArc = document.getElementById('gauge-arc');
    const gaugeValue = document.getElementById('gauge-value');
    const gaugeSub = document.getElementById('gauge-sub');
    const gaugeSubsystem = document.getElementById('gauge-subsystem');
    const gaugeTitle = document.getElementById('gauge-title');
    const gaugeTag = document.getElementById('gauge-model-tag');

    const nodeEls = [1, 2, 3, 4, 5].map((i) => document.getElementById(`node-${i}`));
    const badgeEls = [1, 2, 3, 4, 5].map((i) => document.getElementById(`badge-${i}`));
    const labelEls = [1, 2, 3, 4, 5].map((i) => document.getElementById(`label-${i}`));
    const techEls = [1, 2, 3, 4, 5].map((i) => document.getElementById(`tech-${i}`));
    const iconEls = [1, 2, 3, 4, 5].map((i) => document.getElementById(`icon-${i}`));
    const connEls = [1, 2, 3, 4].map((i) => document.getElementById(`conn-${i}`));
    const lineEls = [1, 2, 3, 4].map((i) => document.getElementById(`line-${i}`));

    const modes = {
        lakehouse: {
            labels: ['1. ADLS Gen2', '2. Postgres OLTP', '3. Bronze Delta', '4. Silver + Quar.', '5. Gold + AI'],
            techs: ['SHA-256 • Entra RBAC', '10 Tables • Audit Logs', 'Unity Catalog • Lineage', 'MERGE INTO • Dedup', 'Time Travel • Gemini'],
            icons: ['fa-cloud-arrow-up', 'fa-database', 'fa-cubes', 'fa-filter-circle-dollar', 'fa-sparkles'],
            conns: ['Airflow Sync', 'Volume Sync', '11 DQ Checks', 'SQL Guard'],
            initBadges: ['Ready', 'Standby', 'Idle', 'Standby', 'Protected'],
            gaugeTitle: 'DATA QUALITY SCORE',
            gaugeTag: '11 DQ Rules',
            idleLog: 'Docker Airflow LocalExecutor ready. MyDataHub Lakehouse (ADLS Gen2 + Databricks Medallion) standing by. Click "Trigger Run".'
        },
        etl: {
            labels: ['1. External APIs', '2. Airflow DAG', '3. AWS S3 Lake', '4. PySpark + Pandas', '5. PostgreSQL'],
            techs: ['150+ Recs / Batch', 'Sensors • Retries', 'Raw Zone Bucket', 'Cleansing • Validation', 'Idempotent Upsert'],
            icons: ['fa-cloud-arrow-down', 'fa-wind', 'fa-brands fa-aws', 'fa-fire-flame-curved', 'fa-database'],
            conns: ['Trigger DAG', 'S3 Staging', 'Spark Transform', 'Upsert Load'],
            initBadges: ['Ready', 'Scheduled', 'Standby', 'Idle', 'Connected'],
            gaugeTitle: 'PIPELINE HEALTH SCORE',
            gaugeTag: '30+ Runs Verified',
            idleLog: 'Producer–Consumer Airflow DAG standing by (Schedule: @daily, Retries: 3). Click "Trigger Run" to execute batch.'
        }
    };

    let currentMode = 'lakehouse';
    let isRunning = false;
    let timeouts = [];

    function updateGauge(pct, subText, subColor, subsystemText) {
        if (!gaugeArc || !gaugeValue || !gaugeSub || !gaugeSubsystem) return;
        const arcLength = 173;
        const clamped = Math.max(0, Math.min(100, pct));
        const offset = arcLength - (arcLength * clamped) / 100;
        gaugeArc.style.strokeDashoffset = offset;
        gaugeArc.style.stroke = subColor;
        gaugeArc.style.filter = `drop-shadow(0 0 8px ${subColor})`;
        gaugeValue.textContent = `${pct.toFixed(1)}%`;
        gaugeSub.textContent = subText;
        gaugeSub.style.color = subColor;
        gaugeSubsystem.textContent = subsystemText;
    }

    function resetGauge() {
        if (!gaugeArc || !gaugeValue || !gaugeSub || !gaugeSubsystem) return;
        gaugeArc.style.strokeDashoffset = 173;
        gaugeArc.style.stroke = 'var(--emerald-primary)';
        gaugeValue.textContent = '--%';
        gaugeSub.textContent = 'Awaiting Run';
        gaugeSub.style.color = 'var(--emerald-primary)';
        gaugeSubsystem.textContent = 'Standby';
    }

    function applyModeUI(modeKey) {
        const cfg = modes[modeKey];
        cfg.labels.forEach((lbl, i) => { if (labelEls[i]) labelEls[i].textContent = lbl; });
        cfg.techs.forEach((t, i) => { if (techEls[i]) techEls[i].textContent = t; });
        cfg.icons.forEach((ic, i) => {
            if (iconEls[i]) {
                iconEls[i].innerHTML = ic.startsWith('fa-brands')
                    ? `<i class="${ic}"></i>`
                    : `<i class="fa-solid ${ic}"></i>`;
            }
        });
        cfg.conns.forEach((c, i) => { if (connEls[i]) connEls[i].textContent = c; });
        cfg.initBadges.forEach((b, i) => { if (badgeEls[i]) badgeEls[i].textContent = b; });
        if (gaugeTitle) gaugeTitle.textContent = cfg.gaugeTitle;
        if (gaugeTag) gaugeTag.textContent = cfg.gaugeTag;
    }

    function addLog(type, text) {
        if (!logStream) return;
        const now = new Date();
        const timeStr = `${now.toTimeString().split(' ')[0]}.${String(now.getMilliseconds()).padStart(3, '0')}`;
        const row = document.createElement('div');
        row.className = 'sim-log-row';

        let typeClass = 'log-info';
        if (type === 'SUCCESS') typeClass = 'log-success';
        if (type === 'WARN') typeClass = 'log-warn';

        row.innerHTML = `<span class="log-time">[${timeStr}]</span> <span class="${typeClass}">[${type}]</span> ${text}`;
        logStream.appendChild(row);
        logStream.scrollTop = logStream.scrollHeight;
    }

    function resetPipeline() {
        timeouts.forEach((t) => clearTimeout(t));
        timeouts = [];
        isRunning = false;

        nodeEls.forEach((n) => {
            if (n) n.classList.remove('active-node', 'processing-node');
        });
        lineEls.forEach((l) => {
            if (l) l.classList.remove('transmitting');
        });

        applyModeUI(currentMode);
        resetGauge();
        if (statusText) statusText.textContent = 'PIPELINE STANDBY: READY FOR EXECUTION';
        if (triggerBtn) triggerBtn.disabled = false;
    }

    function runPipeline() {
        if (isRunning) return;
        resetPipeline();
        isRunning = true;
        if (triggerBtn) triggerBtn.disabled = true;

        if (currentMode === 'lakehouse') {
            runLakehouseSimulation();
        } else {
            runEtlSimulation();
        }
    }

    function runLakehouseSimulation() {
        if (statusText) statusText.textContent = 'RUNNING: MYDATAHUB AIRFLOW DAG → AZURE ADLS → DATABRICKS MEDALLION';
        addLog('INFO', 'Triggering Airflow DAG `mydatahub_daily_pipeline` (Docker LocalExecutor)...');
        updateGauge(20.0, 'SHA-256 Upload', '#38bdf8', 'Azure ADLS Gen2');

        nodeEls[0].classList.add('processing-node');
        badgeEls[0].textContent = 'Hashing JSON';
        addLog('INFO', 'Stage 1: Computing SHA-256 digests & uploading raw daily JSON to ADLS Gen2 via Entra ID RBAC...');

        timeouts.push(setTimeout(() => {
            nodeEls[0].classList.remove('processing-node');
            nodeEls[0].classList.add('active-node');
            badgeEls[0].textContent = 'ADLS Synced';
            lineEls[0].classList.add('transmitting');
            addLog('SUCCESS', 'Stage 1 OK: Idempotent ADLS Gen2 upload complete (unchanged files skipped).');

            nodeEls[1].classList.add('processing-node');
            badgeEls[1].textContent = 'ON CONFLICT';
            updateGauge(45.0, 'OLTP Upsert', '#38bdf8', 'PostgreSQL OLTP');
            addLog('INFO', 'Stage 2: Upserting 10-table PostgreSQL OLTP schema & committing independent `pipeline_runs` audit...');
        }, 1050));

        timeouts.push(setTimeout(() => {
            lineEls[0].classList.remove('transmitting');
            nodeEls[1].classList.remove('processing-node');
            nodeEls[1].classList.add('active-node');
            badgeEls[1].textContent = 'OLTP Ready';

            lineEls[1].classList.add('transmitting');
            nodeEls[2].classList.add('processing-node');
            badgeEls[2].textContent = 'Bronze Ingest';
            updateGauge(65.0, 'Delta Lineage', '#38bdf8', 'Bronze Delta');
            addLog('INFO', 'Stage 3: Syncing Unity Catalog Volume & running `01_bronze_ingest` with `left_anti` idempotency...');
        }, 2200));

        timeouts.push(setTimeout(() => {
            addLog('SUCCESS', 'Stage 3 OK: Bronze Delta committed with `_metadata` lineage & schema evolution.');
            lineEls[1].classList.remove('transmitting');
            nodeEls[2].classList.remove('processing-node');
            nodeEls[2].classList.add('active-node');
            badgeEls[2].textContent = 'Bronze OK';

            lineEls[2].classList.add('transmitting');
            nodeEls[3].classList.add('processing-node');
            badgeEls[3].textContent = '11 DQ Checks';
            updateGauge(88.5, 'Quarantine Audit', '#f59e0b', 'Silver + Quarantine');
            addLog('WARN', 'Stage 4: `02_silver_transform` flagged 1 malformed row -> routed to `quarantine_daily_logs`; clean rows merged via `MERGE INTO`.');
        }, 3550));

        timeouts.push(setTimeout(() => {
            lineEls[2].classList.remove('transmitting');
            nodeEls[3].classList.remove('processing-node');
            nodeEls[3].classList.add('active-node');
            badgeEls[3].textContent = 'Merged OK';

            lineEls[3].classList.add('transmitting');
            nodeEls[4].classList.add('processing-node');
            badgeEls[4].textContent = 'Gold + Guard';
            addLog('INFO', 'Stage 5: Refreshing Gold streaks/rolling windows & verifying SQL Guard (`SELECT`-only, Gold allowlist)...');
        }, 4800));

        timeouts.push(setTimeout(() => {
            lineEls[3].classList.remove('transmitting');
            nodeEls[4].classList.remove('processing-node');
            nodeEls[4].classList.add('active-node');
            badgeEls[4].textContent = 'AI Ready';

            updateGauge(100.0, '11/11 DQ PASSED', '#10b981', 'Gold + SQL Guard Live');
            if (statusText) statusText.textContent = 'COMPLETED: MYDATAHUB MEDALLION GREEN — GOLD & AI READY';
            addLog('SUCCESS', '=== MYDATAHUB RUN COMPLETE: Bronze -> Silver (Quarantine) -> Gold synced. SQL Guard active. ===');
            if (triggerBtn) triggerBtn.disabled = false;
            isRunning = false;
        }, 6050));
    }

    function runEtlSimulation() {
        if (statusText) statusText.textContent = 'RUNNING: PRODUCER–CONSUMER AIRFLOW BATCH ETL';
        addLog('INFO', 'Triggering Producer–Consumer DAG `etl_producer_consumer_v2` (Batch #31)...');
        updateGauge(25.0, 'Extracting Batch', '#38bdf8', 'API Producer');

        nodeEls[0].classList.add('processing-node');
        badgeEls[0].textContent = 'Polling API';
        addLog('INFO', 'Producer Task: Pulling 150+ records from external REST API...');

        timeouts.push(setTimeout(() => {
            nodeEls[0].classList.remove('processing-node');
            nodeEls[0].classList.add('active-node');
            badgeEls[0].textContent = '150+ Recs OK';
            lineEls[0].classList.add('transmitting');
            addLog('SUCCESS', 'Producer Task Complete: Payload emitted to Airflow sensor.');

            nodeEls[1].classList.add('processing-node');
            badgeEls[1].textContent = 'DAG Triggered';
            updateGauge(50.0, 'DAG Orchestrating', '#38bdf8', 'Airflow Scheduler');
            addLog('INFO', 'Airflow DAG: ExternalTaskSensor & dependency checks passed (Retries: 0).');
        }, 1050));

        timeouts.push(setTimeout(() => {
            lineEls[0].classList.remove('transmitting');
            nodeEls[1].classList.remove('processing-node');
            nodeEls[1].classList.add('active-node');
            badgeEls[1].textContent = 'Deps Verified';

            lineEls[1].classList.add('transmitting');
            nodeEls[2].classList.add('processing-node');
            badgeEls[2].textContent = 'Staging S3';
            updateGauge(70.0, 'S3 Bucket Ready', '#38bdf8', 'AWS S3 Lake');
            addLog('INFO', 'AWS S3: Batch landed cleanly in S3 raw zone.');
        }, 2200));

        timeouts.push(setTimeout(() => {
            lineEls[1].classList.remove('transmitting');
            nodeEls[2].classList.remove('processing-node');
            nodeEls[2].classList.add('active-node');
            badgeEls[2].textContent = 'S3 Staged';

            lineEls[2].classList.add('transmitting');
            nodeEls[3].classList.add('processing-node');
            badgeEls[3].textContent = 'Transforming';
            updateGauge(88.0, 'PySpark Cleaning', '#38bdf8', 'PySpark + Pandas');
            addLog('INFO', 'Consumer Task: PySpark & Pandas running schema validation, type casting & deduplication...');
        }, 3450));

        timeouts.push(setTimeout(() => {
            lineEls[2].classList.remove('transmitting');
            nodeEls[3].classList.remove('processing-node');
            nodeEls[3].classList.add('active-node');
            badgeEls[3].textContent = 'Validated';

            lineEls[3].classList.add('transmitting');
            nodeEls[4].classList.add('processing-node');
            badgeEls[4].textContent = 'Upserting';
            addLog('INFO', 'Consumer Load: Executing idempotent PostgreSQL upsert...');
        }, 4700));

        timeouts.push(setTimeout(() => {
            lineEls[3].classList.remove('transmitting');
            nodeEls[4].classList.remove('processing-node');
            nodeEls[4].classList.add('active-node');
            badgeEls[4].textContent = 'Committed';

            updateGauge(100.0, '100% HEALTHY', '#10b981', 'Idempotent Load OK');
            if (statusText) statusText.textContent = 'COMPLETED: PRODUCER–CONSUMER DAG GREEN (100% IDEMPOTENT)';
            addLog('SUCCESS', '=== BATCH #31 COMPLETED: 150+ records committed idempotently to PostgreSQL. ===');
            if (triggerBtn) triggerBtn.disabled = false;
            isRunning = false;
        }, 5900));
    }

    modeBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
            const newMode = btn.getAttribute('data-mode');
            if (!newMode || newMode === currentMode) return;
            modeBtns.forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            currentMode = newMode;
            resetPipeline();
            if (logStream) {
                logStream.innerHTML = `<div class="sim-log-row"><span class="log-time">[SYSTEM]</span> ${modes[currentMode].idleLog}</div>`;
            }
        });
    });

    if (triggerBtn) triggerBtn.addEventListener('click', runPipeline);
    if (resetBtn) resetBtn.addEventListener('click', resetPipeline);
    if (clearLogsBtn) {
        clearLogsBtn.addEventListener('click', () => {
            if (logStream) {
                logStream.innerHTML = `<div class="sim-log-row"><span class="log-time">[SYSTEM]</span> Logs cleared. ${modes[currentMode].idleLog}</div>`;
            }
        });
    }

    applyModeUI(currentMode);
}

/* ==========================================================================
   10. Copy to Clipboard with Toast Notification
   ========================================================================== */
function initCopyActions() {
    const copyBtns = document.querySelectorAll('.copy-btn[data-copy]');
    const toast = document.getElementById('toast');
    const toastText = document.getElementById('toast-text');
    let toastTimeout;

    function showToast(msg) {
        if (!toast || !toastText) return;
        toastText.textContent = msg;
        toast.classList.add('show');
        clearTimeout(toastTimeout);
        toastTimeout = setTimeout(() => {
            toast.classList.remove('show');
        }, 2800);
    }

    copyBtns.forEach((btn) => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const textToCopy = btn.getAttribute('data-copy');
            if (!textToCopy) return;

            navigator.clipboard.writeText(textToCopy).then(() => {
                showToast(`Copied ${textToCopy} to clipboard!`);
                const icon = btn.querySelector('i');
                if (icon) {
                    icon.className = 'fa-solid fa-check';
                    setTimeout(() => {
                        icon.className = 'fa-regular fa-copy';
                    }, 1800);
                }
            }).catch(() => {
                showToast('Unable to copy to clipboard');
            });
        });
    });
}

/* ==========================================================================
   11. Contact Transmission Form (Direct Mailto Relay)
   ========================================================================== */
function initContactForm() {
    const form = document.getElementById('contact-form');
    const feedback = document.getElementById('form-feedback');
    const submitBtn = document.getElementById('form-submit-btn');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = form.querySelector('#contact-name').value.trim();
        const email = form.querySelector('#contact-email').value.trim();
        const subject = form.querySelector('#contact-subject').value.trim();
        const message = form.querySelector('#contact-message').value.trim();

        if (!name || !email || !message) {
            showFeedback('error', 'Please fill in all required fields.');
            return;
        }

        submitBtn.classList.add('is-transmitting');
        submitBtn.disabled = true;

        const mailSubject = encodeURIComponent(`[Portfolio] ${subject || 'Inquiry'} — from ${name}`);
        const mailBody = encodeURIComponent(`From: ${name} (${email})\n\n${message}`);
        const mailtoUri = `mailto:ayushnagrascr@gmail.com?subject=${mailSubject}&body=${mailBody}`;

        setTimeout(() => {
            submitBtn.classList.remove('is-transmitting');
            submitBtn.disabled = false;
            window.location.href = mailtoUri;
            showFeedback('success', `Email draft prepared for ${name}! Your mail client is opening to send directly to ayushnagrascr@gmail.com.`);
            form.reset();
        }, 700);
    });

    function showFeedback(type, text) {
        if (!feedback) return;
        feedback.className = `form-feedback ${type}`;
        feedback.textContent = text;
        setTimeout(() => {
            feedback.style.display = 'none';
            feedback.className = 'form-feedback';
        }, 6500);
    }
}

/* ==========================================================================
   12. Navigation & Active Section Spy
   ========================================================================== */
function initNavigation() {
    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');

    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            const isOpen = navMenu.classList.toggle('open');
            mobileToggle.classList.toggle('active');
            mobileToggle.setAttribute('aria-expanded', isOpen);
        });
    }

    navLinks.forEach((link) => {
        link.addEventListener('click', () => {
            if (navMenu && navMenu.classList.contains('open')) {
                navMenu.classList.remove('open');
                mobileToggle.classList.remove('active');
                mobileToggle.setAttribute('aria-expanded', 'false');
            }
        });
    });

    window.addEventListener('scroll', () => {
        let current = '';
        const scrollY = window.pageYOffset;

        sections.forEach((section) => {
            const sectionTop = section.offsetTop - 130;
            const sectionHeight = section.offsetHeight;
            if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach((link) => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    }, { passive: true });
}

/* ==========================================================================
   13. Scroll to Top Floating Button
   ========================================================================== */
function initScrollTop() {
    const btn = document.getElementById('scroll-top-btn');
    if (!btn) return;

    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 450) {
            btn.classList.add('visible');
        } else {
            btn.classList.remove('visible');
        }
    }, { passive: true });

    btn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}
