const recipes = {
  jollof: {
    name: "Jollof rice",
    intro: "A flexible one-pot tomato rice. Adjust the heat to suit your table.",
    ingredients: [
      [2, "cup", "long-grain rice, rinsed"],
      [1, "can (400 g)", "chopped tomatoes"],
      [1, "medium", "red bell pepper"],
      [1, "medium", "onion, chopped"],
      [2, "tablespoon", "tomato paste"],
      [2, "cup", "stock or water"],
      [2, "tablespoon", "oil"],
      [1, "teaspoon", "curry powder"],
      [1, "teaspoon", "salt, or to taste"]
    ],
    steps: [
      "Blend the tomatoes and bell pepper until smooth.",
      "Warm the oil in a pot. Soften the onion, then stir in tomato paste and cook for a minute.",
      "Add the blended tomato mixture and curry powder. Simmer until thickened and fragrant.",
      "Stir in the rice, stock and salt. Cover and cook on low heat until the rice is tender, checking and stirring occasionally.",
      "Rest the rice for five minutes, fluff gently and serve."
    ]
  },
  waakye: {
    name: "Waakye",
    intro: "A simple home-style rice and beans base; add your favorite sides when serving.",
    ingredients: [
      [1, "cup", "black-eyed peas, soaked"],
      [2, "cup", "long-grain rice, rinsed"],
      [1, "piece", "dried sorghum leaf (optional, for color)"],
      [4, "cup", "water, plus more as needed"],
      [1, "teaspoon", "salt"]
    ],
    steps: [
      "Drain the soaked beans and put them in a pot with the water and sorghum leaf.",
      "Simmer until the beans are nearly tender.",
      "Add the rice and salt. Add water if needed so the rice can cook without drying out.",
      "Cover and cook gently until both the beans and rice are tender. Serve with stew, shito or salad."
    ]
  },
  "banku-tilapia": {
    name: "Banku with tilapia",
    intro: "This approachable version pairs grilled fish with a quick cornmeal banku-style dough.",
    ingredients: [
      [2, "cup", "fine corn dough or cornmeal"],
      [1, "cup", "cassava dough or cassava flour"],
      [3, "cup", "water"],
      [2, "medium", "whole tilapia, cleaned"],
      [1, "tablespoon", "oil"],
      [1, "teaspoon", "salt"]
    ],
    steps: [
      "Season the fish with salt and a little oil. Grill, turning once, until cooked through.",
      "Whisk the corn and cassava dough with water in a heavy pot until smooth.",
      "Cook over medium-low heat, stirring firmly, until thick and stretchy. Add a splash of water if it becomes too stiff.",
      "Shape the banku and serve with the grilled tilapia and pepper sauce."
    ]
  },
  fufu: {
    name: "Fufu with light soup",
    intro: "A home-cooking guide to a comforting soup and fufu meal.",
    ingredients: [
      [2, "medium", "ripe plantain, peeled"],
      [2, "cup", "cassava chunks, peeled"],
      [4, "medium", "tomato"],
      [1, "medium", "onion"],
      [1, "piece", "fresh ginger (about 2 cm)"],
      [4, "cup", "stock or water"],
      [4, "pieces", "chicken, optional"]
    ],
    steps: [
      "Boil the plantain and cassava until very tender. Pound together or mash until smooth and stretchy.",
      "Simmer the tomatoes, onion, ginger and stock with chicken if using, until tender.",
      "Blend or mash the vegetables into the soup. Return to the pot and simmer until the flavors come together.",
      "Serve the soup hot with portions of fufu."
    ]
  },
  kenkey: {
    name: "Kenkey",
    intro: "Kenkey takes time to ferment; this summary describes the traditional process.",
    ingredients: [
      [4, "cup", "fermented corn dough"],
      [1, "cup", "water"],
      [1, "teaspoon", "salt"],
      [4, "pieces", "corn husk or food-safe leaf"]
    ],
    steps: [
      "Divide the fermented dough. Cook one portion with water, stirring until it thickens into a firm porridge.",
      "Mix the cooked portion back into the uncooked dough and season lightly with salt.",
      "Wrap portions securely in prepared husks or leaves.",
      "Steam or boil the wrapped portions until firm and cooked through. Serve with fish and pepper."
    ]
  },
  "red-red": {
    name: "Red red",
    intro: "A hearty bean stew served with sweet fried plantain.",
    ingredients: [
      [2, "cup", "black-eyed peas, cooked"],
      [1, "medium", "onion, chopped"],
      [2, "medium", "tomato, chopped"],
      [2, "tablespoon", "red palm oil"],
      [1, "teaspoon", "ground pepper"],
      [2, "medium", "ripe plantains"],
      [1, "teaspoon", "salt, or to taste"]
    ],
    steps: [
      "Warm the palm oil in a pot and soften the onion.",
      "Add tomatoes, pepper and salt; cook until the tomatoes soften into a sauce.",
      "Stir in the cooked beans and simmer until thick and hot.",
      "Slice and fry the plantains until golden. Serve alongside the beans."
    ]
  },
  kelewele: {
    name: "Kelewele",
    intro: "Spiced ripe plantain makes a quick snack or side dish.",
    ingredients: [
      [2, "large", "ripe plantain"],
      [1, "teaspoon", "grated fresh ginger"],
      [0.5, "teaspoon", "ground pepper"],
      [0.5, "teaspoon", "salt"],
      [2, "tablespoon", "oil, for pan-frying"]
    ],
    steps: [
      "Peel the plantains and cut them into bite-sized cubes.",
      "Toss with ginger, pepper and salt. Rest for ten minutes.",
      "Heat the oil in a pan and fry the pieces in batches until browned and tender.",
      "Drain briefly and serve warm."
    ]
  }
};

const STORAGE_KEY = "taste-of-ghana-servings";
const recipeSelect = document.querySelector("#recipe-select");
const servingsInput = document.querySelector("#servings");
const recipeTitle = document.querySelector("#recipe-title");
const recipeIntro = document.querySelector("#recipe-intro");
const ingredientsList = document.querySelector("#ingredients-list");
const stepsList = document.querySelector("#steps-list");
const pluralIngredients = {
  "red bell pepper": "red bell peppers",
  "onion, chopped": "onions, chopped",
  "tomato": "tomatoes",
  "tomato, chopped": "tomatoes, chopped",
  "ripe plantain": "ripe plantains",
  "ripe plantain, peeled": "ripe plantains, peeled",
  "dried sorghum leaf (optional, for color)": "dried sorghum leaves (optional, for color)",
  "corn husk or food-safe leaf": "corn husks or food-safe leaves",
  "salt, or to taste": "salt, or to taste"
};

function formatAmount(amount) {
  return Number.isInteger(amount) ? String(amount) : String(Number(amount.toFixed(2)));
}

function formatUnit(unit, amount) {
  const singular = { cups: "cup", tablespoons: "tablespoon", teaspoons: "teaspoon", pieces: "piece" }[unit] ?? unit;
  if (singular === "medium" || singular === "large") {
    return singular;
  }
  if (amount === 1) {
    return singular;
  }
  return singular === "can (400 g)" ? "cans (400 g)" : `${singular}s`;
}

function formatIngredient(amount, unit, ingredient) {
  const quantity = (amount * Number(servingsInput.value)) / 4;
  const item = quantity === 1 ? ingredient : pluralIngredients[ingredient] ?? ingredient;
  return `${formatAmount(quantity)} ${formatUnit(unit, quantity)} ${item}`;
}

function renderRecipe(recipeKey) {
  const selectedRecipe = Object.hasOwn(recipes, recipeKey) ? recipeKey : "jollof";
  const recipe = recipes[selectedRecipe];
  recipeTitle.textContent = recipe.name;
  recipeIntro.textContent = recipe.intro;
  ingredientsList.innerHTML = recipe.ingredients
    .map(([amount, unit, ingredient]) => `<li>${formatIngredient(amount, unit, ingredient)}</li>`)
    .join("");
  stepsList.innerHTML = recipe.steps.map((step) => `<li>${step}</li>`).join("");
  recipeSelect.value = selectedRecipe;
  const url = new URL(window.location.href);
  url.searchParams.set("dish", recipeSelect.value);
  window.history.replaceState({}, "", url);
}

const savedServings = Number(localStorage.getItem(STORAGE_KEY));
if (Number.isInteger(savedServings) && savedServings >= 1 && savedServings <= 12) {
  servingsInput.value = String(savedServings);
}

const requestedDish = new URLSearchParams(window.location.search).get("dish");
renderRecipe(requestedDish);

recipeSelect.addEventListener("change", () => renderRecipe(recipeSelect.value));
servingsInput.addEventListener("input", () => {
  const servings = Number(servingsInput.value);
  if (Number.isInteger(servings) && servings >= 1 && servings <= 12) {
    localStorage.setItem(STORAGE_KEY, String(servings));
    renderRecipe(recipeSelect.value);
  }
});

document.querySelector("#print-recipe").addEventListener("click", () => {
  window.print();
});
