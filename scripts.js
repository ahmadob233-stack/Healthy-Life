// Presentation slides
const slides = document.querySelectorAll(".slide");
const prevButton = document.getElementById("prevSlide");
const nextButton = document.getElementById("nextSlide");
const dotsContainer = document.getElementById("slideDots");

let currentSlide = 0;

function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.toggle("active", i === index);

    const number = slide.querySelector(".slide-number");
    if (number) {
      number.textContent = `${i + 1}/${slides.length}`;
    }
  });

  const dots = dotsContainer.querySelectorAll(".slide-dot");
  dots.forEach((dot, i) => {
    dot.classList.toggle("active", i === index);
  });
}

slides.forEach((slide, index) => {
  const dot = document.createElement("button");
  dot.type = "button";
  dot.className = "slide-dot";
  dot.setAttribute("aria-label", `الانتقال إلى الشريحة ${index + 1}`);

  dot.addEventListener("click", () => {
    currentSlide = index;
    showSlide(currentSlide);
  });

  dotsContainer.appendChild(dot);
});

if (nextButton && prevButton && slides.length > 0) {
  nextButton.addEventListener("click", () => {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
  });

  prevButton.addEventListener("click", () => {
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    showSlide(currentSlide);
  });

  showSlide(currentSlide);
}


// Water counter
let water = 0;

const waterCount = document.getElementById("waterCount");

document.getElementById("addWater")?.addEventListener("click", () => {
  water++;
  waterCount.textContent = water;
});

document.getElementById("removeWater")?.addEventListener("click", () => {
  if (water > 0) {
    water--;
    waterCount.textContent = water;
  }
});


// Healthy habits
const habits = document.querySelectorAll(".habit");
const habitProgress = document.getElementById("habitProgress");

function updateHabits() {
  const completed = document.querySelectorAll(".habit:checked").length;

  if (habitProgress) {
    habitProgress.textContent =
      `أنجزت ${completed} من ${habits.length} عادات`;
  }
}

habits.forEach(habit => {
  habit.addEventListener("change", updateHabits);
});

updateHabits();


// Quiz
document.querySelectorAll(".quiz-question").forEach(question => {
  const answers = question.querySelectorAll(".answer-option");
  const feedback = question.querySelector(".quiz-feedback");

  answers.forEach(answer => {
    answer.addEventListener("click", () => {
      if (question.dataset.answered === "true") return;

      question.dataset.answered = "true";

      const correct = answer.dataset.correct === "true";

      answer.classList.add(correct ? "correct" : "wrong");

      if (feedback) {
        feedback.textContent = correct
          ? "إجابة صحيحة! أحسنت."
          : "إجابة غير صحيحة، حاول تذكر المعلومة الصحيحة.";
        feedback.style.color = correct ? "#159b75" : "#c44b4b";
      }

      answers.forEach(option => {
        option.disabled = true;

        if (option.dataset.correct === "true") {
          option.classList.add("correct");
        }
      });
    });
  });
});


// Dark mode
const darkModeButton = document.getElementById("darkModeBtn");

darkModeButton?.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");

  darkModeButton.textContent =
    document.body.classList.contains("dark-mode")
      ? "الوضع النهاري"
      : "الوضع الليلي";
});


// Back to top
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
  if (backToTop) {
    backToTop.style.display = window.scrollY > 300 ? "block" : "none";
  }
});

backToTop?.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});

// ==================================
// 1. Daily Mood Tracker
// ==================================

const moodButtons = document.querySelectorAll(".mood-btn");
const moodMessage = document.getElementById("moodMessage");
const statMood = document.getElementById("statMood");

const moodMessages = {
  "سعيد": "رائع! حافظ على الأشياء التي تمنحك شعوراً جيداً 🌟",
  "جيد": "جميل! استمر في الاهتمام بنفسك وبوقتك 💚",
  "عادي": "لا بأس، خذ يومك بهدوء واهتم براحتك 🌿",
  "متعب": "خذ قسطاً من الراحة، وتحدث مع شخص تثق به إذا احتجت للدعم 💙"
};

moodButtons.forEach(button => {
  button.addEventListener("click", () => {
    moodButtons.forEach(item => item.classList.remove("selected"));

    button.classList.add("selected");

    const mood = button.dataset.mood;

    moodMessage.textContent = moodMessages[mood];
    statMood.textContent = mood;
  });
});


// ==================================
// 2. Random Healthy Meal Picker
// ==================================

const meals = [
  "سلطة الفواكه 🍓",
  "ساندويش الجبن والخضروات 🥪",
  "زبادي مع الشوفان 🍶",
  "سلطة الخضروات 🥗",
  "بيض مع خبز وخضروات 🍳",
  "سلطة التونة 🥙",
  "شوربة الخضروات 🍲"
];

const spinMeal = document.getElementById("spinMeal");
const mealWheel = document.getElementById("mealWheel");
const mealResult = document.getElementById("mealResult");

spinMeal?.addEventListener("click", () => {
  if (spinMeal.disabled) return;

  spinMeal.disabled = true;
  mealResult.textContent = "جاري اختيار وجبتك...";
  mealWheel.classList.remove("spinning");

  // Restart the animation
  void mealWheel.offsetWidth;
  mealWheel.classList.add("spinning");

  const randomMeal = meals[Math.floor(Math.random() * meals.length)];

  setTimeout(() => {
    mealResult.textContent = "اقتراحنا لك: " + randomMeal;
    mealWheel.classList.remove("spinning");
    spinMeal.disabled = false;
  }, 750);
});

/* =================================
   Focus and Rest Timer
   With Automatic Saving
================================= */

const timerMode = document.getElementById("timerMode");
const timerDisplay = document.getElementById("timerDisplay");

const startTimerBtn = document.getElementById("startTimer");
const pauseTimerBtn = document.getElementById("pauseTimer");
const resetTimerBtn = document.getElementById("resetTimer");
const switchTimerBtn = document.getElementById("switchTimer");

const timerStorageKey = "healthyLife_timer";

let isFocusMode = true;
let timerDuration = 25 * 60;
let remainingTime = timerDuration;
let timerInterval = null;
let endTime = null;

function updateTimerDisplay() {
    const minutes = Math.floor(remainingTime / 60);
    const seconds = remainingTime % 60;

    timerDisplay.textContent =
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0");

    timerMode.textContent = isFocusMode
        ? "وقت التركيز"
        : "وقت الراحة";

    switchTimerBtn.textContent = isFocusMode
        ? "التبديل إلى وقت الراحة"
        : "التبديل إلى وقت التركيز";
}

function saveTimerState() {
    const data = {
        remainingTime,
        isFocusMode,
        isRunning: timerInterval !== null,
        endTime
    };

    localStorage.setItem(timerStorageKey, JSON.stringify(data));
}

function stopTimer() {
    clearInterval(timerInterval);
    timerInterval = null;
}

function startCountdown() {
    if (timerInterval !== null || remainingTime <= 0) return;

    endTime = Date.now() + remainingTime * 1000;
    saveTimerState();

    timerInterval = setInterval(() => {
        remainingTime = Math.max(
            0,
            Math.ceil((endTime - Date.now()) / 1000)
        );

        updateTimerDisplay();

        if (remainingTime <= 0) {
            stopTimer();
            endTime = null;
            timerMode.textContent = "انتهى الوقت!";
            saveTimerState();
        }
    }, 250);
}

startTimerBtn.addEventListener("click", startCountdown);

pauseTimerBtn.addEventListener("click", () => {
    if (timerInterval !== null && endTime !== null) {
        remainingTime = Math.max(
            0,
            Math.ceil((endTime - Date.now()) / 1000)
        );
    }

    stopTimer();
    endTime = null;

    updateTimerDisplay();
    saveTimerState();
});

resetTimerBtn.addEventListener("click", () => {
    stopTimer();

    endTime = null;
    remainingTime = timerDuration;

    updateTimerDisplay();
    saveTimerState();
});

switchTimerBtn.addEventListener("click", () => {
    stopTimer();

    endTime = null;
    isFocusMode = !isFocusMode;

    timerDuration = isFocusMode ? 25 * 60 : 5 * 60;
    remainingTime = timerDuration;

    updateTimerDisplay();
    saveTimerState();
});

function loadTimerState() {
    const saved = localStorage.getItem(timerStorageKey);

    if (!saved) {
        updateTimerDisplay();
        return;
    }

    try {
        const data = JSON.parse(saved);

        if (
            !Number.isFinite(data.remainingTime) ||
            data.remainingTime < 0 ||
            typeof data.isFocusMode !== "boolean"
        ) {
            throw new Error("Invalid timer data");
        }

        isFocusMode = data.isFocusMode;
        timerDuration = isFocusMode ? 25 * 60 : 5 * 60;
        remainingTime = data.remainingTime;

        if (data.isRunning && Number.isFinite(data.endTime)) {
            remainingTime = Math.max(
                0,
                Math.ceil((data.endTime - Date.now()) / 1000)
            );
        }

        updateTimerDisplay();

        if (data.isRunning && remainingTime > 0) {
            startCountdown();
        } else if (remainingTime === 0) {
            timerMode.textContent = "انتهى الوقت!";
        }

    } catch (error) {
        console.error("Timer loading error:", error);
        remainingTime = timerDuration;
        updateTimerDisplay();
    }
}

loadTimerState();

// ==================================
// 4. Daily Schedule
// ==================================

const dailyTasks = document.querySelectorAll(".daily-task");
const scheduleProgress = document.getElementById("scheduleProgress");
const statTasks = document.getElementById("statTasks");

function updateSchedule() {
  const completedTasks =
    document.querySelectorAll(".daily-task:checked").length;

  scheduleProgress.textContent =
    `أنجزت ${completedTasks} من ${dailyTasks.length} مهام`;

  statTasks.textContent =
    `${completedTasks}/${dailyTasks.length}`;

  updateStatistics();
}

dailyTasks.forEach(task => {
  task.addEventListener("change", updateSchedule);
});


// ==================================
// 5. Statistics Dashboard
// ==================================

const statWater = document.getElementById("statWater");
const statHabits = document.getElementById("statHabits");

const statsProgressBar =
  document.getElementById("statsProgressBar");

const statsProgressText =
  document.getElementById("statsProgressText");

function updateStatistics() {
  const currentWater =
    Number(document.getElementById("waterCount")?.textContent || 0);

  const completedHabits =
    document.querySelectorAll(".habit:checked").length;

  const completedTasks =
    document.querySelectorAll(".daily-task:checked").length;

  const totalTasks = dailyTasks.length;

  statWater.textContent = currentWater;

  statHabits.textContent =
    `${completedHabits}/${habits.length}`;

  statTasks.textContent =
    `${completedTasks}/${totalTasks}`;

  const percentage = totalTasks > 0
    ? Math.round((completedTasks / totalTasks) * 100)
    : 0;

  statsProgressBar.style.width = percentage + "%";
  statsProgressText.textContent = percentage + "%";
}


// Update statistics when water or habits change
document.getElementById("addWater")?.addEventListener(
  "click", updateStatistics
);

document.getElementById("removeWater")?.addEventListener(
  "click", updateStatistics
);

habits.forEach(habit => {
  habit.addEventListener("change", updateStatistics);
});

updateStatistics();
updateSchedule();




// ==========================================
// 6. Automatic Saving with localStorage
// ==========================================

// Create a separate storage record for each day
const currentDate = new Date();

const todayKey = [
  currentDate.getFullYear(),
  String(currentDate.getMonth() + 1).padStart(2, "0"),
  String(currentDate.getDate()).padStart(2, "0")
].join("-");

const storageKey = "healthyLife_" + todayKey;
const themeKey = "healthyLife_theme";

// Save all daily data
function saveDailyData() {
  const dailyData = {
    water: water,

    habits: Array.from(habits).map(habit => habit.checked),

    tasks: Array.from(dailyTasks).map(task => task.checked),

    mood: document.querySelector(".mood-btn.selected")?.dataset.mood || null
  };

  try {
    localStorage.setItem(storageKey, JSON.stringify(dailyData));
  } catch (error) {
    console.error("Could not save daily data:", error);
  }
}


// Load saved daily data
function loadDailyData() {
  try {
    const savedData = localStorage.getItem(storageKey);

    if (!savedData) return;

    const data = JSON.parse(savedData);

    // Restore water counter
    if (Number.isFinite(data.water) && data.water >= 0) {
      water = data.water;
      waterCount.textContent = water;
    }

    // Restore healthy habits
    if (Array.isArray(data.habits)) {
      habits.forEach((habit, index) => {
        habit.checked = data.habits[index] === true;
      });
    }

    // Restore daily schedule
    if (Array.isArray(data.tasks)) {
      dailyTasks.forEach((task, index) => {
        task.checked = data.tasks[index] === true;
      });
    }

    // Restore mood
    if (data.mood && moodMessages[data.mood]) {
      moodButtons.forEach(button => {
        const selected = button.dataset.mood === data.mood;

        button.classList.toggle("selected", selected);
      });

      moodMessage.textContent = moodMessages[data.mood];
      statMood.textContent = data.mood;
    }

  } catch (error) {
    console.error("Could not load daily data:", error);
  }
}


// Save whenever water changes
document.getElementById("addWater")?.addEventListener(
  "click", saveDailyData
);

document.getElementById("removeWater")?.addEventListener(
  "click", saveDailyData
);


// Save whenever a habit changes
habits.forEach(habit => {
  habit.addEventListener("change", saveDailyData);
});


// Save whenever a daily task changes
dailyTasks.forEach(task => {
  task.addEventListener("change", saveDailyData);
});


// Save whenever mood changes
moodButtons.forEach(button => {
  button.addEventListener("click", saveDailyData);
});


// ==========================================
// 7. Save Dark Mode Preference
// ==========================================

function saveTheme() {
  try {
    const isDark = document.body.classList.contains("dark-mode");

    localStorage.setItem(themeKey, isDark ? "dark" : "light");
  } catch (error) {
    console.error("Could not save theme:", error);
  }
}


// Load saved theme
function loadTheme() {
  try {
    const savedTheme = localStorage.getItem(themeKey);

    if (savedTheme === "dark") {
      document.body.classList.add("dark-mode");
      darkModeButton.textContent = "الوضع النهاري";
    } else {
      document.body.classList.remove("dark-mode");
      darkModeButton.textContent = "الوضع الليلي";
    }
  } catch (error) {
    console.error("Could not load theme:", error);
  }
}


// Save theme when button is clicked
darkModeButton?.addEventListener("click", saveTheme);


// ==========================================
// 8. Restore Everything on Page Load
// ==========================================

loadDailyData();
loadTheme();

// Refresh counters and statistics
updateHabits();
updateSchedule();
updateStatistics();
