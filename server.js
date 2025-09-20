const express = require('express');
const cors = require('cors');
const path = require('path');
const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// Serve static files from the root directory
app.use(express.static(path.join(__dirname)));

// In-memory storage for demo
let mealPlans = [];
let trackedFoods = [];
let recipes = [
  {
    name: 'Avocado Toast',
    img: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=400&q=80',
    steps: [
      'Toast whole grain bread.',
      'Mash ripe avocado with a pinch of salt.',
      'Spread avocado on toast.',
      'Top with tomato slices and seeds.'
    ]
  },
  {
    name: 'Quinoa Veggie Bowl',
    img: 'https://images.unsplash.com/photo-1519864600265-abb23847ef2c?auto=format&fit=crop&w=400&q=80',
    steps: [
      'Cook quinoa as per instructions.',
      'Roast assorted veggies (broccoli, carrots, peppers).',
      'Mix veggies and quinoa, drizzle with olive oil.'
    ]
  },
  {
    name: 'Berry Yogurt Parfait',
    img: 'https://images.unsplash.com/photo-1464306076886-debca5e8a6b0?auto=format&fit=crop&w=400&q=80',
    steps: [
      'Layer Greek yogurt, berries, and granola in a glass.',
      'Repeat layers and top with honey.'
    ]
  },
  {
    name: 'Grilled Chicken Salad',
    img: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=400&q=80',
    steps: [
      'Grill chicken breast and slice.',
      'Toss with mixed greens, cherry tomatoes, and cucumbers.',
      'Add a light vinaigrette.'
    ]
  }
];

// Get all recipes
app.get('/api/recipes', (req, res) => {
  res.json(recipes);
});

// Save meal plan
app.post('/api/mealplan', (req, res) => {
  mealPlans.push(req.body);
  res.json({ success: true });
});

// Get all meal plans
app.get('/api/mealplan', (req, res) => {
  res.json(mealPlans);
});

// Save tracked food
app.post('/api/tracker', (req, res) => {
  trackedFoods.push(req.body);
  res.json({ success: true });
});

// Get all tracked foods
app.get('/api/tracker', (req, res) => {
  res.json(trackedFoods);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
