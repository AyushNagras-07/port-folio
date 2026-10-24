/**
 * AYUSH NAGRAS — DATA ENGINEERING & BACKEND SYSTEMS PORTFOLIO
 * High-performance interactive data streams, DAG simulator & terminal engine
 */

document.addEventListener('DOMContentLoaded', () => {
    initDataStreamCanvas();
    initTypewriter();
    initInteractiveTerminal();
    initMetricsCounter();
    initPipelineSimulator();
    initCardSpotlight();
    initCopyActions();
    initContactForm();
    initNavigation();
    initScrollTop();
});

/* ==========================================================================
   1. Data Stream Canvas (Distributed Nodes & Flowing Packets)
   ========================================================================== */
function initDataStreamCanvas() {
    const canvas = document.getElementById('data-stream-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let width, height;
    let nodes = [];
    let packets = [];
    const nodeCount = 45;
    let mouse = { x: null, y: null, radius: 140 };

    function resize() {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
        createNodes();
    }

    class Node {
        constructor() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.vx = (Math.random() - 0.5) * 0.6;
            this.vy = (Math.random() - 0.5) * 0.6;
            this.radius = Math.random() * 2 + 1.2;
            this.isHub = Math.random() < 0.15;
            if (this.isHub) this.radius = 3.5;
        }

        update() {
            this.x += this.vx;
            this.y += this.vy;

            if (this.x < 0 || this.x > width) this.vx *= -1;
            if (this.y < 0 || this.y > height) this.vy *= -1;

            if (mouse.x !== null) {
                const dx = mouse.x - this.x;
                const dy = mouse.y - this.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < mouse.radius) {
                    const angle = Math.atan2(dy, dx);
                    this.x -= Math.cos(angle) * 1.5;
                    this.y -= Math.sin(angle) * 1.5;
                }
            }
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.fillStyle = this.isHub ? '#10b981' : '#38bdf8';
            ctx.shadowBlur = this.isHub ? 12 : 6;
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
            this.speed = Math.random() * 0.015 + 0.008;
            this.color = Math.random() > 0.4 ? '#38bdf8' : '#10b981';
        }

        update() {
            this.progress += this.speed;
        }

        draw() {
            const x = this.from.x + (this.to.x - this.from.x) * this.progress;
            const y = this.from.y + (this.to.y - this.from.y) * this.progress;
            ctx.beginPath();
            ctx.arc(x, y, 2.2, 0, Math.PI * 2);
            ctx.fillStyle = this.color;
            ctx.shadowBlur = 8;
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
    });
    window.addEventListener('mouseout', () => {
        mouse.x = null;
        mouse.y = null;
    });

    resize();

    // Spawn packets along connected nodes
    setInterval(() => {
        if (nodes.length < 2) return;
        const from = nodes[Math.floor(Math.random() * nodes.length)];
        let nearest = null;
        let minDist = 180;
        for (let other of nodes) {
            if (other === from) continue;
            const dist = Math.hypot(from.x - other.x, from.y - other.y);
            if (dist < minDist) {
                minDist = dist;
                nearest = other;
            }
        }
        if (nearest && packets.length < 25) {
            packets.push(new Packet(from, nearest));
        }
    }, 400);

    function animate() {
        ctx.clearRect(0, 0, width, height);

        // Draw connections
        for (let i = 0; i < nodes.length; i++) {
            for (let j = i + 1; j < nodes.length; j++) {
                const dist = Math.hypot(nodes[i].x - nodes[j].x, nodes[i].y - nodes[j].y);
                if (dist < 140) {
                    const alpha = (1 - dist / 140) * 0.18;
                    ctx.beginPath();
                    ctx.moveTo(nodes[i].x, nodes[i].y);
                    ctx.lineTo(nodes[j].x, nodes[j].y);
                    ctx.strokeStyle = `rgba(56, 189, 248, ${alpha})`;
                    ctx.lineWidth = 1;
                    ctx.stroke();
                }
            }
        }

        // Update and draw nodes
        nodes.forEach(node => {
            node.update();
            node.draw();
        });

        // Update and draw packets
        for (let i = packets.length - 1; i >= 0; i--) {
            const p = packets[i];
            p.update();
            p.draw();
            if (p.progress >= 1) {
                packets.splice(i, 1);
            }
        }

        requestAnimationFrame(animate);
    }

    animate();
}

/* ==========================================================================
   2. Dynamic Typewriter Effect
   ========================================================================== */
function initTypewriter() {
    const target = document.getElementById('typewriter-text');
    if (!target) return;

    const phrases = [
        "Building End-to-End ETL Pipelines with Apache Airflow",
        "Distributed Data Cleansing with PySpark & Spark",
        "Scaling Production Billing Systems @ Bynry Inc.",
        "Partitioned Parquet Lakes & PostgreSQL Query Optimization",
        "Automating Cloud Batch Ingestion on AWS S3 & Lambda",
        "Solved 250+ Algorithmic Challenges (LeetCode / CodeChef)"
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
            delay = 35;
        } else {
            target.textContent = current.substring(0, charIndex + 1);
            charIndex++;
            delay = 85;
        }

        if (!isDeleting && charIndex === current.length) {
            isDeleting = true;
            delay = 2000; // Pause at full phrase
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            delay = 500;
        }

        setTimeout(tick, delay);
    }

    setTimeout(tick, 600);
}

/* ==========================================================================
   3. Interactive CLI Control Console
   ========================================================================== */
function initInteractiveTerminal() {
    const input = document.getElementById('term-input');
    const history = document.getElementById('term-history');
    const chips = document.querySelectorAll('.term-chip');
    if (!input || !history) return;

    const commands = {
        'help': `Available system commands:
  • <span class="json-key">whoami</span>       : Profile overview & credentials
  • <span class="json-key">skills</span>       : Comprehensive technical stack & tools
  • <span class="json-key">experience</span>   : Work experience at Bynry Inc.
  • <span class="json-key">projects</span>     : Key production data pipelines
  • <span class="json-key">airflow</span>      : Show active Airflow DAG telemetry
  • <span class="json-key">spark</span>        : PySpark distributed engine metrics
  • <span class="json-key">metrics</span>      : Quantitative production impact stats
  • <span class="json-key">contact</span>      : Direct reach-out channels
  • <span class="json-key">resume</span>       : Download / view latest resume PDF
  • <span class="json-key">clear</span>        : Clear terminal screen`,

        'whoami': `<div class="term-json">{
  <span class="json-key">"name"</span>: <span class="json-val">"Ayush Pravin Nagras"</span>,
  <span class="json-key">"degree"</span>: <span class="json-val">"B.Tech in Electronics & Telecommunication"</span>,
  <span class="json-key">"institution"</span>: <span class="json-val">"MIT Academy of Engineering, Pune (2023 - 2027)"</span>,
  <span class="json-key">"cgpa"</span>: <span class="json-val">"8.55 / 10"</span>,
  <span class="json-key">"role"</span>: <span class="json-val">"Backend Engineering Intern @ Bynry Inc."</span>,
  <span class="json-key">"status"</span>: <span class="json-val">"Open for Data Engineering & Distributed Systems roles"</span>
}</div>`,

        'cat skills': `<div class="term-json">{
  <span class="json-key">"Data Engineering"</span>: [<span class="json-val">"PySpark"</span>, <span class="json-val">"Apache Spark"</span>, <span class="json-val">"Apache Airflow"</span>, <span class="json-val">"ETL Pipelines"</span>, <span class="json-val">"Data Validation"</span>],
  <span class="json-key">"Databases"</span>: [<span class="json-val">"PostgreSQL"</span>, <span class="json-val">"MySQL"</span>, <span class="json-val">"MariaDB"</span>, <span class="json-val">"MongoDB"</span>, <span class="json-val">"Parquet"</span>],
  <span class="json-key">"Cloud & Big Data"</span>: [<span class="json-val">"AWS (S3, EC2, Lambda)"</span>, <span class="json-val">"Distributed Processing"</span>, <span class="json-val">"Data Lakes"</span>, <span class="json-val">"Linux"</span>],
  <span class="json-key">"Languages"</span>: [<span class="json-val">"Python"</span>, <span class="json-val">"SQL"</span>, <span class="json-val">"JavaScript (Basics)"</span>],
  <span class="json-key">"Backend Frameworks"</span>: [<span class="json-val">"Django"</span>, <span class="json-val">"Django REST Framework"</span>, <span class="json-val">"Django ORM"</span>]
}</div>`,

        'skills': 'cat skills',

        'cat experience': `<div class="term-json">{
  <span class="json-key">"company"</span>: <span class="json-val">"Bynry Inc. (Pune, India)"</span>,
  <span class="json-key">"role"</span>: <span class="json-val">"Backend Engineering Intern"</span>,
  <span class="json-key">"tenure"</span>: <span class="json-val">"May 2026 - Present"</span>,
  <span class="json-key">"impact_metrics"</span>: {
    <span class="json-key">"utility_accounts_handled"</span>: <span class="json-val">"30,000 - 40,000+ accounts in production"</span>,
    <span class="json-key">"latency_cut"</span>: <span class="json-val">"-0.5s avg query execution time reduction"</span>,
    <span class="json-key">"bugs_resolved"</span>: <span class="json-val">"100+ production defects through testing & reviews"</span>
  },
  <span class="json-key">"shipped_features"</span>: [<span class="json-val">"Activity Logs"</span>, <span class="json-val">"Billing Templates"</span>, <span class="json-val">"Printing & Distribution Workflows"</span>]
}</div>`,

        'experience': 'cat experience',

        'projects': `Active Engineered Pipelines:
  1. <strong style="color:var(--cyan-primary)">Airflow-Based Producer-Consumer ETL Pipeline</strong>
     • Automated API -> AWS S3 batch ingestion (150+ recs / batch across 30+ runs)
     • PySpark & Pandas schema validation and cleaning
     • Full DAG idempotency & automated retry recovery
  2. <strong style="color:var(--emerald-primary)">Social Media Analytics Data Pipeline</strong>
     • 150k+ records ingested & transformed
     • 30-35% duplicate reduction via PySpark deduplication
     • Partitioned Parquet & PostgreSQL storage (-2 to -5s query time)
  3. <strong style="color:var(--amber-spark)">Neuro-Responsive AI System</strong>
     • Multi-sensor biosignal acquisition on ESP32 (EEG, EMG, ECG, EOG)
     • Real-time distributed stream processing in PySpark`,

        'pipelines': 'projects',

        'airflow status': `<div style="color:var(--emerald-primary); margin:6px 0;">
  [DAG: batch_producer_consumer_v2]  STATUS: SUCCESS (Schedule: @hourly)
  [DAG: social_media_lake_ingest]   STATUS: RUNNING (150,000 records processed)
  [DAG: utility_activity_logging]    STATUS: HEALTHY (Latency: 0.12s)
  All 12 Airflow workers operating normally.
</div>`,

        'airflow': 'airflow status',

        'spark': `<div style="color:var(--cyan-primary); margin:6px 0;">
  PySpark Cluster Context:
  • Master: spark://cluster-master:7077
  • Active Workers: 4 Nodes (16 Cores, 64 GB Memory)
  • Deduplication Algorithm: Window Partition Key Hash
  • Average Shuffle Read: 142 MB/batch
</div>`,

        'pyspark': 'spark',

        'metrics': `Production Quantitative Highlights:
  • <span class="json-key">Accounts</span>: 30,000-40,000+ Production Utility Accounts
  • <span class="json-key">Throughput</span>: 150,000+ Records Ingested & Transformed
  • <span class="json-key">Latency</span>: -0.5s Latency Cut in Core Billing APIs
  • <span class="json-key">Deduplication</span>: 30-35% Dirty / Duplicate Records Cut
  • <span class="json-key">Problem Solving</span>: 250+ LeetCode / CodeChef Problems Solved
  • <span class="json-key">Academics</span>: 8.55 CGPA @ MITAOE Pune`,

        'contact': `Direct Communication Lines:
  • Email   : <a href="mailto:ayushnagrascr@gmail.com" style="color:var(--cyan-primary)">ayushnagrascr@gmail.com</a>
  • Phone   : <a href="tel:+918668402958" style="color:var(--cyan-primary)">+91 8668402958</a>
  • LinkedIn: <a href="https://www.linkedin.com/in/ayush-nagras-b726822a3" target="_blank" style="color:var(--cyan-primary)">linkedin.com/in/ayush-nagras-b726822a3</a>
  • GitHub  : <a href="https://github.com/AyushNagras-07" target="_blank" style="color:var(--cyan-primary)">github.com/AyushNagras-07</a>
  • LeetCode: <a href="https://leetcode.com/wsBKTxARVI" target="_blank" style="color:var(--cyan-primary)">leetcode.com/wsBKTxARVI</a>`,

        'resume': `Opening resume PDF... <a href="Ayush_Nagras_Resume.pdf" target="_blank" style="color:var(--emerald-primary); text-decoration:underline;">Click here to download Ayush_Nagras_Resume.pdf</a>`
    };

    function executeCommand(rawCmd) {
        const cmd = rawCmd.trim().toLowerCase();
        if (!cmd) return;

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
        }
    });

    chips.forEach(chip => {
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
   4. Live Telemetry / Metrics Counter
   ========================================================================== */
function initMetricsCounter() {
    const cards = document.querySelectorAll('.metric-card');
    let hasAnimated = false;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !hasAnimated) {
                hasAnimated = true;
                animateMetrics();
            }
        });
    }, { threshold: 0.3 });

    cards.forEach(card => observer.observe(card));

    function animateMetrics() {
        const numbers = document.querySelectorAll('.metric-number');
        numbers.forEach(el => {
            const target = parseFloat(el.getAttribute('data-target'));
            const suffix = el.getAttribute('data-suffix') || '';
            const prefix = el.getAttribute('data-prefix') || '';
            const decimal = parseInt(el.getAttribute('data-decimal') || '0', 10);
            const duration = 1800;
            const startTime = performance.now();

            function updateCounter(currentTime) {
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);
                // Ease out cubic
                const easeOut = 1 - Math.pow(1 - progress, 3);
                const currentVal = target * easeOut;

                if (target >= 10000) {
                    if (target === 40000) {
                        el.textContent = `30k-40k${suffix}`;
                    } else if (target === 150000) {
                        const val = Math.floor(currentVal / 1000);
                        el.textContent = `${val}k${suffix}`;
                    }
                } else if (decimal > 0) {
                    el.textContent = `${prefix}${currentVal.toFixed(decimal)}${suffix}`;
                } else {
                    el.textContent = `${prefix}${Math.floor(currentVal)}${suffix}`;
                }

                if (progress < 1) {
                    requestAnimationFrame(updateCounter);
                } else {
                    if (target === 40000) el.textContent = `30k-40k+`;
                    else if (target === 150000) el.textContent = `150k+`;
                    else if (decimal > 0) el.textContent = `${prefix}${target.toFixed(decimal)}${suffix}`;
                    else el.textContent = `${prefix}${target}${suffix}`;
                }
            }

            requestAnimationFrame(updateCounter);
        });
    }
}

/* ==========================================================================
   5. Interactive Data Pipeline Architecture Simulator
   ========================================================================== */
function initPipelineSimulator() {
    const triggerBtn = document.getElementById('trigger-pipeline-btn');
    const resetBtn = document.getElementById('reset-pipeline-btn');
    const clearLogsBtn = document.getElementById('clear-sim-logs');
    const statusText = document.getElementById('pipeline-status-text');
    const logStream = document.getElementById('sim-log-stream');

    const nodes = {
        sources: document.getElementById('node-sources'),
        airflow: document.getElementById('node-airflow'),
        pyspark: document.getElementById('node-pyspark'),
        warehouse: document.getElementById('node-warehouse'),
        analytics: document.getElementById('node-analytics')
    };

    const badges = {
        sources: document.getElementById('badge-sources'),
        airflow: document.getElementById('badge-airflow'),
        pyspark: document.getElementById('badge-pyspark'),
        warehouse: document.getElementById('badge-warehouse'),
        analytics: document.getElementById('badge-analytics')
    };

    const lines = [
        document.getElementById('line-1'),
        document.getElementById('line-2'),
        document.getElementById('line-3'),
        document.getElementById('line-4')
    ];

    let isRunning = false;
    let timeouts = [];

    function addLog(type, text) {
        if (!logStream) return;
        const now = new Date();
        const timeStr = now.toTimeString().split(' ')[0] + '.' + String(now.getMilliseconds()).padStart(3, '0');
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
        timeouts.forEach(t => clearTimeout(t));
        timeouts = [];
        isRunning = false;

        Object.values(nodes).forEach(n => {
            if (n) {
                n.classList.remove('active-node', 'processing-node');
            }
        });

        lines.forEach(l => {
            if (l) l.classList.remove('transmitting');
        });

        if (badges.sources) badges.sources.textContent = 'Ready';
        if (badges.airflow) badges.airflow.textContent = 'Scheduled';
        if (badges.pyspark) badges.pyspark.textContent = 'Idle';
        if (badges.warehouse) badges.warehouse.textContent = 'Standing By';
        if (badges.analytics) badges.analytics.textContent = 'Connected';

        if (statusText) statusText.textContent = 'PIPELINE IDLE: READY FOR EXECUTION';
        if (triggerBtn) triggerBtn.disabled = false;
    }

    function runPipeline() {
        if (isRunning) return;
        isRunning = true;
        if (triggerBtn) triggerBtn.disabled = true;

        if (statusText) statusText.textContent = 'PIPELINE ACTIVE: BATCH RUN IN PROGRESS';
        addLog('INFO', 'Triggering DAG run: `dag_batch_producer_consumer_v2` with run_id: `manual__' + Date.now() + '`');

        // Step 1: Ingestion Sources
        nodes.sources.classList.add('processing-node');
        badges.sources.textContent = 'Extracting';
        addLog('INFO', 'Stage 1: Extracting batch records from REST API endpoints & AWS S3 bucket...');

        timeouts.push(setTimeout(() => {
            nodes.sources.classList.remove('processing-node');
            nodes.sources.classList.add('active-node');
            badges.sources.textContent = '150+ Recs OK';
            lines[0].classList.add('transmitting');
            addLog('SUCCESS', 'Stage 1 Complete: 150+ raw records ingested without transport errors.');

            // Step 2: Airflow Orchestration
            nodes.airflow.classList.add('processing-node');
            badges.airflow.textContent = 'Validating DAG';
            addLog('INFO', 'Stage 2: Airflow FileSensor detected new batch. Triggering downstream consumer task.');
        }, 1100));

        // Step 3: PySpark Distributed Processing
        timeouts.push(setTimeout(() => {
            lines[0].classList.remove('transmitting');
            nodes.airflow.classList.remove('processing-node');
            nodes.airflow.classList.add('active-node');
            badges.airflow.textContent = 'DAG Passed';

            lines[1].classList.add('transmitting');
            nodes.pyspark.classList.add('processing-node');
            badges.pyspark.textContent = 'Cleansing';
            addLog('INFO', 'Stage 3: Initializing PySpark distributed workers. Running schema assertion & null checks...');
        }, 2200));

        // Step 4: Spark Deduplication & Parquet Write
        timeouts.push(setTimeout(() => {
            addLog('SUCCESS', 'Stage 3 Processing: PySpark deduplication filter removed 34.2% duplicate records.');
            lines[1].classList.remove('transmitting');
            nodes.pyspark.classList.remove('processing-node');
            nodes.pyspark.classList.add('active-node');
            badges.pyspark.textContent = '-34% Cleaned';

            lines[2].classList.add('transmitting');
            nodes.warehouse.classList.add('processing-node');
            badges.warehouse.textContent = 'Upserting';
            addLog('INFO', 'Stage 4: Writing partitioned Parquet files to S3 Lake and idempotent upsert into PostgreSQL...');
        }, 3600));

        // Step 5: Downstream Consumer / Analytics Query
        timeouts.push(setTimeout(() => {
            lines[2].classList.remove('transmitting');
            nodes.warehouse.classList.remove('processing-node');
            nodes.warehouse.classList.add('active-node');
            badges.warehouse.textContent = 'Written (0.42s)';
            addLog('SUCCESS', 'Stage 4 Complete: PostgreSQL tables updated with indexed partitioning. Query speedup: 3.4x.');

            lines[3].classList.add('transmitting');
            nodes.analytics.classList.add('processing-node');
            badges.analytics.textContent = 'Serving APIs';
            addLog('INFO', 'Stage 5: High-traffic billing endpoints refreshed. 30k+ active utility accounts synced.');
        }, 4900));

        // Complete!
        timeouts.push(setTimeout(() => {
            lines[3].classList.remove('transmitting');
            nodes.analytics.classList.remove('processing-node');
            nodes.analytics.classList.add('active-node');
            badges.analytics.textContent = 'Live Synced';

            if (statusText) statusText.textContent = 'PIPELINE COMPLETED: ALL DAG NODES GREEN (100% SUCCESS)';
            addLog('SUCCESS', '=== DAG RUN COMPLETED SUCCESSFULLY in 5.82s. 0 Transient Failures. ===');
            if (triggerBtn) triggerBtn.disabled = false;
            isRunning = false;
        }, 6200));
    }

    if (triggerBtn) triggerBtn.addEventListener('click', runPipeline);
    if (resetBtn) resetBtn.addEventListener('click', resetPipeline);
    if (clearLogsBtn) {
        clearLogsBtn.addEventListener('click', () => {
            if (logStream) {
                logStream.innerHTML = '<div class="sim-log-row"><span class="log-time">[SYSTEM]</span> Telemetry logs cleared. Pipeline standby.</div>';
            }
        });
    }
}

/* ==========================================================================
   6. Card Spotlight / Specular Glow Effect
   ========================================================================== */
function initCardSpotlight() {
    const cards = document.querySelectorAll('.glass-card');
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
        });
    });
}

/* ==========================================================================
   7. Copy to Clipboard with Toast Notification
   ========================================================================== */
function initCopyActions() {
    const copyBtns = document.querySelectorAll('.copy-btn');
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

    copyBtns.forEach(btn => {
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
                showToast(`Failed to copy to clipboard`);
            });
        });
    });
}

/* ==========================================================================
   8. Contact Transmission Form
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

        // Simulate network payload transmission
        setTimeout(() => {
            submitBtn.classList.remove('is-transmitting');
            submitBtn.disabled = false;
            showFeedback('success', `Transmission delivered! Thank you ${name}, I will respond to ${email} promptly.`);
            form.reset();
        }, 1200);
    });

    function showFeedback(type, text) {
        if (!feedback) return;
        feedback.className = `form-feedback ${type}`;
        feedback.textContent = text;
        setTimeout(() => {
            feedback.style.display = 'none';
            feedback.className = 'form-feedback';
        }, 6000);
    }
}

/* ==========================================================================
   9. Navigation & Active Section Spy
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

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu && navMenu.classList.contains('open')) {
                navMenu.classList.remove('open');
                mobileToggle.classList.remove('active');
                mobileToggle.setAttribute('aria-expanded', 'false');
            }
        });
    });

    // ScrollSpy
    window.addEventListener('scroll', () => {
        let current = '';
        const scrollY = window.pageYOffset;

        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.offsetHeight;
            if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    }, { passive: true });
}

/* ==========================================================================
   10. Scroll to Top Floating Button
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
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}
