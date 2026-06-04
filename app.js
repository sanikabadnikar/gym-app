/**
 * GymFit - Solo Member Fitness App Engine
 * High-performance, self-contained single-page application engine.
 */

// 1. ROUTINES DATABASE (5 Day Gym Schedule)
const WORKOUT_ROUTINES = [
  {
    id: "push-day",
    day: "Day 1",
    name: "Push Power (Chest & Delts)",
    desc: "Target chest, shoulders, and triceps with focused compound presses and isolation burns.",
    duration: 45,
    difficulty: "Medium",
    exercises: [
      {
        id: "bench-press",
        name: "Flat Barbell Bench Press",
        muscle: "Chest (Pectorals)",
        instructions: "Lie flat. Grip bar wider than shoulder-width. Lower slowly to mid-chest, keeping elbows tucked to 45°, then press explosively upward.",
        video: "https://www.youtube.com/embed/rT7DgcrgW5o",
        rest: 90,
        sets: [
          { reps: 10, weight: 60 },
          { reps: 10, weight: 65 },
          { reps: 8, weight: 70 },
          { reps: 6, weight: 75 }
        ]
      },
      {
        id: "overhead-press",
        name: "Standing Barbell Overhead Press",
        muscle: "Shoulders (Deltoids)",
        instructions: "Brace core and squeeze glutes. Press the bar straight overhead, moving your head slightly forward as it clears your forehead.",
        video: "https://www.youtube.com/embed/2yjwXt_zyrc",
        rest: 90,
        sets: [
          { reps: 10, weight: 35 },
          { reps: 10, weight: 40 },
          { reps: 8, weight: 45 }
        ]
      },
      {
        id: "incline-flys",
        name: "Incline Dumbbell Flyes",
        muscle: "Upper Chest",
        instructions: "Set bench to 30°. Raise weights above chest, palms facing each other. Keep slight bend in elbows, lower weights wide, and squeeze back.",
        video: "https://www.youtube.com/embed/QENKPHhQVi4",
        rest: 60,
        sets: [
          { reps: 12, weight: 14 },
          { reps: 12, weight: 14 },
          { reps: 10, weight: 16 }
        ]
      },
      {
        id: "tricep-pushdown",
        name: "Cable Tricep Pushdowns",
        muscle: "Triceps",
        instructions: "Keep elbows pinned to side. Flare hands outward at bottom of motion to fully contract triceps lateral head.",
        video: "https://www.youtube.com/embed/2-LAMclzQDw",
        rest: 60,
        sets: [
          { reps: 15, weight: 20 },
          { reps: 12, weight: 22 },
          { reps: 12, weight: 25 }
        ]
      },
      {
        id: "lateral-raises",
        name: "Dumbbell Lateral Raises",
        muscle: "Side Shoulders",
        instructions: "Lean slightly forward. Lift dumbbells outward, leading with your elbows. Focus on squeezing lateral deltoids at top.",
        video: "https://www.youtube.com/embed/3VcKaXtoudU",
        rest: 60,
        sets: [
          { reps: 15, weight: 8 },
          { reps: 15, weight: 8 },
          { reps: 15, weight: 10 }
        ]
      }
    ]
  },
  {
    id: "pull-day",
    day: "Day 2",
    name: "Pull Precision (Back & Bi's)",
    desc: "Build back density and forearm thickness with pulling combinations.",
    duration: 40,
    difficulty: "Medium",
    exercises: [
      {
        id: "pull-ups",
        name: "Deadhang Pull-Ups",
        muscle: "Lats & Upper Back",
        instructions: "Grip bar overhead, palms away. Hang fully, then pull shoulder blades down and pull elbows toward ribs until chin clears the bar.",
        video: "https://www.youtube.com/embed/eGo4IYlbE5g",
        rest: 90,
        sets: [
          { reps: 8, weight: 0 },
          { reps: 8, weight: 0 },
          { reps: 6, weight: 0 },
          { reps: 6, weight: 0 }
        ]
      },
      {
        id: "bent-over-row",
        name: "Barbell Overhand Row",
        muscle: "Mid Back & Rhomboids",
        instructions: "Hinge forward at hips to 45°, back flat. Pull bar up to upper abs, scraping thighs. Squeeze shoulder blades at top.",
        video: "https://www.youtube.com/embed/6g85O_s_8v4",
        rest: 90,
        sets: [
          { reps: 10, weight: 45 },
          { reps: 10, weight: 50 },
          { reps: 8, weight: 55 }
        ]
      },
      {
        id: "bicep-curls",
        name: "Incline Dumbbell Bicep Curls",
        muscle: "Biceps",
        instructions: "Sit on incline bench. Let arms hang back. Curl up while rotating palms upward. Keep elbows still.",
        video: "https://www.youtube.com/embed/ykJgr1hx3KQ",
        rest: 60,
        sets: [
          { reps: 12, weight: 12 },
          { reps: 12, weight: 12 },
          { reps: 10, weight: 14 }
        ]
      },
      {
        id: "face-pulls",
        name: "Cable Face Pulls",
        muscle: "Rear Deltoids",
        instructions: "Set cable to eye height. Pull rope toward ears, rotating thumbs backward. Keep elbows high to target rear delts.",
        video: "https://www.youtube.com/embed/0Po47vvj9g4",
        rest: 60,
        sets: [
          { reps: 15, weight: 15 },
          { reps: 15, weight: 18 },
          { reps: 15, weight: 18 }
        ]
      },
      {
        id: "hammer-curls",
        name: "Dumbbell Hammer Curls",
        muscle: "Brachialis & Forearms",
        instructions: "Stand tall, thumbs facing forward. Curl weights without rotating wrists. Lower slowly under control.",
        video: "https://www.youtube.com/embed/zC3nLlEvin4",
        rest: 60,
        sets: [
          { reps: 12, weight: 12 },
          { reps: 12, weight: 14 },
          { reps: 12, weight: 14 }
        ]
      }
    ]
  },
  {
    id: "leg-day",
    day: "Day 3",
    name: "Leg Day Surge (Quads & Glutes)",
    desc: "Develop full lower body strength with deep squatting and hamstring hinging.",
    duration: 50,
    difficulty: "Hard",
    exercises: [
      {
        id: "barbell-squat",
        name: "Barbell Back Squat",
        muscle: "Quads & Glutes",
        instructions: "Rest bar on upper back. Push hips back, bend knees, and descend until hips are lower than knees. Drive up through midfoot.",
        video: "https://www.youtube.com/embed/SW_C1A-rejs",
        rest: 90,
        sets: [
          { reps: 10, weight: 60 },
          { reps: 10, weight: 70 },
          { reps: 8, weight: 80 },
          { reps: 6, weight: 90 }
        ]
      },
      {
        id: "romanian-deadlift",
        name: "Dumbbell Romanian Deadlift",
        muscle: "Hamstrings & Glutes",
        instructions: "Stand tall, weights in front. Push hips back, sliding dumbbells down shins. Keep back flat, pull through hamstrings.",
        video: "https://www.youtube.com/embed/JCXUYuzw01M",
        rest: 90,
        sets: [
          { reps: 10, weight: 24 },
          { reps: 10, weight: 28 },
          { reps: 8, weight: 32 }
        ]
      },
      {
        id: "leg-extensions",
        name: "Seated Leg Extensions",
        muscle: "Quads Isolation",
        instructions: "Sit upright, back flat against pad. Extend legs outward, squeezing quadriceps tightly at top. Lower slowly.",
        video: "https://www.youtube.com/embed/m0FOpMEgero",
        rest: 60,
        sets: [
          { reps: 12, weight: 45 },
          { reps: 12, weight: 50 },
          { reps: 12, weight: 55 }
        ]
      },
      {
        id: "leg-curls",
        name: "Lying Hamstring Curls",
        muscle: "Hamstrings",
        instructions: "Lie flat on pad. Secure roller under calves. Curl ankles toward glutes, keeping hips pressed flat against bench.",
        video: "https://www.youtube.com/embed/1Tq3Qd1SbHo",
        rest: 60,
        sets: [
          { reps: 12, weight: 30 },
          { reps: 12, weight: 35 },
          { reps: 12, weight: 35 }
        ]
      },
      {
        id: "calf-raises",
        name: "Standing Calf Raises",
        muscle: "Gastrocnemius (Calves)",
        instructions: "Stand on edge of step. Drop heels low, then press upward on toes. Hold top contraction for 1 second.",
        video: "https://www.youtube.com/embed/3UWi44yN-wM",
        rest: 45,
        sets: [
          { reps: 15, weight: 40 },
          { reps: 15, weight: 40 },
          { reps: 15, weight: 45 },
          { reps: 15, weight: 45 }
        ]
      }
    ]
  },
  {
    id: "core-cardio",
    day: "Day 4",
    name: "Cardio & Core Ignite",
    desc: "Improve cardiovascular endurance and sculpt rotational abdominal stability.",
    duration: 35,
    difficulty: "Easy",
    exercises: [
      {
        id: "plank-hold",
        name: "Forearm Plank Hold",
        muscle: "Core & Abdominals",
        instructions: "Support body on elbows and toes. Squeeze glutes, brace abs, and maintain straight line. Hold for specified time in seconds.",
        video: "https://www.youtube.com/embed/ASzCoGydLwc",
        rest: 60,
        sets: [
          { reps: 60, weight: 0 },
          { reps: 60, weight: 0 },
          { reps: 60, weight: 0 }
        ]
      },
      {
        id: "knee-raises",
        name: "Hanging Knee Raises",
        muscle: "Lower Abs",
        instructions: "Hang from pull-up bar. Flex lower torso, pulling knees up to chest. Control lowering to prevent swinging.",
        video: "https://www.youtube.com/embed/RD_A-Z15ER4",
        rest: 60,
        sets: [
          { reps: 15, weight: 0 },
          { reps: 15, weight: 0 },
          { reps: 15, weight: 0 }
        ]
      },
      {
        id: "russian-twists",
        name: "Weighted Russian Twists",
        muscle: "Obliques",
        instructions: "Sit on floor, feet hovering, leaning back 45°. Hold a dumbbell, twist torso tapping weight side-to-side.",
        video: "https://www.youtube.com/embed/wkD8rjkodUI",
        rest: 45,
        sets: [
          { reps: 20, weight: 8 },
          { reps: 20, weight: 8 },
          { reps: 20, weight: 10 }
        ]
      },
      {
        id: "mountain-climbers",
        name: "High Plank Mountain Climbers",
        muscle: "Cardio Conditioning",
        instructions: "Start in pushup stance. Alternate driving knees rapidly toward chest, maintaining low hip level.",
        video: "https://www.youtube.com/embed/zTmqDGz5v70",
        rest: 45,
        sets: [
          { reps: 30, weight: 0 },
          { reps: 30, weight: 0 },
          { reps: 30, weight: 0 }
        ]
      },
      {
        id: "bicycle-crunches",
        name: "Bicycle Oblique Crunches",
        muscle: "Upper & Lower Abs",
        instructions: "Lie on back. Crunch shoulder up, touching left elbow to right knee while extending left leg. Repeat opposite side.",
        video: "https://www.youtube.com/embed/IwyvocWc21A",
        rest: 45,
        sets: [
          { reps: 20, weight: 0 },
          { reps: 20, weight: 0 },
          { reps: 20, weight: 0 }
        ]
      }
    ]
  },
  {
    id: "full-body",
    day: "Day 5",
    name: "Full Body Blast",
    desc: "Efficient high-volume workout covering major compound clusters in a single session.",
    duration: 45,
    difficulty: "Medium",
    exercises: [
      {
        id: "goblet-squats",
        name: "Dumbbell Goblet Squats",
        muscle: "Quads & Hips",
        instructions: "Hold dumbbell vertically under chin. Squat deep, pushing knees out. Keep back erect and push up.",
        video: "https://www.youtube.com/embed/SW_C1A-rejs",
        rest: 75,
        sets: [
          { reps: 12, weight: 20 },
          { reps: 12, weight: 24 },
          { reps: 10, weight: 28 }
        ]
      },
      {
        id: "pushups-max",
        name: "Tempo Push-Ups",
        muscle: "Chest & Shoulders",
        instructions: "Lower for 2 seconds, hold chest 1 inch off floor for 1 second, press up. Perform sets to exhaustion.",
        video: "https://www.youtube.com/embed/rT7DgcrgW5o",
        rest: 60,
        sets: [
          { reps: 15, weight: 0 },
          { reps: 15, weight: 0 },
          { reps: 12, weight: 0 }
        ]
      },
      {
        id: "db-rows",
        name: "Single-Arm Dumbbell Rows",
        muscle: "Lats & Rhomboids",
        instructions: "Support hand/knee on bench. Pull dumbbell to hip, pulling through elbow, keeping back flat.",
        video: "https://www.youtube.com/embed/6g85O_s_8v4",
        rest: 60,
        sets: [
          { reps: 10, weight: 16 },
          { reps: 10, weight: 18 },
          { reps: 10, weight: 20 }
        ]
      },
      {
        id: "db-press",
        name: "Seated Dumbbell Shoulder Press",
        muscle: "Deltoids",
        instructions: "Sit tall, dumbbells at ear height, elbows bent to 90°. Press upward, forming an arc, bringing weights close at top.",
        video: "https://www.youtube.com/embed/2yjwXt_zyrc",
        rest: 75,
        sets: [
          { reps: 12, weight: 12 },
          { reps: 12, weight: 14 },
          { reps: 10, weight: 16 }
        ]
      }
    ]
  }
];

// 2. STATE MANAGEMENT & DEFAULTS
const AppState = {
  activeTab: "dashboard",
  profile: {
    name: "Member #482",
    stepsGoal: 10000,
    fitnessTarget: "Strength & Endurance",
    workoutGoal: 4
  },
  streak: 0,
  lastActiveDate: "", // Format: YYYY-MM-DD
  stepsLog: {},      // Format: { "YYYY-MM-DD": stepsNum }
  history: [],       // Array of completed workouts: { id, date, name, exercisesCount, volumeKg, durationMins }
  
  // Running session info
  activeWorkout: null
};

// Helper: Get formatted date string YYYY-MM-DD
function getTodayString() {
  const d = new Date();
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

// Helper: Parse date to readable short layout (e.g. "Jun 03")
function formatShortDate(dateStr) {
  const parts = dateStr.split('-');
  if (parts.length !== 3) return dateStr;
  const d = new Date(parts[0], parts[1] - 1, parts[2]);
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

// 3. PERSISTENCE LAYER (LOCALSTORAGE)
function saveState() {
  localStorage.setItem("GYMFIT_STATE_V1", JSON.stringify(AppState));
}

function loadState() {
  const data = localStorage.getItem("GYMFIT_STATE_V1");
  if (data) {
    try {
      const parsed = JSON.parse(data);
      AppState.profile = parsed.profile || AppState.profile;
      AppState.streak = parsed.streak || 0;
      AppState.lastActiveDate = parsed.lastActiveDate || "";
      AppState.stepsLog = parsed.stepsLog || {};
      AppState.history = parsed.history || [];
      
      // Auto-validate step goals / reset timers
      validateStreak();
    } catch (e) {
      console.error("Failed to parse loaded local storage state:", e);
    }
  } else {
    // Generate some mock history data so charts don't look completely empty on first load!
    generateMockHistory();
  }
}

// Generate historical mock datasets for beautiful first render of analytics
function generateMockHistory() {
  const today = new Date();
  const dayMillis = 24 * 60 * 60 * 1000;
  
  // Steps historical logs
  for (let i = 6; i >= 0; i--) {
    const d = new Date(today.getTime() - i * dayMillis);
    const dateStr = d.toISOString().split('T')[0];
    // Random mock step log between 4500 and 11000 steps
    AppState.stepsLog[dateStr] = Math.floor(Math.random() * 6500) + 4500;
  }
  
  // Set current date to 8200 steps
  AppState.stepsLog[getTodayString()] = 4850;

  // Workouts finished mock logs
  const w1 = new Date(today.getTime() - 5 * dayMillis).toISOString().split('T')[0];
  const w2 = new Date(today.getTime() - 3 * dayMillis).toISOString().split('T')[0];
  const w3 = new Date(today.getTime() - 1 * dayMillis).toISOString().split('T')[0];
  
  AppState.history = [
    { id: "mock-1", date: w1, name: "Push Power (Chest & Delts)", exercisesCount: 5, volumeKg: 1250, durationMins: 45 },
    { id: "mock-2", date: w2, name: "Pull Precision (Back & Bi's)", exercisesCount: 5, volumeKg: 1100, durationMins: 40 },
    { id: "mock-3", date: w3, name: "Leg Day Surge (Quads & Glutes)", exercisesCount: 5, volumeKg: 2180, durationMins: 50 }
  ];
  
  AppState.streak = 2;
  AppState.lastActiveDate = w3;
  saveState();
}

// Streak logic validation
function validateStreak() {
  const todayStr = getTodayString();
  if (!AppState.lastActiveDate) return;
  
  const lastActive = new Date(AppState.lastActiveDate);
  const today = new Date(todayStr);
  
  // Calculate difference in days
  const diffTime = Math.abs(today - lastActive);
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  
  if (diffDays > 1) {
    // If more than 1 day difference since last workout or step update, streak resets
    AppState.streak = 0;
    saveState();
  }
}

// 4. ACTIVE WORKOUT TIMER MANAGER
let timerInterval = null;
let timerSecondsRemaining = 0;

function startRestTimer(duration) {
  stopRestTimer();
  
  const timerBox = document.getElementById("active-session-rest-timer");
  const clockEl = document.getElementById("rest-timer-clock");
  const bellEl = document.getElementById("timer-bell-element");
  
  timerBox.classList.add("active");
  bellEl.classList.remove("ringing");
  
  timerSecondsRemaining = duration;
  updateTimerDisplay();
  
  timerInterval = setInterval(() => {
    timerSecondsRemaining--;
    updateTimerDisplay();
    
    if (timerSecondsRemaining <= 0) {
      stopRestTimer();
      // Ring the Audio Web chime
      bellEl.classList.add("ringing");
      playChimeAudio();
    }
  }, 1000);
}

function stopRestTimer() {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
  }
  const timerBox = document.getElementById("active-session-rest-timer");
  timerBox.classList.remove("active");
  const bellEl = document.getElementById("timer-bell-element");
  bellEl.classList.remove("ringing");
  
  timerSecondsRemaining = 0;
  document.getElementById("rest-timer-clock").textContent = "00:00";
}

function updateTimerDisplay() {
  const clockEl = document.getElementById("rest-timer-clock");
  const mins = String(Math.floor(timerSecondsRemaining / 60)).padStart(2, "0");
  const secs = String(timerSecondsRemaining % 60).padStart(2, "0");
  clockEl.textContent = `${mins}:${secs}`;
}

// Synthesize a beautiful digital notification tone using HTML5 Web Audio API
function playChimeAudio() {
  try {
    const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    
    // First high note
    let osc1 = audioCtx.createOscillator();
    let gain1 = audioCtx.createGain();
    osc1.type = "sine";
    osc1.frequency.setValueAtTime(987.77, audioCtx.currentTime); // B5 note
    gain1.gain.setValueAtTime(0.12, audioCtx.currentTime);
    gain1.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.35);
    osc1.connect(gain1);
    gain1.connect(audioCtx.destination);
    
    osc1.start();
    osc1.stop(audioCtx.currentTime + 0.35);
    
    // Second harmony chime slightly shifted
    setTimeout(() => {
      let osc2 = audioCtx.createOscillator();
      let gain2 = audioCtx.createGain();
      osc2.type = "sine";
      osc2.frequency.setValueAtTime(1318.51, audioCtx.currentTime); // E6 note
      gain2.gain.setValueAtTime(0.12, audioCtx.currentTime);
      gain2.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.45);
      osc2.connect(gain2);
      gain2.connect(audioCtx.destination);
      
      osc2.start();
      osc2.stop(audioCtx.currentTime + 0.45);
    }, 120);
  } catch (err) {
    console.warn("Audio Context block or sound synthesizer failed:", err);
  }
}

// 5. SATISFYING CONFETTI GRAPHICS ENGINE
// Pure high-efficiency vector particle simulator drawn directly to Canvas
class ConfettiSimulator {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    this.ctx = this.canvas.getContext("2d");
    this.particles = [];
    this.active = false;
    
    // Resize hook
    window.addEventListener("resize", () => this.resizeCanvas());
    this.resizeCanvas();
  }
  
  resizeCanvas() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }
  
  start() {
    this.particles = [];
    const colors = ["#00f2fe", "#4facfe", "#8a2be2", "#b224ef", "#10b981", "#f59e0b", "#ff007f"];
    
    // Generate 150 particles from both sides of the screen shoot upwards
    for (let i = 0; i < 150; i++) {
      const leftSide = Math.random() < 0.5;
      this.particles.push({
        x: leftSide ? 0 : this.canvas.width,
        y: this.canvas.height - 50,
        vx: (leftSide ? 1 : -1) * (Math.random() * 10 + 5),
        vy: -(Math.random() * 15 + 10),
        size: Math.random() * 8 + 4,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * 360,
        rotationSpeed: Math.random() * 8 - 4,
        opacity: 1,
        drag: 0.98,
        gravity: 0.35
      });
    }
    
    if (!this.active) {
      this.active = true;
      this.loop();
    }
  }
  
  loop() {
    if (!this.active) return;
    
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    let alive = false;
    
    for (let p of this.particles) {
      p.vx *= p.drag;
      p.vy += p.gravity;
      p.x += p.vx;
      p.y += p.vy;
      p.rotation += p.rotationSpeed;
      
      // Gradually fade out particles descending near screen bottom
      if (p.y > this.canvas.height * 0.7) {
        p.opacity -= 0.02;
      }
      
      if (p.opacity > 0 && p.y < this.canvas.height && p.x >= 0 && p.x <= this.canvas.width) {
        alive = true;
        this.ctx.save();
        this.ctx.translate(p.x, p.y);
        this.ctx.rotate((p.rotation * Math.PI) / 180);
        this.ctx.fillStyle = p.color;
        this.ctx.globalAlpha = p.opacity;
        
        // Render rect/star style particles
        this.ctx.fillRect(-p.size/2, -p.size/2, p.size, p.size);
        this.ctx.restore();
      }
    }
    
    if (alive) {
      requestAnimationFrame(() => this.loop());
    } else {
      this.active = false;
      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    }
  }
}

let Confetti = null;
window.addEventListener("DOMContentLoaded", () => {
  Confetti = new ConfettiSimulator("confetti-canvas");
});

// 6. RENDER DYNAMIC SVG ANALYTICS CHARTS
// Programmatic line/area SVG drawings tailored for fluid displays
function renderAnalyticsCharts() {
  const trendContainer = document.getElementById("trend-chart-container");
  const stepsContainer = document.getElementById("steps-chart-container");
  
  if (!trendContainer || !stepsContainer) return;
  
  // Helper: Get list of last 7 calendar dates
  const dates = [];
  const today = new Date();
  for (let i = 6; i >= 0; i--) {
    const d = new Date(today.getTime() - i * 24 * 60 * 60 * 1000);
    dates.push(d.toISOString().split('T')[0]);
  }

  // --- CHART 1: LINE CHART (Completed Workouts/Volume logs) ---
  // Create volume weight sum logged per day
  const volumeData = dates.map(d => {
    // Sum workout volumes completed on d
    const completed = AppState.history.filter(h => h.date === d);
    return completed.reduce((sum, curr) => sum + curr.volumeKg, 0);
  });
  
  const maxVol = Math.max(...volumeData, 1000); // minimum scale limit 1000kg
  
  let pointsStr = "";
  let areaPointsStr = "0,170 "; // Starts at base bottom-left
  
  const width = trendContainer.clientWidth || 360;
  const height = 170;
  const paddingX = 40;
  const chartWidth = width - paddingX * 2;
  
  const coords = volumeData.map((val, idx) => {
    const x = paddingX + (chartWidth * idx) / 6;
    const y = height - (val / maxVol) * 120 - 20; // scale y axis
    return { x, y, val };
  });
  
  coords.forEach((c, idx) => {
    pointsStr += `${c.x},${c.y} `;
    areaPointsStr += `${c.x},${c.y} `;
  });
  areaPointsStr += `${coords[6].x},170`; // close area loop

  // Generate SVG Code dynamically
  let trendSvg = `
    <svg width="100%" height="100%" viewBox="0 0 ${width} 200" style="overflow:visible;">
      <defs>
        <linearGradient id="chartGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#8a2be2"/>
          <stop offset="100%" stop-color="#00f2fe"/>
        </linearGradient>
        <linearGradient id="areaGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="rgba(0, 242, 254, 0.2)"/>
          <stop offset="100%" stop-color="rgba(138, 43, 226, 0.0)"/>
        </linearGradient>
      </defs>
      
      <!-- Horizontal gridlines -->
      <line x1="${paddingX}" y1="30" x2="${width - paddingX}" y2="30" class="svg-chart-gridline"/>
      <line x1="${paddingX}" y1="90" x2="${width - paddingX}" y2="90" class="svg-chart-gridline"/>
      <line x1="${paddingX}" y1="150" x2="${width - paddingX}" y2="150" class="svg-chart-gridline"/>
      
      <!-- Area fill path -->
      <polygon points="${areaPointsStr}" class="svg-chart-area"/>
      
      <!-- Spline Trend Line -->
      <polyline points="${pointsStr}" class="svg-chart-line"/>
  `;
  
  // Dots and labels
  coords.forEach((c, idx) => {
    trendSvg += `
      <circle cx="${c.x}" cy="${c.y}" r="4" class="svg-chart-dot"/>
      <text x="${c.x}" y="${c.y - 10}" fill="#fff" font-size="8" font-weight="700" text-anchor="middle">
        ${c.val > 0 ? c.val + 'kg' : ''}
      </text>
      <text x="${c.x}" y="190" fill="var(--text-muted)" font-size="9" font-weight="600" text-anchor="middle">
        ${formatShortDate(dates[idx])}
      </text>
    `;
  });
  
  trendSvg += `</svg>`;
  trendContainer.innerHTML = trendSvg;

  // --- CHART 2: BAR CHART (Daily Steps history logs) ---
  const stepsData = dates.map(d => AppState.stepsLog[d] || 0);
  const stepsGoal = AppState.profile.stepsGoal;
  const maxSteps = Math.max(...stepsData, stepsGoal, 5000);
  
  const barWidth = 30;
  const barGap = (chartWidth - barWidth * 7) / 6;
  
  let stepsSvg = `
    <svg width="100%" height="100%" viewBox="0 0 ${width} 200" style="overflow:visible;">
      <defs>
        <linearGradient id="barGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#00f2fe"/>
          <stop offset="100%" stop-color="#8a2be2"/>
        </linearGradient>
      </defs>
      
      <!-- Target Goal Dashline -->
      <line x1="${paddingX}" y1="${height - (stepsGoal / maxSteps) * 120 - 20}" x2="${width - paddingX}" y2="${height - (stepsGoal / maxSteps) * 120 - 20}" stroke="rgba(0, 242, 254, 0.4)" stroke-dasharray="3,3" stroke-width="1.5"/>
      <text x="${width - paddingX + 5}" y="${height - (stepsGoal / maxSteps) * 120 - 18}" fill="var(--primary)" font-size="7" font-weight="700">GOAL</text>
  `;
  
  stepsData.forEach((val, idx) => {
    const x = paddingX + idx * (barWidth + barGap);
    const barHeight = (val / maxSteps) * 120;
    const y = height - barHeight - 20;
    
    stepsSvg += `
      <!-- Rounded Cap Bar using SVG Rect -->
      <rect x="${x}" y="${y}" width="${barWidth}" height="${barHeight}" rx="4" class="svg-chart-bar" />
      <text x="${x + barWidth/2}" y="${y - 8}" fill="#fff" font-size="8" font-weight="700" text-anchor="middle">
        ${val > 0 ? val : ''}
      </text>
      <text x="${x + barWidth/2}" y="190" fill="var(--text-muted)" font-size="9" font-weight="600" text-anchor="middle">
        ${formatShortDate(dates[idx])}
      </text>
    `;
  });
  
  stepsSvg += `</svg>`;
  stepsContainer.innerHTML = stepsSvg;
}

// 7. COMPACT PAGE ROUTING (SPA Controller)
function switchTab(tabId) {
  // Update state
  AppState.activeTab = tabId;
  
  // Toggle nav nodes active class
  document.querySelectorAll(".nav-item").forEach(item => {
    if (item.getAttribute("data-tab") === tabId) {
      item.classList.add("active");
    } else {
      item.classList.remove("active");
    }
  });
  
  document.querySelectorAll(".mobile-nav-item").forEach(item => {
    if (item.getAttribute("data-tab") === tabId) {
      item.classList.add("active");
    } else {
      item.classList.remove("active");
    }
  });

  // Toggle tab panel nodes in markup
  document.querySelectorAll(".tab-panel").forEach(panel => {
    if (panel.id === tabId) {
      panel.classList.add("active");
    } else {
      panel.classList.remove("active");
    }
  });

  // Update Header Title context
  const titlesMap = {
    "dashboard": "Dashboard Summary",
    "library": "Workout Routines Library",
    "active-workout": "Interactive Session Workout",
    "progress": "Performance & History Logs",
    "profile": "Profile & Achievements Setup"
  };
  document.getElementById("header-page-title").textContent = titlesMap[tabId] || "GymFit";

  // Trigger contextual sub-renders
  if (tabId === "dashboard") {
    renderDashboard();
  } else if (tabId === "progress") {
    renderProgressTab();
  } else if (tabId === "active-workout") {
    renderActiveWorkoutState();
  } else if (tabId === "profile") {
    renderProfileTab();
  }
}

// Bind routing button click listeners
function initNavigation() {
  document.querySelectorAll(".nav-item").forEach(item => {
    item.addEventListener("click", () => switchTab(item.getAttribute("data-tab")));
  });
  
  document.querySelectorAll(".mobile-nav-item").forEach(item => {
    item.addEventListener("click", () => switchTab(item.getAttribute("data-tab")));
  });

  // Today spotlight launch route hook
  document.getElementById("btn-start-today-workout").addEventListener("click", () => {
    startWorkoutSession(WORKOUT_ROUTINES[0]); // Day 1 as today routine
  });
}

// 8. DASHBOARD TAB RENDERER
function renderDashboard() {
  // Update Steps Circular Ring & labels
  const todayStr = getTodayString();
  const todaySteps = AppState.stepsLog[todayStr] || 0;
  const goalSteps = AppState.profile.stepsGoal;
  
  document.getElementById("header-steps-logged").textContent = todaySteps.toLocaleString();
  document.getElementById("header-steps-goal").textContent = goalSteps.toLocaleString();
  document.getElementById("dash-steps-value").textContent = todaySteps.toLocaleString();
  
  // Streak values update
  document.getElementById("header-streak-num").textContent = AppState.streak;
  document.getElementById("sidebar-streak-num").textContent = AppState.streak;
  
  // Steps progress gauge visual update
  const circle = document.getElementById("steps-progress-circle");
  const radius = circle.r.baseVal.value;
  const circumference = 2 * Math.PI * radius;
  
  const percentage = Math.min(todaySteps / goalSteps, 1);
  const offset = circumference - percentage * circumference;
  circle.style.strokeDashoffset = offset;

  // Stats boxes metrics update
  document.getElementById("dash-stat-workouts").textContent = AppState.history.length;
  
  const totalReps = AppState.history.reduce((sum, h) => sum + (h.volumeKg > 0 ? Math.floor(h.volumeKg / 15) : 0), 0); // Simulated reps calculation
  document.getElementById("dash-stat-reps").textContent = totalReps;
  
  const totalCalories = AppState.history.length * 320; // 320 kCal estimated flat burn per workout
  document.getElementById("dash-stat-calories").textContent = totalCalories;

  // Today's Spotlight Routine summary card update
  const todayDay = new Date().getDay(); // 0 is Sunday, 1 is Monday...
  // Map day index to routine index, if Sunday or Rest Day, fallback to Full Body
  let routineIndex = 0; // Default Day 1
  if (todayDay >= 1 && todayDay <= 5) {
    routineIndex = todayDay - 1; // Map mon-fri to indices 0-4
  } else {
    routineIndex = 4; // Weekend active spotlight Full Body
  }
  
  const routine = WORKOUT_ROUTINES[routineIndex];
  document.getElementById("dash-workout-title").textContent = routine.name;
  document.getElementById("dash-workout-exercises").innerHTML = `
    <svg viewBox="0 0 24 24"><path d="M4 6H2v14c0 1.1.9 2 2 2h14v-2H4V6zm16-4H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-1 9h-4v4h-2v-4H9V9h4V5h2v4h4v2z"/></svg>
    ${routine.exercises.length} Exercises
  `;
  document.getElementById("dash-workout-duration").innerHTML = `
    <svg viewBox="0 0 24 24"><path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z"/></svg>
    ${routine.duration} Mins
  `;
  
  // Re-bind the click to make sure it loads correct day routine
  const startBtn = document.getElementById("btn-start-today-workout");
  // Clean listeners logic
  const newStartBtn = startBtn.cloneNode(true);
  startBtn.parentNode.replaceChild(newStartBtn, startBtn);
  newStartBtn.addEventListener("click", () => {
    startWorkoutSession(routine);
  });
}

// Bind Steps quick logging event listeners
function initStepsLogger() {
  const addBtn = document.getElementById("btn-add-steps-submit");
  const stepsInput = document.getElementById("input-steps-add");
  
  addBtn.addEventListener("click", () => {
    const amount = parseInt(stepsInput.value);
    if (!amount || amount <= 0) return;
    
    const todayStr = getTodayString();
    const currentSteps = AppState.stepsLog[todayStr] || 0;
    AppState.stepsLog[todayStr] = currentSteps + amount;
    
    // Check if goal reached to trigger achievements
    checkAchievements();
    
    stepsInput.value = "";
    saveState();
    renderDashboard();
    
    // Play quick positive UI click note chime
    playClickChime();
  });
}

function playClickChime() {
  try {
    const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    let osc = audioCtx.createOscillator();
    let gain = audioCtx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(1200, audioCtx.currentTime);
    gain.gain.setValueAtTime(0.05, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.1);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + 0.1);
  } catch(e) {}
}

// 9. WORKOUT LIBRARY TAB RENDERER
function renderLibrary() {
  const container = document.getElementById("library-cards-container");
  if (!container) return;
  
  let html = "";
  
  WORKOUT_ROUTINES.forEach(routine => {
    const diffClass = routine.difficulty.toLowerCase();
    
    html += `
      <div class="glass-card workout-card">
        <div class="workout-card-hdr">
          <span class="workout-card-day">${routine.day}</span>
          <span class="workout-card-difficulty ${diffClass}">${routine.difficulty}</span>
        </div>
        <h3 class="workout-card-title">${routine.name}</h3>
        <p class="workout-card-desc">${routine.desc}</p>
        <div class="workout-card-footer">
          <div class="workout-card-meta">
            <span>
              <svg viewBox="0 0 24 24"><path d="M4 6H2v14c0 1.1.9 2 2 2h14v-2H4V6zm16-4H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-1 9h-4v4h-2v-4H9V9h4V5h2v4h4v2z"/></svg>
              ${routine.exercises.length} Exercises
            </span>
            <span>
              <svg viewBox="0 0 24 24"><path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z"/></svg>
              ${routine.duration} mins
            </span>
          </div>
          <button class="btn btn-secondary" onclick="startWorkoutSessionById('${routine.id}')" style="padding: 0.5rem 1rem; font-size: 0.85rem;">
            Launch
          </button>
        </div>
      </div>
    `;
  });
  
  container.innerHTML = html;
}

// Global hook to launch session from libraries click
window.startWorkoutSessionById = function(routineId) {
  const routine = WORKOUT_ROUTINES.find(r => r.id === routineId);
  if (routine) {
    startWorkoutSession(routine);
  }
};

// 10. ACTIVE WORKOUT CONTROLLER LOGIC
function startWorkoutSession(routine) {
  // Initialize Active workout structures in state
  const exerciseState = {};
  routine.exercises.forEach(ex => {
    exerciseState[ex.id] = ex.sets.map((s, idx) => ({
      setIndex: idx + 1,
      targetReps: s.reps,
      targetWeight: s.weight,
      loggedReps: s.reps,
      loggedWeight: s.weight,
      completed: false
    }));
  });

  AppState.activeWorkout = {
    routine: routine,
    exerciseIndex: 0,
    setsState: exerciseState,
    startTime: Date.now()
  };

  saveState();
  switchTab("active-workout");
}

function renderActiveWorkoutState() {
  const activeStateEl = document.getElementById("workout-session-active-state");
  const completedStateEl = document.getElementById("workout-session-completed-state");
  const emptyStateEl = document.getElementById("workout-session-empty-state");

  if (!AppState.activeWorkout) {
    activeStateEl.style.display = "none";
    completedStateEl.style.display = "none";
    emptyStateEl.style.display = "block";
    return;
  }

  // Active workout setup display
  activeStateEl.style.display = "grid";
  completedStateEl.style.display = "none";
  emptyStateEl.style.display = "none";

  const session = AppState.activeWorkout;
  const routine = session.routine;
  const exercise = routine.exercises[session.exerciseIndex];

  // Set header details
  document.getElementById("active-workout-overall-title").textContent = routine.name;
  document.getElementById("active-exercise-count-display").textContent = `Exercise ${session.exerciseIndex + 1} of ${routine.exercises.length}`;

  // Current exercise cards text inputs load
  document.getElementById("current-exercise-name").textContent = exercise.name;
  document.getElementById("current-exercise-target").textContent = exercise.muscle;
  document.getElementById("current-exercise-instructions").textContent = exercise.instructions;
  document.getElementById("current-exercise-difficulty").textContent = routine.difficulty;

  // Toggle video modes default setup: Interactive Guide vs Youtube
  setupVideoContainer(exercise);

  // Render log rows
  renderSetsLogGrid(session, exercise);

  // Update navigation button states
  document.getElementById("btn-active-exercise-prev").disabled = (session.exerciseIndex === 0);
  document.getElementById("btn-active-exercise-next").disabled = (session.exerciseIndex === routine.exercises.length - 1);

  // Render overall progress percent values
  updateActiveSessionProgressBar(session);
}

// Video/Iframe source logic selector binding
function setupVideoContainer(exercise) {
  const visualOverlay = document.getElementById("video-visual-overlay");
  const player = document.getElementById("workout-iframe-player");
  const placeholderText = document.getElementById("visual-loop-placeholder-text");
  
  const showGuideBtn = document.getElementById("btn-show-visual-loop");
  const showVideoBtn = document.getElementById("btn-show-youtube-demo");
  
  // Show guide mode as default when starting exercise
  visualOverlay.style.opacity = "1";
  player.style.display = "none";
  player.src = "";
  
  showGuideBtn.classList.add("active");
  showVideoBtn.classList.remove("active");
  
  // Custom Visual metronome pacing guide loop text change
  placeholderText.innerHTML = `
    <div style="font-family:var(--font-display); font-weight:700; color:var(--primary); font-size:1.35rem; margin-bottom:0.5rem; text-transform:uppercase;">
      Tempo Metronome
    </div>
    <div style="font-size:0.85rem; color:var(--text-secondary); max-width:260px; margin-bottom:1rem;">
      Follow visual tempo breathing ring: <br>
      <strong>LIFT (2s) &bull; HOLD (1s) &bull; LOWER (2s)</strong>
    </div>
    <div class="tempo-ring-pulse" style="width: 50px; height: 50px; border-radius: 50%; border: 3px solid var(--primary); animation: tempo-scale 5s infinite ease-in-out;"></div>
    
    <style>
      @keyframes tempo-scale {
        0%, 100% { transform: scale(0.6); border-color: var(--primary); box-shadow: 0 0 10px rgba(0,242,254,0.1); }
        40% { transform: scale(1.3); border-color: var(--secondary); box-shadow: 0 0 25px rgba(138,43,226,0.4); }
        60% { transform: scale(1.3); border-color: var(--secondary); }
      }
    </style>
  `;

  // Dynamic buttons switching listeners
  const guideListener = () => {
    visualOverlay.style.opacity = "1";
    player.style.display = "none";
    player.src = "";
    showGuideBtn.classList.add("active");
    showVideoBtn.classList.remove("active");
  };
  
  const videoListener = () => {
    visualOverlay.style.opacity = "0";
    player.style.display = "block";
    player.src = exercise.video + "?autoplay=1&mute=1&loop=1&playlist=" + exercise.video.split('/').pop();
    showGuideBtn.classList.remove("active");
    showVideoBtn.classList.add("active");
  };
  
  // Re-bind to prevent duplication
  showGuideBtn.replaceWith(showGuideBtn.cloneNode(true));
  showVideoBtn.replaceWith(showVideoBtn.cloneNode(true));
  
  document.getElementById("btn-show-visual-loop").addEventListener("click", guideListener);
  document.getElementById("btn-show-youtube-demo").addEventListener("click", videoListener);
}

// Render dynamic rows checklist logger grid
function renderSetsLogGrid(session, exercise) {
  const container = document.getElementById("active-sets-log-rows-container");
  if (!container) return;
  
  const setsData = session.setsState[exercise.id];
  let html = "";

  setsData.forEach((set, index) => {
    const isCompleted = set.completed;
    const completedClass = isCompleted ? "completed" : "";
    const checkedClass = isCompleted ? "checked" : "";
    const disabledAttr = isCompleted ? "disabled" : "";

    html += `
      <div class="logger-row-inputs ${completedClass}" data-set-index="${index}">
        <div class="logger-row-item logger-set-label ${completedClass}">Set ${set.setIndex}</div>
        
        <div class="logger-row-item" style="font-size:0.85rem; font-weight:600; color:var(--text-secondary);">
          ${set.targetReps} reps @ ${set.targetWeight}kg
        </div>
        
        <div class="logger-row-item" style="display:flex; justify-content:center; gap:0.25rem; align-items:center;">
          <input type="number" class="logger-input-field reps-input" value="${set.loggedReps}" ${disabledAttr} style="width:50px;">
          <input type="number" class="logger-input-field weight-input" value="${set.loggedWeight}" ${disabledAttr} style="width:55px;">
        </div>
        
        <div class="logger-row-item">
          <button class="logger-check-btn ${checkedClass}" onclick="toggleSetCheck('${exercise.id}', ${index})">
            <svg viewBox="0 0 24 24">
              <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
            </svg>
          </button>
        </div>
      </div>
    `;
  });

  container.innerHTML = html;
  
  // Add listeners to input changes to update values in session state
  container.querySelectorAll(".logger-row-inputs").forEach(row => {
    const idx = parseInt(row.getAttribute("data-set-index"));
    const repsIn = row.querySelector(".reps-input");
    const weightIn = row.querySelector(".weight-input");
    
    if (repsIn && weightIn) {
      repsIn.addEventListener("input", (e) => {
        setsData[idx].loggedReps = parseInt(e.target.value) || 0;
        saveState();
      });
      weightIn.addEventListener("input", (e) => {
        setsData[idx].loggedWeight = parseFloat(e.target.value) || 0;
        saveState();
      });
    }
  });
}

// Handle sets completion check toggle click
window.toggleSetCheck = function(exerciseId, setIdx) {
  const session = AppState.activeWorkout;
  if (!session) return;
  
  const set = session.setsState[exerciseId][setIdx];
  const exercise = session.routine.exercises[session.exerciseIndex];
  
  set.completed = !set.completed;
  saveState();
  
  // Play subtle chime
  playClickChime();
  
  // If set is completed, launch next set timer!
  if (set.completed) {
    // Check if there are remaining uncompleted sets in this exercise
    const allSets = session.setsState[exerciseId];
    const isLastSet = (setIdx === allSets.length - 1);
    
    // Launch timer automatically unless it is the last set of the workout session
    const isLastExercise = (session.exerciseIndex === session.routine.exercises.length - 1);
    
    if (!(isLastExercise && isLastSet)) {
      startRestTimer(exercise.rest || 60);
    }
  } else {
    // If unchecked, turn off rest timer
    stopRestTimer();
  }
  
  renderActiveWorkoutState();
};

// Calculate and update progress metrics
function updateActiveSessionProgressBar(session) {
  let totalSetsCount = 0;
  let completedSetsCount = 0;
  
  Object.values(session.setsState).forEach(sets => {
    totalSetsCount += sets.length;
    completedSetsCount += sets.filter(s => s.completed).length;
  });
  
  const percent = totalSetsCount > 0 ? Math.round((completedSetsCount / totalSetsCount) * 100) : 0;
  
  document.getElementById("active-workout-percent-text").textContent = `${percent}% Done`;
  document.getElementById("active-workout-progress-fill").style.width = `${percent}%`;
}

// Navigation flow hooks
function initActiveWorkoutActions() {
  // Navigation Arrows
  document.getElementById("btn-active-exercise-prev").addEventListener("click", () => {
    if (AppState.activeWorkout && AppState.activeWorkout.exerciseIndex > 0) {
      stopRestTimer();
      AppState.activeWorkout.exerciseIndex--;
      saveState();
      renderActiveWorkoutState();
    }
  });

  document.getElementById("btn-active-exercise-next").addEventListener("click", () => {
    if (AppState.activeWorkout) {
      const routine = AppState.activeWorkout.routine;
      if (AppState.activeWorkout.exerciseIndex < routine.exercises.length - 1) {
        stopRestTimer();
        AppState.activeWorkout.exerciseIndex++;
        saveState();
        renderActiveWorkoutState();
      }
    }
  });

  // Skippable Rest buttons
  document.getElementById("btn-timer-skip").addEventListener("click", () => {
    stopRestTimer();
  });
  
  document.getElementById("btn-timer-add30").addEventListener("click", () => {
    if (timerInterval && timerSecondsRemaining > 0) {
      timerSecondsRemaining += 30;
      updateTimerDisplay();
    }
  });

  // Cancel Abort Workout
  document.getElementById("btn-cancel-workout").addEventListener("click", () => {
    if (confirm("Are you sure you want to cancel and delete today's active session?")) {
      stopRestTimer();
      AppState.activeWorkout = null;
      saveState();
      renderActiveWorkoutState();
    }
  });

  // Finish completed workout
  document.getElementById("btn-finish-workout").addEventListener("click", () => {
    finishWorkoutSession();
  });

  // Return from finished state dashboard button
  document.getElementById("btn-return-dashboard").addEventListener("click", () => {
    switchTab("dashboard");
  });

  // Empty state browse hook
  document.getElementById("btn-empty-goto-library").addEventListener("click", () => {
    switchTab("library");
  });
}

function finishWorkoutSession() {
  const session = AppState.activeWorkout;
  if (!session) return;
  
  stopRestTimer();

  // 1. Gather stats: volume calculated as Sum(completed_sets: reps * weight)
  let totalVolume = 0;
  let completedExercisesCount = 0;
  
  Object.values(session.setsState).forEach(sets => {
    const completedSets = sets.filter(s => s.completed);
    if (completedSets.length > 0) {
      completedExercisesCount++;
      completedSets.forEach(s => {
        totalVolume += s.loggedReps * s.loggedWeight;
      });
    }
  });

  const durationMins = Math.round((Date.now() - session.startTime) / 60000) || 12; // fallback minimum minutes

  // Create completed workout history log object
  const logRecord = {
    id: "hist-" + Date.now(),
    date: getTodayString(),
    name: session.routine.name,
    exercisesCount: completedExercisesCount,
    volumeKg: Math.round(totalVolume),
    durationMins: durationMins
  };

  // Append history log
  AppState.history.unshift(logRecord);

  // 2. Adjust consistency streaks index
  const todayStr = getTodayString();
  if (AppState.lastActiveDate !== todayStr) {
    if (AppState.lastActiveDate) {
      const lastActive = new Date(AppState.lastActiveDate);
      const today = new Date(todayStr);
      const diffTime = Math.abs(today - lastActive);
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      
      if (diffDays === 1) {
        // Workout on consecutive day: increment streak
        AppState.streak++;
      } else if (diffDays > 1) {
        // Broke streak: reset back to 1
        AppState.streak = 1;
      }
    } else {
      // First workout ever
      AppState.streak = 1;
    }
    AppState.lastActiveDate = todayStr;
  }

  // 3. Clear session running
  AppState.activeWorkout = null;
  saveState();

  // 4. Trigger Milestone Achievements check
  checkAchievements();

  // 5. Update Finished Screen text components
  document.getElementById("completed-stat-duration").textContent = `${durationMins}m`;
  document.getElementById("completed-stat-exercises").textContent = completedExercisesCount;
  document.getElementById("completed-stat-volume").textContent = Math.round(totalVolume).toLocaleString() + " kg";
  
  const encouragementMsgs = [
    "Phenomenal session! You're crushing it.",
    "Iron yields to consistency. Fantastic workout finished!",
    "Another block laid. You are becoming unstoppable!",
    "No coach needed. Your dedication is your drive."
  ];
  document.getElementById("workout-completed-encouragement").textContent = encouragementMsgs[Math.floor(Math.random() * encouragementMsgs.length)];

  // Switch display state tabs to finished
  document.getElementById("workout-session-active-state").style.display = "none";
  document.getElementById("workout-session-completed-state").style.display = "block";

  // Trigger vector particles celebration!
  if (Confetti) {
    Confetti.start();
  }
}

// 11. PROGRESS & HISTORICAL LOGS TAB
function renderProgressTab() {
  // Render Dynamic SVG Graphs first
  renderAnalyticsCharts();
  
  // Render history records list
  const container = document.getElementById("history-items-scroller-container");
  if (!container) return;
  
  if (AppState.history.length === 0) {
    container.innerHTML = `
      <div class="history-empty-placeholder">
        <svg viewBox="0 0 24 24"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-2 10h-4v4h-2v-4H7v-2h4V7h2v4h4v2z"/></svg>
        <span>No workout history found. Track your first session to see logs!</span>
      </div>
    `;
    return;
  }

  let html = "";
  AppState.history.forEach(log => {
    html += `
      <div class="history-log-row">
        <div class="history-log-details">
          <div class="history-log-title">${log.name}</div>
          <div class="history-log-meta">
            <span>
              <svg viewBox="0 0 24 24" fill="var(--text-muted)" style="width:12px;height:12px;"><path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-2-1.9-2-2-2zm0 16H5V8h14v11z"/></svg>
              ${formatShortDate(log.date)}
            </span>
            <span>
              <svg viewBox="0 0 24 24" fill="var(--text-muted)" style="width:12px;height:12px;"><path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z"/></svg>
              ${log.durationMins} mins
            </span>
            <span>
              <svg viewBox="0 0 24 24" fill="var(--text-muted)" style="width:12px;height:12px;"><path d="M4 6H2v14c0 1.1.9 2 2 2h14v-2H4V6zm16-4H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-1 9h-4v4h-2v-4H9V9h4V5h2v4h4v2z"/></svg>
              ${log.exercisesCount} exercises
            </span>
          </div>
        </div>
        <div class="history-log-volume">
          <span class="history-volume-val">${log.volumeKg.toLocaleString()} kg</span>
          <span class="history-volume-lbl">Volume Logged</span>
        </div>
      </div>
    `;
  });
  
  container.innerHTML = html;
}

// Clear historical logs actions
function initHistoryLoggerActions() {
  document.getElementById("btn-clear-history-logs").addEventListener("click", () => {
    if (confirm("Danger! Are you sure you want to permanently clear all completed history logs? This cannot be undone.")) {
      AppState.history = [];
      saveState();
      renderProgressTab();
      renderDashboard();
    }
  });
}

// 12. USER PROFILE & ACHIEVEMENT MOTIVATIONS
function renderProfileTab() {
  // Update texts fields
  document.getElementById("profile-display-name").textContent = AppState.profile.name;
  document.getElementById("profile-avatar-giant-letter").textContent = AppState.profile.name.charAt(0).toUpperCase();
  document.getElementById("sidebar-avatar-letter").textContent = AppState.profile.name.charAt(0).toUpperCase();
  document.getElementById("sidebar-profile-name").textContent = AppState.profile.name;
  
  // Set form inputs values
  document.getElementById("profile-name-input").value = AppState.profile.name;
  document.getElementById("profile-goal-steps").value = AppState.profile.stepsGoal;
  document.getElementById("profile-fitness-target").value = AppState.profile.fitnessTarget;
  document.getElementById("profile-workout-count-goal").value = AppState.profile.workoutGoal;

  // Level Badge Calculation
  const totalCompleted = AppState.history.length;
  let levelName = "Bronze Soloist";
  if (totalCompleted >= 15) levelName = "Diamond Gym Warrior";
  else if (totalCompleted >= 8) levelName = "Elite Titan Trainer";
  else if (totalCompleted >= 3) levelName = "Silver Iron Athlete";
  
  document.getElementById("profile-streak-badge").textContent = `${levelName} (Lvl ${Math.max(1, Math.floor(totalCompleted/3) + 1)})`;

  // Render Achievements Unlocked classes
  checkAchievements();
}

function initProfileSettingsForm() {
  document.getElementById("btn-save-profile-settings").addEventListener("click", () => {
    const nameVal = document.getElementById("profile-name-input").value.trim();
    const stepsVal = parseInt(document.getElementById("profile-goal-steps").value) || 10000;
    const targetVal = document.getElementById("profile-fitness-target").value;
    const workoutsVal = parseInt(document.getElementById("profile-workout-count-goal").value) || 4;
    
    if (!nameVal) return;
    
    AppState.profile.name = nameVal;
    AppState.profile.stepsGoal = stepsVal;
    AppState.profile.fitnessTarget = targetVal;
    AppState.profile.workoutGoal = workoutsVal;
    
    saveState();
    renderProfileTab();
    renderDashboard();
    
    alert("Profile settings successfully updated!");
  });
}

// Checking triggers milestones and adding "unlocked" class styling to achievements boxes
function checkAchievements() {
  const badgeStreak1 = document.getElementById("badge-streak-1");
  const badgeStreak3 = document.getElementById("badge-streak-3");
  const badgeStreak5 = document.getElementById("badge-streak-5");
  const badgeStep10k = document.getElementById("badge-step-10k");
  
  if (!badgeStreak1) return;

  const totalFinished = AppState.history.length;
  const highestStreak = AppState.streak;
  
  // Achievement 1: Complete any routine
  if (totalFinished >= 1) {
    badgeStreak1.classList.add("unlocked");
  } else {
    badgeStreak1.classList.remove("unlocked");
  }
  
  // Achievement 2: Log 3 workouts total
  if (totalFinished >= 3) {
    badgeStreak3.classList.add("unlocked");
  } else {
    badgeStreak3.classList.remove("unlocked");
  }

  // Achievement 3: Streak of 3 consecutive active days reached
  if (highestStreak >= 3) {
    badgeStreak5.classList.add("unlocked");
  } else {
    badgeStreak5.classList.remove("unlocked");
  }

  // Achievement 4: 10k steps in a single day reached
  const hit10k = Object.values(AppState.stepsLog).some(val => val >= 10000);
  if (hit10k) {
    badgeStep10k.classList.add("unlocked");
  } else {
    badgeStep10k.classList.remove("unlocked");
  }
}

// 13. GLOBAL INITIALIZER
window.addEventListener("DOMContentLoaded", () => {
  // Load State from storage
  loadState();
  
  // Initialize routes
  initNavigation();
  
  // Initialize Dashboard steps actions
  initStepsLogger();
  
  // Populate library cards list
  renderLibrary();
  
  // Init session timers and logging matrix hooks
  initActiveWorkoutActions();
  
  // Init histories panel clear handlers
  initHistoryLoggerActions();
  
  // Init profile forms
  initProfileSettingsForm();
  
  // Render dashboard values on home load
  renderDashboard();
});
