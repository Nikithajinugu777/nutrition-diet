// Navigation logic
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('.main-section');
function showSection(sectionId) {
    sections.forEach(sec => {
        sec.style.display = (sec.id === sectionId) ? 'block' : 'none';
    });
}
navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        navLinks.forEach(l => l.classList.remove('active'));
        this.classList.add('active');
        const sectionId = this.getAttribute('data-section');
        showSection(sectionId);
    });
});
// Show home by default
showSection('home');

// Smart Eating Tips
const tips = [
    "Drink plenty of water throughout the day.",
    "Fill half your plate with vegetables.",
    "Choose whole grains over refined grains.",
    "Limit added sugars and processed foods.",
    "Eat slowly and mindfully.",
    "Include lean proteins in your meals."
];
const tipsContainer = document.querySelector('.tips-container');
function renderTips() {
    tipsContainer.innerHTML = '';
    tips.forEach(tip => {
        const card = document.createElement('div');
        card.className = 'tip-card';
        card.textContent = tip;
        tipsContainer.appendChild(card);
    });
}
renderTips();

document.getElementById('toggle-tips').addEventListener('click', () => {
    if (tipsContainer.style.display === 'none' || tipsContainer.style.display === '') {
        tipsContainer.style.display = 'flex';
    } else {
        tipsContainer.style.display = 'none';
    }
});

// Meal Planner (save to backend)
const mealForm = document.getElementById('meal-planner-form');
const mealResult = document.getElementById('meal-plan-result');
mealForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const breakfast = mealForm.breakfast.value;
    const lunch = mealForm.lunch.value;
    const dinner = mealForm.dinner.value;
    const plan = { breakfast, lunch, dinner, date: new Date().toISOString() };
    fetch('http://localhost:3000/api/mealplan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(plan)
    }).then(() => {
        mealResult.textContent = `Today's Plan: Breakfast - ${breakfast}, Lunch - ${lunch}, Dinner - ${dinner} (Saved!)`;
    }).catch(() => {
        mealResult.textContent = `Today's Plan: Breakfast - ${breakfast}, Lunch - ${lunch}, Dinner - ${dinner} (Save failed)`;
    });
});

// Nutrition Tracker (save to backend)
const calorieData = {
    'Oatmeal': 150,
    'Greek Yogurt': 100,
    'Fruit Salad': 120,
    'Eggs & Toast': 200,
    'Grilled Chicken Salad': 350,
    'Veggie Wrap': 250,
    'Quinoa Bowl': 300,
    'Lentil Soup': 180,
    'Baked Salmon': 400,
    'Stir-fried Tofu': 220,
    'Chicken & Veggies': 350,
    'Veggie Pasta': 320,
    'Apple': 80,
    'Banana': 90,
    'Almonds': 160,
    'Carrots': 40,
    'Broccoli': 50
};
const trackerForm = document.getElementById('tracker-form');
const foodInput = document.getElementById('food-input');
const foodList = document.getElementById('food-list');
const calorieTotal = document.getElementById('calorie-total');
let totalCalories = 0;
let foodEntries = [];
trackerForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const food = foodInput.value.trim();
    if (!food) return;
    const calories = calorieData[food] || Math.floor(Math.random() * 200) + 50; // mock
    totalCalories += calories;
    foodEntries.push({ food, calories });
    renderFoodList();
    foodInput.value = '';
    // Save to backend
    fetch('http://localhost:3000/api/tracker', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ food, calories, date: new Date().toISOString() })
    });
});
function renderFoodList() {
    foodList.innerHTML = '';
    totalCalories = 0;
    foodEntries.forEach((entry, idx) => {
        totalCalories += entry.calories;
        const li = document.createElement('li');
        li.innerHTML = `${entry.food} <span>${entry.calories} kcal</span> <button class="remove-food" title="Remove">&times;</button>`;
        li.querySelector('.remove-food').onclick = function() {
            foodEntries.splice(idx, 1);
            renderFoodList();
        };
        foodList.appendChild(li);
    });
    calorieTotal.textContent = `Total Calories: ${totalCalories}`;
}

// Recipes (load from backend)
const recipes = [
    {
        name: 'Avocado Toast',
        img: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=400&q=80',
        steps: [
            'Toast whole grain bread.',
            'Mash ripe avocado with a pinch of salt.',
            'Spread avocado on toast.',
            'Top with tomato slices and seeds.'
        ],
        ingredients: ['2 slices whole grain bread', '1 ripe avocado', '1 tomato', 'Pinch of salt', 'Seeds (optional)']
    },
    {
        name: 'Quinoa Veggie Bowl',
        img: 'https://images.unsplash.com/photo-1519864600265-abb23847ef2c?auto=format&fit=crop&w=400&q=80',
        steps: [
            'Cook quinoa as per instructions.',
            'Roast assorted veggies (broccoli, carrots, peppers).',
            'Mix veggies and quinoa, drizzle with olive oil.'
        ],
        ingredients: ['1 cup quinoa', '2 cups assorted veggies', '1 tbsp olive oil', 'Salt & pepper']
    },
    {
        name: 'Berry Yogurt Parfait',
        img: 'https://images.unsplash.com/photo-1464306076886-debca5e8a6b0?auto=format&fit=crop&w=400&q=80',
        steps: [
            'Layer Greek yogurt, berries, and granola in a glass.',
            'Repeat layers and top with honey.'
        ],
        ingredients: ['1 cup Greek yogurt', '1/2 cup mixed berries', '1/4 cup granola', '1 tbsp honey']
    },
    {
        name: 'Grilled Chicken Salad',
        img: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=400&q=80',
        steps: [
            'Grill chicken breast and slice.',
            'Toss with mixed greens, cherry tomatoes, and cucumbers.',
            'Add a light vinaigrette.'
        ],
        ingredients: ['1 chicken breast', '2 cups mixed greens', '1/2 cup cherry tomatoes', '1/2 cup cucumber', 'Vinaigrette']
    }
];
const recipesContainer = document.querySelector('.recipes-container');
function renderRecipes() {
    recipesContainer.innerHTML = '';
    recipes.forEach((recipe, idx) => {
        const card = document.createElement('div');
        card.className = 'recipe-card flip-card';
        card.innerHTML = `
            <div class="flip-card-inner">
                <div class="flip-card-front">
                    <img src="${recipe.img}" alt="${recipe.name}">
                    <h3>${recipe.name}</h3>
                    <ul>${recipe.steps.map(step => `<li>${step}</li>`).join('')}</ul>
                    <div class="flip-hint">Click to see ingredients</div>
                </div>
                <div class="flip-card-back">
                    <h3>Ingredients</h3>
                    <ul>${recipe.ingredients.map(ing => `<li>${ing}</li>`).join('')}</ul>
                    <div class="flip-hint">Click to see steps</div>
                </div>
            </div>
        `;
        card.onclick = function() {
            card.classList.toggle('flipped');
        };
        recipesContainer.appendChild(card);
    });
}
renderRecipes();

// Daily Reminder Popup
function showReminder() {
    const popup = document.getElementById('reminder-popup');
    const message = document.getElementById('reminder-message');
    message.textContent = 'Have you had water today? Stay hydrated!';
    popup.style.display = 'block';
}
document.getElementById('close-popup').addEventListener('click', () => {
    document.getElementById('reminder-popup').style.display = 'none';
});
// Show reminder after 5 seconds
setTimeout(showReminder, 5000);

// Personalized Greeting
function setGreeting() {
    const greetingEl = document.getElementById('greeting');
    const hour = new Date().getHours();
    let greeting = 'Welcome!';
    if (hour < 12) greeting = 'Good morning! Ready for a healthy breakfast?';
    else if (hour < 18) greeting = 'Good afternoon! Keep up the smart eating!';
    else greeting = 'Good evening! Hope you had a nutritious day!';
    greetingEl.textContent = greeting;
}
setGreeting();

// Water Intake Tracker with Glasses, Progress Bar, and Confetti
const waterGlassesEl = document.getElementById('water-glasses');
const waterCountEl = document.getElementById('water-count');
const waterProgressBar = document.getElementById('water-progress-bar');
const confettiEl = document.getElementById('confetti');
let waterCount = 0;
const WATER_GOAL = 8;
function renderWaterGlasses() {
    waterGlassesEl.innerHTML = '';
    for (let i = 0; i < WATER_GOAL; i++) {
        const glass = document.createElement('span');
        glass.className = 'water-glass' + (i < waterCount ? ' filled' : '');
        glass.title = `Glass ${i+1}`;
        glass.innerHTML = '<svg width="32" height="32" viewBox="0 0 32 32"><ellipse cx="16" cy="28" rx="10" ry="3" fill="#e0f7fa"/><rect x="6" y="4" width="20" height="24" rx="5" fill="#fff" stroke="#43e97b" stroke-width="2"/><rect x="8" y="6" width="16" height="18" rx="4" fill="#b2f7ef" opacity="0.7"/></svg>';
        glass.onclick = function() {
            if (i === waterCount && waterCount < WATER_GOAL) {
                waterCount++;
                updateWaterUI();
            }
        };
        waterGlassesEl.appendChild(glass);
    }
}
function updateWaterUI() {
    renderWaterGlasses();
    waterCountEl.textContent = `Glasses today: ${waterCount}`;
    waterProgressBar.style.width = (waterCount / WATER_GOAL * 100) + '%';
    if (waterCount === WATER_GOAL) {
        showConfetti();
    } else {
        confettiEl.style.display = 'none';
    }
}
document.getElementById('reset-water').onclick = function() {
    waterCount = 0;
    updateWaterUI();
};
function showConfetti() {
    confettiEl.style.display = 'block';
    confettiEl.innerHTML = '';
    for (let i = 0; i < 60; i++) {
        const dot = document.createElement('div');
        dot.className = 'confetti-dot';
        dot.style.left = Math.random() * 100 + '%';
        dot.style.background = `hsl(${Math.random()*360},90%,60%)`;
        dot.style.animationDelay = (Math.random()*0.5) + 's';
        confettiEl.appendChild(dot);
    }
    setTimeout(() => { confettiEl.style.display = 'none'; }, 2500);
}
updateWaterUI();

// BMI Calculator with Animation and Color
const bmiForm = document.getElementById('bmi-form');
bmiForm.onsubmit = function(e) {
    e.preventDefault();
    const height = parseFloat(document.getElementById('bmi-height').value) / 100;
    const weight = parseFloat(document.getElementById('bmi-weight').value);
    const resultEl = document.getElementById('bmi-result');
    if (height > 0 && weight > 0) {
        const bmi = weight / (height * height);
        let category = '', color = '';
        if (bmi < 18.5) { category = 'Underweight'; color = '#f9d423'; }
        else if (bmi < 25) { category = 'Normal weight'; color = '#43e97b'; }
        else if (bmi < 30) { category = 'Overweight'; color = '#ff9800'; }
        else { category = 'Obese'; color = '#e53935'; }
        resultEl.innerHTML = `<span class="bmi-anim" style="color:${color}">Your BMI: ${bmi.toFixed(1)} (${category})</span>`;
        resultEl.classList.remove('bmi-pop');
        void resultEl.offsetWidth; // trigger reflow
        resultEl.classList.add('bmi-pop');
    } else {
        resultEl.textContent = 'Please enter valid values.';
    }
};

// --- MOTIVATIONAL QUOTES ---
const motivationalQuotes = [
    "Every healthy choice is a victory!",
    "Small steps every day lead to big results.",
    "You are what you eat, so eat something sweet (and healthy)!",
    "Hydration is the key to energy!",
    "Strong body, strong mind.",
    "Eat smart, live strong!"
];
let quoteIdx = 0;
function showMotivation() {
    const el = document.getElementById('motivation');
    el.textContent = motivationalQuotes[quoteIdx];
    quoteIdx = (quoteIdx + 1) % motivationalQuotes.length;
}
showMotivation();
setInterval(showMotivation, 7000);

// --- TIP OF THE DAY ---
const allTips = [
    "Drink plenty of water throughout the day.",
    "Fill half your plate with vegetables.",
    "Choose whole grains over refined grains.",
    "Limit added sugars and processed foods.",
    "Eat slowly and mindfully.",
    "Include lean proteins in your meals.",
    "Plan your meals ahead for better nutrition.",
    "Snack on fruits and nuts instead of chips.",
    "Don't skip breakfast!",
    "Read nutrition labels to make informed choices."
];
function getTipOfDay() {
    const today = new Date().toISOString().slice(0,10);
    let tipIdx = localStorage.getItem('tipOfDayIdx');
    let tipDate = localStorage.getItem('tipOfDayDate');
    if (tipDate !== today || tipIdx === null) {
        tipIdx = Math.floor(Math.random() * allTips.length);
        localStorage.setItem('tipOfDayIdx', tipIdx);
        localStorage.setItem('tipOfDayDate', today);
    }
    return allTips[tipIdx];
}
function showTipOfDay() {
    document.getElementById('tip-of-day').textContent = getTipOfDay();
}
showTipOfDay();
document.getElementById('new-tip').onclick = function() {
    let idx;
    do {
        idx = Math.floor(Math.random() * allTips.length);
    } while (idx == localStorage.getItem('tipOfDayIdx'));
    localStorage.setItem('tipOfDayIdx', idx);
    localStorage.setItem('tipOfDayDate', new Date().toISOString().slice(0,10));
    showTipOfDay();
};

// --- DARK MODE TOGGLE ---
const darkToggle = document.getElementById('dark-toggle');
darkToggle.onclick = function() {
    document.body.classList.toggle('dark-mode');
    localStorage.setItem('darkMode', document.body.classList.contains('dark-mode'));
    darkToggle.textContent = document.body.classList.contains('dark-mode') ? '☀️' : '🌙';
};
if (localStorage.getItem('darkMode') === 'true') {
    document.body.classList.add('dark-mode');
    darkToggle.textContent = '☀️';
}

// --- STREAKS & ACHIEVEMENTS ---
function getToday() { return new Date().toISOString().slice(0,10); }
function getStreakData() {
    return JSON.parse(localStorage.getItem('streaks') || '{"water":[],"calories":[]}');
}
function saveStreakData(data) {
    localStorage.setItem('streaks', JSON.stringify(data));
}
function updateStreak(type, achieved) {
    const data = getStreakData();
    const today = getToday();
    if (achieved && !data[type].includes(today)) {
        data[type].push(today);
        saveStreakData(data);
    }
    renderStreaks();
}
function calcStreak(arr) {
    arr = arr.slice().sort();
    let streak = 0;
    let d = new Date();
    for (;;) {
        const ds = d.toISOString().slice(0,10);
        if (arr.includes(ds)) { streak++; d.setDate(d.getDate()-1); }
        else break;
    }
    return streak;
}
function renderStreaks() {
    const data = getStreakData();
    const waterStreak = calcStreak(data.water);
    const calStreak = calcStreak(data.calories);
    let badges = '';
    if (waterStreak >= 3) badges += '💧';
    if (calStreak >= 3) badges += '🥗';
    if (waterStreak >= 7 || calStreak >= 7) badges += '🏅';
    document.getElementById('streaks').innerHTML = `Streaks: <span title="Water">${waterStreak}💧</span> <span title="Calories">${calStreak}🥗</span> ${badges ? 'Badges: '+badges : ''}`;
}
renderStreaks();
// Call updateStreak('water', true) when water goal met, updateStreak('calories', true) when calorie goal met
// Water streak update is already handled in updateWaterUI
const origUpdateWaterUI = updateWaterUI;
updateWaterUI = function() {
    origUpdateWaterUI();
    if (waterCount === WATER_GOAL) updateStreak('water', true);
};
// Calories streak: if totalCalories <= 2000 (example goal)
function checkCalorieStreak() {
    if (totalCalories > 0 && totalCalories <= 2000) updateStreak('calories', true);
}
// Call after food list update
const origRenderFoodList = renderFoodList;
renderFoodList = function() {
    origRenderFoodList();
    checkCalorieStreak();
};

// --- NUTRITION CHART ---
function renderNutritionChart() {
    const chartEl = document.getElementById('nutrition-chart');
    if (!foodEntries.length) { chartEl.innerHTML = ''; return; }
    // Aggregate calories by food
    const foodMap = {};
    foodEntries.forEach(e => { foodMap[e.food] = (foodMap[e.food]||0) + e.calories; });
    const max = Math.max(...Object.values(foodMap));
    chartEl.innerHTML = '<h4>Calories by Food</h4>' +
        '<div class="bar-chart">' +
        Object.entries(foodMap).map(([food, cal]) =>
            `<div class="bar-row"><span class="bar-label">${food}</span><div class="bar-bg"><div class="bar" style="width:${(cal/max*100).toFixed(1)}%">${cal} kcal</div></div></div>`
        ).join('') + '</div>';
}
// Call after food list update
const origRenderFoodList2 = renderFoodList;
renderFoodList = function() {
    origRenderFoodList2();
    renderNutritionChart();
    checkCalorieStreak();
};
renderNutritionChart();