// Neovim Keystroke Practice - JavaScript File
// Practice: gcc (comment), gc (comment motion)

// ============================================
// Practice: ciw, caw, ci", ci', ci`
// ============================================

const appName = "Neovim Practice";
const version = '1.0.0';
const author = `Vim Master`;

// ============================================
// Practice: ci(, ci[, ci{, ca(, ca[, ca{
// ============================================

function calculateSum(numbers) {
  return numbers.reduce((acc, num) => acc + num, 0);
}

function filterEven(arr) {
  return arr.filter((item) => item % 2 === 0);
}

const data = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const evenNumbers = filterEven(data);
const total = calculateSum(evenNumbers);

// ============================================
// Practice: %, [[, ]], [{, ]}
// ============================================

class VimPractice {
  constructor(name) {
    this.name = name;
    this.score = 0;
    this.level = 1;
  }

  incrementScore(points) {
    this.score += points;
    if (this.score >= 100) {
      this.levelUp();
    }
  }

  levelUp() {
    this.level += 1;
    this.score = 0;
    console.log(`Level up! Now at level ${this.level}`);
  }

  getStatus() {
    return {
      name: this.name,
      score: this.score,
      level: this.level,
    };
  }
}

// ============================================
// Practice: f, F, t, T, ; ,
// ============================================

const motionCommands = {
  h: "move left",
  j: "move down",
  k: "move up",
  l: "move right",
  w: "next word start",
  b: "previous word start",
  e: "next word end",
  ge: "previous word end",
  "0": "line start",
  "^": "first non-blank",
  "$": "line end",
  gg: "file start",
  G: "file end",
};

// ============================================
// Practice: yy, dd, p, P, y$, d$
// ============================================

const editCommands = [
  { key: "i", action: "insert before cursor" },
  { key: "a", action: "insert after cursor" },
  { key: "I", action: "insert at line start" },
  { key: "A", action: "insert at line end" },
  { key: "o", action: "new line below" },
  { key: "O", action: "new line above" },
  { key: "x", action: "delete character" },
  { key: "dd", action: "delete line" },
  { key: "yy", action: "yank line" },
  { key: "p", action: "paste after" },
  { key: "P", action: "paste before" },
  { key: "u", action: "undo" },
  { key: "Ctrl-r", action: "redo" },
];

// ============================================
// Practice: va", vi", va', vi', va`, vi`
// ============================================

function displayMessage(type, message) {
  const prefix = type === "error" ? "[ERROR]" : "[INFO]";
  const timestamp = new Date().toISOString();
  console.log(`${prefix} ${timestamp}: ${message}`);
}

function validateInput(input) {
  if (typeof input !== "string") {
    displayMessage("error", "Input must be a string");
    return false;
  }
  if (input.length === 0) {
    displayMessage("error", "Input cannot be empty");
    return false;
  }
  return true;
}

// ============================================
// Practice: zz, zt, zb (scroll positioning)
// ============================================

const practiceExercises = [
  "Delete this entire line with dd",
  "Change the word 'entire' to 'whole' with ciw",
  "Yank this line and paste it below with yy and p",
  "Go to the end of this line with $",
  "Go to the beginning of this line with 0",
  "Delete from cursor to end of line with D",
  "Change from cursor to end of line with C",
  "Join this line with the next using J",
  "Indent this line with >>",
  "Outdent this line with <<",
];

// ============================================
// DOM Interaction (Practice with real code)
// ============================================

document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("practiceBtn");
  const practice = new VimPractice("Student");

  btn.addEventListener("click", () => {
    practice.incrementScore(10);
    const status = practice.getStatus();
    displayMessage("info", `Score: ${status.score}, Level: ${status.level}`);
  });

  console.log("Vim Practice initialized!");
  console.log("Commands to practice:", Object.keys(motionCommands).length);
  console.log("Exercises available:", practiceExercises.length);
});

// ============================================
// Export for module usage
// ============================================

export { VimPractice, motionCommands, editCommands, practiceExercises };
