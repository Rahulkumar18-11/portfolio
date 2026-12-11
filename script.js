/* ==========================================================================
   Rahul Kumar Portfolio — Interactive Controls & Architecture Demos
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const root = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');
  const themeIcon = document.getElementById('themeIcon');
  const themeLabel = document.getElementById('themeLabel');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const navMenu = document.getElementById('navMenu');
  const toast = document.getElementById('toast');
  const yearSpan = document.getElementById('yearSpan');

  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  /* ------------------------------------------------------------------------
     1. Toast Notification Helper
     ------------------------------------------------------------------------ */
  let toastTimer = null;
  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, 2400);
  }

  /* ------------------------------------------------------------------------
     2. Theme Toggle (Editorial Light <-> Dark Control-Plane)
     ------------------------------------------------------------------------ */
  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    if (theme === 'dark') {
      themeIcon.innerHTML = '&#9728;';
      themeLabel.textContent = 'LIGHT';
    } else {
      themeIcon.innerHTML = '&#9790;';
      themeLabel.textContent = 'DARK';
    }
  }

  const savedTheme = localStorage.getItem('rk_portfolio_theme');
  applyTheme(savedTheme === 'dark' ? 'dark' : 'light');

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      localStorage.setItem('rk_portfolio_theme', next);
      showToast(`Switched to ${next === 'dark' ? 'Dark Control-Plane' : 'Light Blueprint'} mode`);
    });
  }

  /* ------------------------------------------------------------------------
     3. Mobile Navigation & CLI Quick Focus
     ------------------------------------------------------------------------ */
  if (mobileMenuBtn && navMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('open');
      mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
    });

    navMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  const cliToggleBtn = document.getElementById('cliToggleBtn');
  const consoleInput = document.getElementById('consoleInput');
  if (cliToggleBtn && consoleInput) {
    cliToggleBtn.addEventListener('click', () => {
      document.getElementById('overview')?.scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => consoleInput.focus(), 300);
    });
  }

  /* ------------------------------------------------------------------------
     4. Interactive Developer Console
     ------------------------------------------------------------------------ */
  const consoleOutput = document.getElementById('consoleOutput');
  const consoleForm = document.getElementById('consoleForm');

  const CLI_RESPONSES = {
    help: [
      'Available commands:',
      '  whoami     — Profile summary & target roles',
      '  skills     — Cloud, DevOps, Backend, Frontend & SQL stack',
      '  projects   — Quick Bite, Portfolio Website, Spotify Clone',
      '  education  — MCA (CU), BCA (KUK), Class XII',
      '  certs      — AWS Academy Cloud Foundations, ADCA, Photography',
      '  contact    — Email, phone, GitHub, LinkedIn',
      '  clear      — Reset terminal output',
    ].join('<br />'),
    whoami:
      '<strong>Rahul Kumar</strong> — Aspiring Cloud Developer<br />MCA (2025–2027) @ Chandigarh University, Mohali<br />Objective: Build, containerize, and deploy scalable cloud-based applications.',
    skills:
      '<strong>Cloud &amp; DevOps:</strong> Microsoft Azure, AWS (Cloud Foundations), Docker, Jenkins (CI/CD), Git &amp; GitHub<br /><strong>Languages &amp; Web:</strong> Java, JavaScript, SQL, Node.js, Express.js, RESTful APIs, React.js, HTML5, CSS3',
    projects:
      '1. <strong>Quick Bite</strong> (Feb–Apr 2026): Full-stack food delivery app — <a href="https://github.com/Rahulkumar18-11/food-delivery-app" target="_blank" rel="noopener noreferrer" style="color:#60a5fa">github.com/Rahulkumar18-11/food-delivery-app</a><br />2. <strong>Portfolio Website</strong> (May–Jun 2025): Responsive personal site — <a href="https://github.com/Rahulkumar18-11/portfolio" target="_blank" rel="noopener noreferrer" style="color:#60a5fa">github.com/Rahulkumar18-11/portfolio</a><br />3. <strong>Spotify Clone</strong> (Nov–Dec 2024): Interactive music player UI — <a href="https://github.com/Rahulkumar18-11/spotify" target="_blank" rel="noopener noreferrer" style="color:#60a5fa">github.com/Rahulkumar18-11/spotify</a>',
    education:
      '• MCA — Chandigarh University, Mohali (2025 – 2027, Current)<br />• BCA — Kurukshetra University (2022 – 2025)<br />• Class XII — Swami Vivekanand Public School (2021 – 2022)',
    certs:
      '• AWS Academy Graduate – Cloud Foundations (20 hours, Aug 2026)<br />• Advanced Diploma in Computer Applications (ADCA, 2022)<br />• Third Position – Photography Competition, Chandigarh University (2025)',
    contact:
      'Email: rk1144900@gmail.com | Phone: +91 8708097127<br />GitHub: github.com/Rahulkumar18-11 | LinkedIn: linkedin.com/in/rahulkumar-526546311',
  };

  function escapeHtml(str) {
    return str.replace(/[&<>"']/g, (ch) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    }[ch]));
  }

  function runCliCommand(rawCmd) {
    if (!consoleOutput) return;
    const cmd = rawCmd.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === 'clear') {
      consoleOutput.innerHTML =
        '<div class="console-line muted"># Console cleared. Type `help` or click a preset below.</div>';
      return;
    }

    const cmdLine = document.createElement('div');
    cmdLine.className = 'console-line';
    cmdLine.innerHTML = `<span class="prompt">$</span> ${escapeHtml(rawCmd.trim())}`;
    consoleOutput.appendChild(cmdLine);

    const resBlock = document.createElement('div');
    resBlock.className = 'console-result';
    if (CLI_RESPONSES[cmd]) {
      resBlock.innerHTML = CLI_RESPONSES[cmd];
    } else {
      resBlock.innerHTML = `Command not found: <code>${escapeHtml(cmd)}</code>. Try <code>help</code>, <code>skills</code>, <code>projects</code>, or <code>certs</code>.`;
    }
    consoleOutput.appendChild(resBlock);
    consoleOutput.scrollTop = consoleOutput.scrollHeight;
  }

  if (consoleForm && consoleInput) {
    consoleForm.addEventListener('submit', (e) => {
      e.preventDefault();
      runCliCommand(consoleInput.value);
      consoleInput.value = '';
    });
  }

  document.querySelectorAll('.preset-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const cmd = btn.getAttribute('data-cmd');
      if (cmd) runCliCommand(cmd);
    });
  });

  /* ------------------------------------------------------------------------
     5. Skills Category Filter Tabs
     ------------------------------------------------------------------------ */
  const filterTabs = document.querySelectorAll('.filter-tab');
  const skillCards = document.querySelectorAll('.skill-card');

  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const filter = tab.getAttribute('data-filter');

      filterTabs.forEach((t) => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');

      skillCards.forEach((card) => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          card.classList.remove('is-hidden');
        } else {
          card.classList.add('is-hidden');
        }
      });
    });
  });

  /* ------------------------------------------------------------------------
     6. Quick Bite — 3-Tier Architecture Inspector & Request Simulator
     ------------------------------------------------------------------------ */
  const TIER_INFO = {
    frontend: {
      tag: 'TIER 01 // PRESENTATION LAYER',
      text: 'Manages interactive menu browsing, cart state, user flows, and the admin order-tracking dashboard in React.js, communicating exclusively via REST APIs.',
    },
    backend: {
      tag: 'TIER 02 // APPLICATION & REST API LAYER',
      text: 'Node.js & Express.js server handling user authentication, menu/cart endpoints, order placement routes, and admin monitoring APIs cleanly decoupled from UI.',
    },
    database: {
      tag: 'TIER 03 // DATA PERSISTENCE LAYER',
      text: 'Structured database backend storing user profiles, menu catalog, active carts, and order histories—isolated for independent cloud deployment and scaling.',
    },
  };

  const archNodes = document.querySelectorAll('.arch-node');
  const archDetailTag = document.getElementById('archDetailTag');
  const archDetailText = document.getElementById('archDetailText');
  const archSimStatus = document.getElementById('archSimStatus');
  const simulateBtn = document.getElementById('simulateRequestBtn');
  const packet1 = document.getElementById('packet1');
  const packet2 = document.getElementById('packet2');

  function selectTier(tierKey) {
    const info = TIER_INFO[tierKey];
    if (!info) return;
    archNodes.forEach((n) => n.classList.toggle('active', n.dataset.tier === tierKey));
    if (archDetailTag) archDetailTag.textContent = info.tag;
    if (archDetailText) archDetailText.textContent = info.text;
  }

  archNodes.forEach((node) => {
    node.addEventListener('click', () => {
      selectTier(node.dataset.tier);
    });
  });

  let simRunning = false;
  if (simulateBtn) {
    simulateBtn.addEventListener('click', () => {
      if (simRunning) return;
      simRunning = true;
      simulateBtn.disabled = true;

      const nodeFrontend = document.querySelector('.arch-node[data-tier="frontend"]');
      const nodeBackend = document.querySelector('.arch-node[data-tier="backend"]');
      const nodeDatabase = document.querySelector('.arch-node[data-tier="database"]');

      const resetAnim = () => {
        [nodeFrontend, nodeBackend, nodeDatabase].forEach((n) => n?.classList.remove('pulse'));
        packet1?.classList.remove('flowing');
        packet2?.classList.remove('flowing');
      };

      resetAnim();
      selectTier('frontend');
      nodeFrontend?.classList.add('pulse');
      if (archSimStatus) {
        archSimStatus.textContent = 'POST /api/orders';
        archSimStatus.classList.add('live');
      }

      setTimeout(() => {
        packet1?.classList.add('flowing');
      }, 150);

      setTimeout(() => {
        nodeFrontend?.classList.remove('pulse');
        selectTier('backend');
        nodeBackend?.classList.add('pulse');
        if (archSimStatus) archSimStatus.textContent = 'VALIDATING & ROUTING';
      }, 850);

      setTimeout(() => {
        packet2?.classList.add('flowing');
      }, 1050);

      setTimeout(() => {
        nodeBackend?.classList.remove('pulse');
        selectTier('database');
        nodeDatabase?.classList.add('pulse');
        if (archSimStatus) archSimStatus.textContent = 'INSERT ORDER -> 201 CREATED';
      }, 1750);

      setTimeout(() => {
        nodeDatabase?.classList.remove('pulse');
        if (archSimStatus) {
          archSimStatus.textContent = '200 OK • ORDER TRACKED';
        }
        simRunning = false;
        simulateBtn.disabled = false;
      }, 2600);
    });
  }

  /* ------------------------------------------------------------------------
     7. Spotify Clone — Interactive Structured Track Controller
     ------------------------------------------------------------------------ */
  const tracks = [
    { title: 'Cloud Focus — Lo-Fi Session', meta: 'Track 01 / 03 • Structured Track Data' },
    { title: 'Docker Build — Synth Pulse', meta: 'Track 02 / 03 • JS Event Handling' },
    { title: 'Midnight Deploy — Ambient', meta: 'Track 03 / 03 • Responsive Player UI' },
  ];

  let currentTrackIndex = 0;
  let isPlaying = false;

  const trackTitle = document.getElementById('trackTitle');
  const trackArtist = document.getElementById('trackArtist');
  const playerStateTag = document.getElementById('playerStateTag');
  const playPauseBtn = document.getElementById('playPauseBtn');
  const prevTrackBtn = document.getElementById('prevTrackBtn');
  const nextTrackBtn = document.getElementById('nextTrackBtn');

  function renderPlayer() {
    const track = tracks[currentTrackIndex];
    if (trackTitle) trackTitle.textContent = track.title;
    if (trackArtist) trackArtist.textContent = track.meta;
    if (playerStateTag) playerStateTag.textContent = isPlaying ? 'PLAYING' : 'PAUSED';
    if (playPauseBtn) playPauseBtn.textContent = isPlaying ? 'Pause' : 'Play';
  }

  playPauseBtn?.addEventListener('click', () => {
    isPlaying = !isPlaying;
    renderPlayer();
  });

  prevTrackBtn?.addEventListener('click', () => {
    currentTrackIndex = (currentTrackIndex - 1 + tracks.length) % tracks.length;
    isPlaying = true;
    renderPlayer();
  });

  nextTrackBtn?.addEventListener('click', () => {
    currentTrackIndex = (currentTrackIndex + 1) % tracks.length;
    isPlaying = true;
    renderPlayer();
  });

  /* ------------------------------------------------------------------------
     8. Copy-to-Clipboard & Direct Mail Dispatch Form
     ------------------------------------------------------------------------ */
  document.querySelectorAll('[data-copy]').forEach((el) => {
    el.addEventListener('click', async () => {
      const value = el.getAttribute('data-copy');
      if (!value) return;
      try {
        await navigator.clipboard.writeText(value);
        showToast(`Copied to clipboard: ${value}`);
      } catch {
        showToast(`Contact: ${value}`);
      }
    });
  });

  const contactForm = document.getElementById('contactForm');
  const sendDirectBtn = document.getElementById('sendDirectBtn');
  const sendViaGmailBtn = document.getElementById('sendViaGmailBtn');
  const sendViaMailtoBtn = document.getElementById('sendViaMailtoBtn');
  const formStatus = document.getElementById('formStatus');

  const OWNER_EMAIL = 'rk1144900@gmail.com';

  function getFormPayload() {
    const name = document.getElementById('senderName')?.value.trim() || '';
    const email = document.getElementById('senderEmail')?.value.trim() || '';
    const customSubject = document.getElementById('messageSubject')?.value.trim() || '';
    const msg = document.getElementById('messageText')?.value.trim() || '';
    const subject = customSubject || (name ? `Portfolio Inquiry from ${name}` : 'Portfolio Inquiry for Rahul Kumar');
    const body = name || email || msg
      ? `From: ${name || 'Visitor'} (${email || 'No email provided'})\n\n${msg}`
      : '';
    return { name, email, subject, msg, body };
  }

  function showFormStatus(type, message) {
    if (!formStatus) return;
    formStatus.hidden = false;
    formStatus.className = `form-status mono ${type}`;
    formStatus.textContent = message;
  }

  sendViaGmailBtn?.addEventListener('click', () => {
    const { subject, body } = getFormPayload();
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(OWNER_EMAIL)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.open(gmailUrl, '_blank', 'noopener,noreferrer');
    showToast('Opened Gmail compose window.');
  });

  sendViaMailtoBtn?.addEventListener('click', () => {
    const { subject, body } = getFormPayload();
    window.location.href = `mailto:${OWNER_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    showToast('Opening your default email app.');
  });

  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const { name, email, subject, msg } = getFormPayload();

      if (sendDirectBtn) {
        sendDirectBtn.disabled = true;
        sendDirectBtn.querySelector('span').textContent = 'Sending...';
      }
      showFormStatus('', `Sending message to ${OWNER_EMAIL}...`);

      try {
        // 1. Try local/hosted Node.js + Nodemailer backend (/api/contact)
        const backendRes = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, email, subject, message: msg }),
        });

        const contentType = backendRes.headers.get('content-type') || '';
        if (contentType.includes('application/json')) {
          const backendData = await backendRes.json();
          if (backendRes.ok && backendData.ok) {
            showFormStatus('success', backendData.message || `Email delivered to ${OWNER_EMAIL}!`);
            showToast(`Email sent to ${OWNER_EMAIL}`);
            contactForm.reset();
            return;
          }
          if (backendRes.status === 503 && backendData.needsConfig) {
            showFormStatus(
              'error',
              `${backendData.message} Meanwhile, click "Compose in Gmail" below to send immediately.`
            );
            showToast('Add GMAIL_APP_PASSWORD in .env or use Compose in Gmail.');
            return;
          }
          if (backendRes.status >= 400 && backendRes.status < 500) {
            showFormStatus('error', backendData.message || 'Please check your input fields.');
            return;
          }
        }

        // 2. Static hosting fallback (e.g., GitHub Pages) via FormSubmit
        const fsRes = await fetch(`https://formsubmit.co/ajax/${OWNER_EMAIL}`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name,
            email,
            _replyto: email,
            _subject: subject,
            message: msg,
          }),
        });

        const fsData = await fsRes.json().catch(() => ({}));
        if (fsRes.ok && (fsData.success === 'true' || fsData.success === true)) {
          showFormStatus('success', `Message sent to ${OWNER_EMAIL}! (If this is the first live submission, check Gmail once to confirm FormSubmit activation.)`);
          showToast(`Message sent to ${OWNER_EMAIL}`);
          contactForm.reset();
        } else {
          throw new Error(fsData.message || 'Direct send unavailable');
        }
      } catch {
        showFormStatus('error', `Could not send automatically right now. Click "Compose in Gmail" or "Open Mail App" below to message ${OWNER_EMAIL} directly.`);
        showToast('Use "Compose in Gmail" below to send directly.');
      } finally {
        if (sendDirectBtn) {
          sendDirectBtn.disabled = false;
          sendDirectBtn.querySelector('span').textContent = 'Send Message Directly';
        }
      }
    });
  }
});
