// StarBuddy — Static Configuration Data

const THEMES = {
  space: {
    id: 'space', name: 'Space Adventure', emoji: '🚀',
    bg: 'linear-gradient(135deg, #0a0020 0%, #1a0533 40%, #0d0a3a 100%)',
    primary: '#6c3adb', secondary: '#9b5de5', accent: '#f7c948',
    card: 'rgba(108,58,219,0.15)', glow: '#6c3adb',
    particles: ['⭐', '🌟', '✨', '💫', '🌙', '🪐'],
    sounds: 'synth'
  },
  jungle: {
    id: 'jungle', name: 'Jungle Safari', emoji: '🦁',
    bg: 'linear-gradient(135deg, #051a0a 0%, #0d3320 40%, #1a2a0d 100%)',
    primary: '#2d9e5a', secondary: '#3dbd6e', accent: '#f4a825',
    card: 'rgba(45,158,90,0.15)', glow: '#2d9e5a',
    particles: ['🌿', '🦋', '🌺', '🍃', '🌸', '✨'],
    sounds: 'tribal'
  },
  princess: {
    id: 'princess', name: 'Princess Castle', emoji: '👸',
    bg: 'linear-gradient(135deg, #1a0a1f 0%, #3a0d2e 40%, #1f0a2e 100%)',
    primary: '#d45db3', secondary: '#e879c8', accent: '#f9e04b',
    card: 'rgba(212,93,179,0.15)', glow: '#d45db3',
    particles: ['💜', '🌸', '✨', '💎', '🌟', '🦄'],
    sounds: 'bells'
  },
  robot: {
    id: 'robot', name: 'Robot World', emoji: '🤖',
    bg: 'linear-gradient(135deg, #050d1a 0%, #0d1a2e 40%, #0a1520 100%)',
    primary: '#2d7dd2', secondary: '#3d94f0', accent: '#00f5d4',
    card: 'rgba(45,125,210,0.15)', glow: '#00f5d4',
    particles: ['⚡', '🔧', '⚙️', '💡', '🔬', '✨'],
    sounds: 'electronic'
  },
  ocean: {
    id: 'ocean', name: 'Ocean World', emoji: '🐬',
    bg: 'linear-gradient(135deg, #000d1a 0%, #001a3a 40%, #001020 100%)',
    primary: '#0077cc', secondary: '#0095ff', accent: '#00e5c9',
    card: 'rgba(0,119,204,0.15)', glow: '#00e5c9',
    particles: ['🌊', '🐠', '🦈', '🐙', '🐚', '✨'],
    sounds: 'waves'
  },
  dino: {
    id: 'dino', name: 'Dinosaur Planet', emoji: '🦕',
    bg: 'linear-gradient(135deg, #0a1000 0%, #1a2200 40%, #0d1500 100%)',
    primary: '#5a8c1a', secondary: '#75b520', accent: '#f28b30',
    card: 'rgba(90,140,26,0.15)', glow: '#75b520',
    particles: ['🦕', '🌋', '🍄', '🌿', '💚', '✨'],
    sounds: 'rumble'
  }
};

const AVATARS = [
  { id: 'cosmo', name: 'Cosmo', emoji: '⭐', unlocked: true, color: '#f7c948' },
  { id: 'luna', name: 'Luna', emoji: '🌙', unlocked: true, color: '#9b5de5' },
  { id: 'rex', name: 'Rex', emoji: '🦕', unlocked: false, cost: 100, color: '#75b520' },
  { id: 'bubbles', name: 'Bubbles', emoji: '🐬', unlocked: false, cost: 100, color: '#00e5c9' },
  { id: 'rose', name: 'Rose', emoji: '🌸', unlocked: false, cost: 150, color: '#d45db3' },
  { id: 'bolt', name: 'Bolt', emoji: '⚡', unlocked: false, cost: 150, color: '#00f5d4' },
  { id: 'leo', name: 'Leo', emoji: '🦁', unlocked: false, cost: 200, color: '#f4a825' },
  { id: 'nova', name: 'Nova', emoji: '🚀', unlocked: false, cost: 200, color: '#6c3adb' }
];

const BADGES = [
  { id: 'first_alarm', name: 'Early Bird', desc: 'Dismissed your first alarm', emoji: '🐦', earned: false },
  { id: 'streak_3', name: 'Hat Trick', desc: '3-day streak achieved!', emoji: '🎩', earned: false },
  { id: 'streak_7', name: 'Week Warrior', desc: '7-day streak champion!', emoji: '🗡️', earned: false },
  { id: 'streak_30', name: 'Habit Hero', desc: '30-day streak legend!', emoji: '🦸', earned: false },
  { id: 'tasks_10', name: 'Task Master', desc: 'Completed 10 tasks', emoji: '✅', earned: false },
  { id: 'tasks_50', name: 'Super Achiever', desc: 'Completed 50 tasks', emoji: '🏅', earned: false },
  { id: 'tasks_100', name: 'Legend', desc: 'Completed 100 tasks!', emoji: '🏆', earned: false },
  { id: 'full_routine', name: 'Routine Rockstar', desc: 'Completed a full routine', emoji: '🎸', earned: false },
  { id: 'level_5', name: 'Rising Star', desc: 'Reached Level 5!', emoji: '⭐', earned: false },
  { id: 'level_10', name: 'Star Explorer', desc: 'Reached Level 10!', emoji: '🌟', earned: false },
  { id: 'level_20', name: 'Cosmic Hero', desc: 'Reached Level 20!', emoji: '🚀', earned: false },
  { id: 'math_champ', name: 'Math Genius', desc: 'Solved 5 math challenges', emoji: '🧮', earned: false },
  { id: 'calendar_month', name: 'Planner Pro', desc: 'Filled a full calendar month', emoji: '📅', earned: false },
  { id: 'water_week', name: 'Hydration Hero', desc: 'Drank water 7 days in a row', emoji: '💧', earned: false }
];

const DEFAULT_ROUTINES = {
  morning: {
    name: 'Morning Routine', emoji: '🌅',
    tasks: [
      { id: 'wake_up', label: 'Wake up & stretch', emoji: '🤸', xp: 10, done: false },
      { id: 'brush_teeth', label: 'Brush teeth', emoji: '🦷', xp: 10, done: false },
      { id: 'wash_face', label: 'Wash face', emoji: '🚿', xp: 10, done: false },
      { id: 'get_dressed', label: 'Get dressed', emoji: '👕', xp: 10, done: false },
      { id: 'eat_breakfast', label: 'Eat breakfast', emoji: '🥣', xp: 15, done: false },
      { id: 'pack_bag', label: 'Pack school bag', emoji: '🎒', xp: 15, done: false },
    ]
  },
  homework: {
    name: 'Homework Time', emoji: '📚',
    tasks: [
      { id: 'hw_setup', label: 'Set up desk & materials', emoji: '📐', xp: 5, done: false },
      { id: 'hw_drink', label: 'Drink water first', emoji: '💧', xp: 5, done: false },
      { id: 'hw_math', label: 'Math homework', emoji: '➗', xp: 20, done: false },
      { id: 'hw_reading', label: 'Reading assignment', emoji: '📖', xp: 20, done: false },
      { id: 'hw_review', label: 'Review & pack up', emoji: '✅', xp: 10, done: false },
    ]
  },
  chores: {
    name: 'Chores', emoji: '🧹',
    tasks: [
      { id: 'make_bed', label: 'Make the bed', emoji: '🛏️', xp: 15, done: false },
      { id: 'tidy_room', label: 'Tidy up room', emoji: '🧹', xp: 20, done: false },
      { id: 'help_dishes', label: 'Help with dishes', emoji: '🍽️', xp: 15, done: false },
      { id: 'feed_pet', label: 'Feed the pet', emoji: '🐾', xp: 15, done: false },
    ]
  },
  bedtime: {
    name: 'Bedtime Routine', emoji: '🌙',
    tasks: [
      { id: 'bath', label: 'Take a bath/shower', emoji: '🛁', xp: 15, done: false },
      { id: 'pj', label: 'Put on pajamas', emoji: '🌙', xp: 5, done: false },
      { id: 'brush_night', label: 'Brush teeth', emoji: '🦷', xp: 10, done: false },
      { id: 'read_night', label: 'Read a book', emoji: '📖', xp: 20, done: false },
      { id: 'lights_out', label: 'Lights out!', emoji: '💤', xp: 10, done: false },
    ]
  },
  exercise: {
    name: 'Exercise', emoji: '🏃',
    tasks: [
      { id: 'warmup', label: 'Warm up (5 min)', emoji: '🤸', xp: 10, done: false },
      { id: 'run', label: 'Run or walk outside', emoji: '🏃', xp: 25, done: false },
      { id: 'jump', label: '20 jumping jacks', emoji: '⚡', xp: 15, done: false },
      { id: 'cooldown', label: 'Cool down stretch', emoji: '🧘', xp: 10, done: false },
    ]
  }
};

const ALARM_TYPES = [
  { id: 'wake', label: 'Wake Up', emoji: '☀️', color: '#f7c948' },
  { id: 'homework', label: 'Homework', emoji: '📚', color: '#6c3adb' },
  { id: 'bedtime', label: 'Bedtime', emoji: '🌙', color: '#9b5de5' },
  { id: 'water', label: 'Drink Water', emoji: '💧', color: '#00e5c9' },
  { id: 'study', label: 'Study Break', emoji: '🧠', color: '#3d94f0' },
  { id: 'break', label: 'Take a Break', emoji: '🎮', color: '#2d9e5a' }
];

const CHALLENGE_TYPES = [
  { id: 'math', label: 'Math Challenge', emoji: '🧮', desc: 'Solve a math problem!' },
  { id: 'shake', label: 'Shake It!', emoji: '📳', desc: 'Shake your device!' },
  { id: 'stars', label: 'Catch the Stars', emoji: '⭐', desc: 'Tap all the stars!' }
];

const COSMO_MESSAGES = {
  morning: ["Good morning, superstar! ☀️ Let's make today amazing!", "Rise and shine! Cosmo is cheering for you! 🌟", "A new day, new adventures await! 🚀"],
  afternoon: ["You're doing amazing! Keep it up! 💪", "Halfway through the day — you're crushing it! ⭐", "Time for some awesome tasks! Let's go! 🎯"],
  evening: ["What a fantastic day! You should be proud! 🌟", "Wind down time — you earned it, champion! 🏆", "Almost bedtime — let's finish strong! 🌙"],
  task_done: ["Woohoo! +10 XP! You're on fire! 🔥", "Amazing! Keep going, star! ⭐", "Boom! Task crushed! 💥", "Yes! You're unstoppable! 🚀"],
  streak: ["🔥 Streak is on fire! Keep going!", "Day {n} streak! You're legendary!", "WOW! {n} days in a row! Superhero level!"],
  level_up: ["🎉 LEVEL UP! You're now Level {n}! Incredible!", "New level unlocked! You're getting stronger every day! 💪", "LEVEL {n}! Cosmo is SO proud of you! ⭐"],
  alarm_dismissed: ["You conquered the challenge! +25 XP! ⭐", "Math master! Alarm defeated! 🧮", "Star catcher! You're amazing! 🌟"],
  idle: ["Hey! Cosmo misses you! 👋", "Come back and earn some stars! ⭐", "Your routines are waiting! 🚀"]
};

const XP_TABLE = [0, 100, 250, 450, 700, 1000, 1350, 1750, 2200, 2700, 3250, 3850, 4500, 5200, 5950, 6750, 7600, 8500, 9450, 10450, 11500];

const MATH_CHALLENGES = [
  () => { const a = Math.floor(Math.random()*10)+1, b = Math.floor(Math.random()*10)+1; return { q: `${a} + ${b} = ?`, a: a+b }; },
  () => { const a = Math.floor(Math.random()*10)+5, b = Math.floor(Math.random()*5)+1; return { q: `${a} - ${b} = ?`, a: a-b }; },
  () => { const a = Math.floor(Math.random()*5)+2, b = Math.floor(Math.random()*5)+2; return { q: `${a} × ${b} = ?`, a: a*b }; }
];

const MOOD_EMOJIS = ['😴', '😞', '😐', '🙂', '😊', '😄', '🤩'];
const MOOD_LABELS = ['Tired', 'Sad', 'Meh', 'Okay', 'Good', 'Great', 'Amazing!'];

const EVENT_CATEGORIES = [
  { id: 'school', label: 'School', color: '#6c3adb', emoji: '🏫' },
  { id: 'homework', label: 'Homework', color: '#f7c948', emoji: '📚' },
  { id: 'fun', label: 'Fun', color: '#2d9e5a', emoji: '🎉' },
  { id: 'sports', label: 'Sports', color: '#f28b30', emoji: '⚽' },
  { id: 'health', label: 'Health', color: '#00e5c9', emoji: '💊' },
  { id: 'birthday', label: 'Birthday', color: '#d45db3', emoji: '🎂' },
  { id: 'family', label: 'Family', color: '#3d94f0', emoji: '👨‍👩‍👧' }
];
