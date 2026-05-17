// StarBuddy - Application Logic

const app = (() => {
  // --- State Management ---
  let state = {
    onboardingComplete: false,
    user: { name: '', avatar: 'cosmo', theme: 'space', level: 1, xp: 0, coins: 0, streak: 0, lastLogin: null },
    alarms: [
      { id: '1', time: '07:30', type: 'wake', challenge: 'math', active: true }
    ],
    routines: JSON.parse(JSON.stringify(DEFAULT_ROUTINES)), // Deep copy from data.js
    events: [],
    badges: JSON.parse(JSON.stringify(BADGES))
  };

  const THEME_KEYS = Object.keys(THEMES);

  // --- Persistence ---
  function loadState() {
    const saved = localStorage.getItem('starbuddy_state');
    if (saved) {
      state = { ...state, ...JSON.parse(saved) };
      // Ensure complex nested objects like routines aren't missing new fields
      if (!state.routines.morning) state.routines = JSON.parse(JSON.stringify(DEFAULT_ROUTINES));
    }
    checkDailyReset();
  }

  function saveState() {
    localStorage.setItem('starbuddy_state', JSON.stringify(state));
    updateUI();
  }

  function checkDailyReset() {
    const today = new Date().toDateString();
    if (state.user.lastLogin !== today) {
      if (state.user.lastLogin) {
        const last = new Date(state.user.lastLogin);
        const diff = (new Date() - last) / (1000 * 60 * 60 * 24);
        if (diff > 2) {
           state.user.streak = 0; // Reset streak if missed a day
        } else if (diff <= 2 && diff > 0) {
           state.user.streak += 1; // Increment streak
        }
      } else {
        state.user.streak = 1;
      }
      state.user.lastLogin = today;
      // Reset daily tasks
      Object.values(state.routines).forEach(r => r.tasks.forEach(t => t.done = false));
      saveState();
    }
  }

  // --- Initialization & UI ---
  function init() {
    loadState();
    applyTheme(state.user.theme);
    
    if (!state.onboardingComplete) {
      showScreen('screen-onboarding');
      renderOnboarding();
    } else {
      showScreen('screen-home');
      document.getElementById('bottom-nav').classList.add('visible');
    }
    
    // Start clock loop for alarms
    setInterval(checkAlarms, 1000);
    
    // Attach Global Listeners
    document.querySelectorAll('.nav-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        // Handled by navTo in HTML
      });
    });

    renderHome();
    renderAlarms();
    renderChecklist();
    renderCalendar();
  }

  function applyTheme(themeId) {
    const theme = THEMES[themeId] || THEMES['space'];
    const root = document.documentElement;
    root.style.setProperty('--bg-gradient', theme.bg);
    root.style.setProperty('--primary', theme.primary);
    root.style.setProperty('--secondary', theme.secondary);
    root.style.setProperty('--accent', theme.accent);
    root.style.setProperty('--card-bg', theme.card);
    root.style.setProperty('--glow', theme.glow);
  }

  function updateUI() {
    renderHome();
    renderChecklist();
  }

  // --- Navigation ---
  function showScreen(id) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    const screen = document.getElementById(id);
    if(screen) screen.classList.add('active');
  }

  function navTo(page) {
    SoundEngine.play('click');
    showScreen(`screen-${page}`);
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    document.getElementById(`nav-${page}`).classList.add('active');
    
    if (page === 'calendar') renderCalendar();
  }

  // --- Onboarding Logic ---
  let obStep = 1;
  function renderOnboarding() {
    // Avatars
    const avContainer = document.getElementById('ob-avatars');
    avContainer.innerHTML = AVATARS.filter(a => a.unlocked).map(a => `
      <div class="selectable-card ${state.user.avatar === a.id ? 'selected' : ''}" onclick="app.selectObAvatar('${a.id}')">
        <div class="emoji">${a.emoji}</div>
        <div style="font-weight:bold">${a.name}</div>
      </div>
    `).join('');

    // Themes
    const thContainer = document.getElementById('ob-themes');
    thContainer.innerHTML = THEME_KEYS.map(k => {
      const t = THEMES[k];
      return `
      <div class="selectable-card ${state.user.theme === k ? 'selected' : ''}" onclick="app.selectObTheme('${k}')">
        <div class="emoji">${t.emoji}</div>
        <div style="font-weight:bold">${t.name}</div>
      </div>
    `;
    }).join('');
  }

  function selectObAvatar(id) {
    SoundEngine.play('click');
    state.user.avatar = id;
    renderOnboarding();
  }

  function selectObTheme(id) {
    SoundEngine.play('click');
    state.user.theme = id;
    applyTheme(id);
    renderOnboarding();
  }

  function nextOnboarding(currentStep) {
    SoundEngine.play('click');
    if (currentStep === 2) {
      const name = document.getElementById('ob-name').value.trim();
      if (!name) { SoundEngine.play('error'); return; }
      state.user.name = name;
    }
    
    document.querySelectorAll('.ob-step').forEach(s => s.classList.remove('active'));
    document.getElementById(`ob-step-${currentStep + 1}`).classList.add('active');
  }

  function finishOnboarding() {
    SoundEngine.play('levelUp');
    state.onboardingComplete = true;
    saveState();
    document.getElementById('bottom-nav').classList.add('visible');
    navTo('home');
    fireConfetti();
  }

  // --- Home Logic ---
  function renderHome() {
    if (!state.onboardingComplete) return;
    document.getElementById('home-name').textContent = state.user.name;
    document.getElementById('home-level').textContent = `Lvl ${state.user.level}`;
    document.getElementById('home-coins').textContent = state.user.coins;
    
    const avatarInfo = AVATARS.find(a => a.id === state.user.avatar) || AVATARS[0];
    document.getElementById('home-avatar').textContent = avatarInfo.emoji;
    document.getElementById('main-mascot').textContent = avatarInfo.emoji;

    document.getElementById('stat-streak').textContent = state.user.streak;
    
    let tasksDone = 0;
    Object.values(state.routines).forEach(r => r.tasks.forEach(t => { if(t.done) tasksDone++; }));
    document.getElementById('stat-tasks').textContent = tasksDone;

    // XP Bar
    const nextLevelXP = XP_TABLE[state.user.level] || (state.user.level * 1000);
    const prevLevelXP = state.user.level > 1 ? XP_TABLE[state.user.level - 1] : 0;
    const currentLevelProgress = state.user.xp - prevLevelXP;
    const xpNeededForLevel = nextLevelXP - prevLevelXP;
    const progressPct = Math.min(100, Math.max(0, (currentLevelProgress / xpNeededForLevel) * 100));
    
    document.getElementById('home-xp-text').textContent = `${state.user.xp} / ${nextLevelXP} XP`;
    document.getElementById('home-xp-bar').style.width = `${progressPct}%`;

    // Mascot Message
    setTimeout(() => {
      document.getElementById('mascot-speech').classList.add('visible');
    }, 1000);
  }

  // --- Rewards & Gamification ---
  function addXP(amount) {
    state.user.xp += amount;
    const nextLevelXP = XP_TABLE[state.user.level] || (state.user.level * 1000);
    
    if (state.user.xp >= nextLevelXP) {
      state.user.level += 1;
      SoundEngine.play('levelUp');
      fireConfetti();
      showMascotMessage(COSMO_MESSAGES.level_up[0].replace('{n}', state.user.level));
    } else {
      SoundEngine.play('taskDone');
      showMascotMessage(`Woohoo! +${amount} XP! ⭐`);
    }
    saveState();
  }

  function addCoins(amount) {
    state.user.coins += amount;
    SoundEngine.play('coinEarned');
    saveState();
  }

  function showMascotMessage(msg) {
    const bubble = document.getElementById('mascot-speech');
    bubble.textContent = msg;
    bubble.classList.remove('visible');
    void bubble.offsetWidth; // trigger reflow
    bubble.classList.add('visible');
  }

  function fireConfetti() {
    SoundEngine.play('confetti');
    const canvas = document.getElementById('confetti-canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const pieces = Array.from({length: 100}).map(() => ({
      x: canvas.width / 2, y: canvas.height / 2,
      vx: (Math.random() - 0.5) * 20, vy: (Math.random() - 0.5) * 20 - 10,
      size: Math.random() * 10 + 5,
      color: ['#f7c948', '#9b5de5', '#00e5c9', '#ff4757', '#ffffff'][Math.floor(Math.random() * 5)]
    }));

    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let active = false;
      pieces.forEach(p => {
        p.x += p.vx; p.y += p.vy; p.vy += 0.5; // gravity
        ctx.fillStyle = p.color;
        ctx.fillRect(p.x, p.y, p.size, p.size);
        if (p.y < canvas.height) active = true;
      });
      if (active) requestAnimationFrame(animate);
      else ctx.clearRect(0,0,canvas.width,canvas.height);
    }
    animate();
  }

  // --- Checklist Logic ---
  let activeRoutineId = 'morning';

  function renderChecklist() {
    // Render Tabs
    const tabsContainer = document.getElementById('routine-tabs');
    tabsContainer.innerHTML = Object.keys(state.routines).map(k => `
      <button class="tab-btn ${activeRoutineId === k ? 'active' : ''}" onclick="app.setRoutine('${k}')">
        ${state.routines[k].emoji} ${state.routines[k].name}
      </button>
    `).join('');

    // Render Tasks
    const routine = state.routines[activeRoutineId];
    const tasksContainer = document.getElementById('task-list-container');
    tasksContainer.innerHTML = routine.tasks.map((t, idx) => `
      <div class="task-item ${t.done ? 'done' : ''}" onclick="app.toggleTask('${activeRoutineId}', ${idx})">
        <div class="emoji">${t.emoji}</div>
        <div class="info">
          <div class="label">${t.label}</div>
          <div class="xp-tag">+${t.xp} XP</div>
        </div>
        <div class="task-checkbox"><i class="fas fa-check"></i></div>
      </div>
    `).join('');

    // Progress
    const total = routine.tasks.length;
    const done = routine.tasks.filter(t => t.done).length;
    const pct = total === 0 ? 0 : Math.round((done / total) * 100);
    document.getElementById('routine-progress-text').textContent = `${pct}%`;
    document.getElementById('routine-progress-bar').style.width = `${pct}%`;
  }

  function setRoutine(id) {
    SoundEngine.play('click');
    activeRoutineId = id;
    renderChecklist();
  }

  function toggleTask(routineId, taskIdx) {
    const task = state.routines[routineId].tasks[taskIdx];
    if (task.done) return; // Only allow checking, not unchecking for now

    task.done = true;
    addXP(task.xp);
    addCoins(2);
    
    const routine = state.routines[routineId];
    const allDone = routine.tasks.every(t => t.done);
    if (allDone) {
      setTimeout(() => {
        addXP(50);
        addCoins(10);
        fireConfetti();
        showMascotMessage(`Incredible! You finished ${routine.name}! 🎉`);
      }, 500);
    }
    
    saveState();
  }

  // --- Alarms Logic ---
  function renderAlarms() {
    const container = document.getElementById('alarm-list-container');
    
    // Populate dropdown
    const typeSelect = document.getElementById('alarm-type-input');
    typeSelect.innerHTML = ALARM_TYPES.map(a => `<option value="${a.id}">${a.emoji} ${a.label}</option>`).join('');

    if (state.alarms.length === 0) {
      container.innerHTML = `<div style="text-align:center; opacity:0.6; padding: 20px;">No alarms set. Add one above!</div>`;
      return;
    }

    container.innerHTML = state.alarms.map((al, idx) => {
      const typeInfo = ALARM_TYPES.find(t => t.id === al.type) || ALARM_TYPES[0];
      return `
      <div class="glass-panel alarm-card ${al.active ? 'active' : ''}">
        <div class="icon-box" style="color: ${typeInfo.color}">${typeInfo.emoji}</div>
        <div class="info">
          <div class="time">${al.time}</div>
          <div class="label">${typeInfo.label} • ${al.challenge === 'math' ? '🧮' : '⭐'}</div>
        </div>
        <div class="toggle-switch" onclick="app.toggleAlarm(${idx})"></div>
        <button class="cal-nav-btn ml-2" onclick="app.deleteAlarm(${idx})" style="color:var(--danger)"><i class="fas fa-trash"></i></button>
      </div>
    `;
    }).join('');
  }

  function toggleAlarm(idx) {
    SoundEngine.play('click');
    state.alarms[idx].active = !state.alarms[idx].active;
    saveState();
    renderAlarms();
  }

  function deleteAlarm(idx) {
    SoundEngine.play('click');
    state.alarms.splice(idx, 1);
    saveState();
    renderAlarms();
  }

  function saveAlarm() {
    const time = document.getElementById('alarm-time-input').value;
    const type = document.getElementById('alarm-type-input').value;
    const challenge = document.getElementById('alarm-challenge-input').value;
    
    state.alarms.push({ id: Date.now().toString(), time, type, challenge, active: true });
    
    SoundEngine.play('click');
    closeModal('alarm-modal');
    saveState();
    renderAlarms();
  }

  // --- Alarm Firing & Challenges ---
  let activeAlarmData = null;
  let currentChallengeAns = null;

  function checkAlarms() {
    if (!state.onboardingComplete) return;
    const now = new Date();
    const h = String(now.getHours()).padStart(2, '0');
    const m = String(now.getMinutes()).padStart(2, '0');
    const s = now.getSeconds();
    const timeStr = `${h}:${m}`;

    // Only trigger precisely when seconds are 0 to avoid multiple triggers
    if (s === 0) {
      const dueAlarm = state.alarms.find(a => a.active && a.time === timeStr);
      if (dueAlarm) triggerAlarm(dueAlarm);
    }
  }

  function triggerAlarm(alarm) {
    activeAlarmData = alarm;
    const typeInfo = ALARM_TYPES.find(t => t.id === alarm.type);
    
    SoundEngine.resume(); // Ensure audio context is active
    SoundEngine.startAlarm(state.user.theme);
    
    document.getElementById('fire-time-display').textContent = alarm.time;
    document.getElementById('fire-label-display').textContent = typeInfo.label;
    document.getElementById('fire-icon').textContent = typeInfo.emoji;
    
    setupChallenge(alarm.challenge);
    
    document.getElementById('alarm-fire-overlay').classList.add('active');
  }

  function setupChallenge(type) {
    const box = document.getElementById('fire-challenge-box');
    if (type === 'math') {
      const qData = MATH_CHALLENGES[Math.floor(Math.random() * MATH_CHALLENGES.length)]();
      currentChallengeAns = qData.a;
      
      // Generate 3 wrong answers and 1 right answer
      let options = [qData.a];
      while(options.length < 4) {
        let wr = qData.a + Math.floor(Math.random() * 10) - 5;
        if (wr !== qData.a && !options.includes(wr) && wr > 0) options.push(wr);
      }
      options = options.sort(() => Math.random() - 0.5); // Shuffle
      
      box.innerHTML = `
        <h3>Solve to stop! 🧮</h3>
        <div class="math-q">${qData.q}</div>
        <div class="math-answers">
          ${options.map(o => `<button class="math-ans-btn" onclick="app.submitMath(${o})">${o}</button>`).join('')}
        </div>
      `;
    } else {
      // Tap challenge
      box.innerHTML = `
        <h3>Tap the star! ⭐</h3>
        <div style="height: 150px; position:relative;">
          <button class="math-ans-btn" style="position:absolute; top:40%; left:30%; font-size:3rem; border-radius:50%; width:80px; height:80px; padding:0;" onclick="app.dismissAlarm()">⭐</button>
        </div>
      `;
    }
  }

  function submitMath(ans) {
    if (ans === currentChallengeAns) {
      dismissAlarm();
    } else {
      SoundEngine.play('error');
      // Shuffle again to prevent spamming
      setupChallenge('math');
    }
  }

  function dismissAlarm() {
    SoundEngine.stopAlarm();
    SoundEngine.play('levelUp'); // Success sound
    addXP(25);
    addCoins(5);
    document.getElementById('alarm-fire-overlay').classList.remove('active');
    activeAlarmData = null;
    saveState();
  }

  // --- Calendar Logic ---
  let calDate = new Date();

  function renderCalendar() {
    const year = calDate.getFullYear();
    const month = calDate.getMonth();
    
    const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    document.getElementById('cal-month-year').textContent = `${monthNames[month]} ${year}`;
    
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const daysInPrevMonth = new Date(year, month, 0).getDate();
    
    let html = '';
    
    // Prev month days
    for(let i = firstDay - 1; i >= 0; i--) {
      html += `<div class="day-cell other-month">${daysInPrevMonth - i}</div>`;
    }
    
    // Current month
    const today = new Date();
    for(let i = 1; i <= daysInMonth; i++) {
      const isToday = i === today.getDate() && month === today.getMonth() && year === today.getFullYear();
      html += `<div class="day-cell ${isToday ? 'today' : ''}">
        ${i}
      </div>`;
    }
    
    document.getElementById('cal-grid').innerHTML = html;
    
    // Dummy events for display
    document.getElementById('cal-events-list').innerHTML = `
      <div style="opacity:0.6; text-align:center; padding:10px;">No events today.</div>
    `;
  }

  function changeMonth(dir) {
    SoundEngine.play('click');
    calDate.setMonth(calDate.getMonth() + dir);
    renderCalendar();
  }

  // --- Modal Utilities ---
  function openModal(id) {
    SoundEngine.play('click');
    document.getElementById(id).classList.add('active');
  }
  function closeModal(id) {
    SoundEngine.play('click');
    document.getElementById(id).classList.remove('active');
  }

  // Public API
  return {
    init, nextOnboarding, selectObAvatar, selectObTheme, finishOnboarding,
    navTo, setRoutine, toggleTask, toggleAlarm, deleteAlarm,
    openModal, closeModal, saveAlarm, submitMath, dismissAlarm, changeMonth
  };
})();

// Boot app when ready
window.addEventListener('DOMContentLoaded', () => {
  // Ensure click starts audio context due to browser policies
  document.body.addEventListener('click', () => {
    SoundEngine.resume();
  }, { once: true });
  
  app.init();
});
