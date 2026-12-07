const weeklyDishes = [
  {
    name: "Jollof rice",
    image: "images/food/jollof.jpg",
    description: "Tomato-rich rice cooked with fragrant spices, often served with chicken and a crisp salad.",
    recipe: "jollof"
  },
  {
    name: "Waakye",
    image: "images/food/waakye.jpg",
    description: "Rice and beans cooked together, then enjoyed with sauces and favorite sides.",
    recipe: "waakye"
  },
  {
    name: "Kelewele",
    image: "images/food/kelewele.jpg",
    description: "Ripe plantain pieces seasoned with ginger and warm spices, then fried until golden.",
    recipe: "kelewele"
  }
];

const weekNumber = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 1)) / 604800000);
const dish = weeklyDishes[weekNumber % weeklyDishes.length];
const dishImage = document.querySelector("#weekly-dish-image");
const dishName = document.querySelector("#weekly-dish-name");
const dishDescription = document.querySelector("#weekly-dish-description");
const recipeLink = document.querySelector("#weekly-recipe-link");
const greeting = document.querySelector("#welcome-greeting");

if (dishImage && dishName && dishDescription && recipeLink) {
  dishImage.src = dish.image;
  dishImage.alt = dish.name;
  dishName.textContent = dish.name;
  dishDescription.textContent = dish.description;
  recipeLink.href = `recipes.html?dish=${dish.recipe}`;
}

if (greeting) {
  const hour = new Date().getHours();
  greeting.textContent = hour < 12 ? "Good morning, and welcome!" : hour < 18 ? "Good afternoon, and welcome!" : "Good evening, and welcome!";
}
