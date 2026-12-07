const dishes = [
  {
    id: "jollof",
    name: "Jollof rice",
    category: "mains",
    image: "images/food/jollof.jpg",
    description: "A one-pot rice dish simmered in a rich tomato, pepper and spice base.",
    region: "Enjoyed across Ghana",
    recipe: "jollof"
  },
  {
    id: "waakye",
    name: "Waakye",
    category: "breakfast",
    image: "images/food/waakye.jpg",
    description: "Rice and beans cooked together and served with an assortment of toppings.",
    region: "Northern roots; loved nationwide",
    recipe: "waakye"
  },
  {
    id: "banku-tilapia",
    name: "Banku with tilapia",
    category: "mains",
    image: "images/food/banku-tilapia.jpg",
    description: "Fermented corn-and-cassava dough served with grilled fish and pepper.",
    region: "Coastal Ghana",
    recipe: "banku-tilapia"
  },
  {
    id: "fufu",
    name: "Fufu with light soup",
    category: "mains",
    image: "images/food/fufu-light-soup.jpg",
    description: "Pounded cassava and plantain served with a bright, gently spiced soup.",
    region: "Ashanti and forest regions",
    recipe: "fufu"
  },
  {
    id: "kenkey",
    name: "Kenkey",
    category: "street-food",
    image: "images/food/kenkey.jpg",
    description: "Fermented maize dough wrapped and cooked, commonly paired with fish and pepper.",
    region: "Coastal Ghana",
    recipe: "kenkey"
  },
  {
    id: "red-red",
    name: "Red red",
    category: "mains",
    image: "images/food/red-red.jpg",
    description: "Black-eyed peas in a palm-oil stew, usually served with ripe fried plantain.",
    region: "Popular across southern Ghana",
    recipe: "red-red"
  },
  {
    id: "kelewele",
    name: "Kelewele",
    category: "snacks",
    image: "images/food/kelewele.jpg",
    description: "Ripe plantain seasoned with ginger, pepper and spices, then fried.",
    region: "A favorite street snack nationwide",
    recipe: "kelewele"
  }
];

const gallery = document.querySelector("#dish-gallery");
const filterButtons = document.querySelectorAll("[data-filter]");
const searchInput = document.querySelector("#dish-search");
const savedCount = document.querySelector("#saved-count");
const FAVORITES_KEY = "taste-of-ghana-favorites";
const favorites = new Set((localStorage.getItem(FAVORITES_KEY) ?? "").split(",").filter(Boolean));
let activeFilter = "all";

function createDishCard(dish) {
  const isFavorite = favorites.has(dish.id);
  return `
    <article class="dish-card">
      <img src="${dish.image}" alt="${dish.name}" width="960" height="640" loading="lazy">
      <div class="dish-card-copy">
        <div class="dish-card-heading">
          <h2>${dish.name}</h2>
          <button class="favorite-button${isFavorite ? " is-favorite" : ""}" type="button" data-favorite="${dish.id}" aria-pressed="${isFavorite}" aria-label="${isFavorite ? "Remove" : "Save"} ${dish.name} ${isFavorite ? "from" : "to"} saved dishes" title="${isFavorite ? "Remove from" : "Add to"} saved dishes">${isFavorite ? "♥" : "♡"}</button>
        </div>
        <p>${dish.description}</p>
        <p class="dish-meta">${dish.region}</p>
        <a class="recipe-link" href="recipes.html?dish=${dish.recipe}">See recipe <span aria-hidden="true">&rarr;</span></a>
      </div>
    </article>`;
}

function displayDishes() {
  const query = searchInput.value.trim().toLowerCase();
  const matchingDishes = dishes.filter((dish) => {
    const matchesFilter = activeFilter === "all"
      || (activeFilter === "favorites" ? favorites.has(dish.id) : dish.category === activeFilter);
    const searchableText = `${dish.name} ${dish.description} ${dish.region}`.toLowerCase();
    return matchesFilter && searchableText.includes(query);
  });

  gallery.innerHTML = matchingDishes.length
    ? matchingDishes.map(createDishCard).join("")
    : `<p class="empty-state">No dishes found. Try another search or category.</p>`;
  savedCount.textContent = String(favorites.size);
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    filterButtons.forEach((item) => item.setAttribute("aria-pressed", String(item === button)));
    displayDishes();
  });
});

searchInput.addEventListener("input", displayDishes);

gallery.addEventListener("click", (event) => {
  if (!(event.target instanceof Element)) {
    return;
  }

  const favoriteButton = event.target.closest("[data-favorite]");
  if (!favoriteButton) {
    return;
  }

  const dishId = favoriteButton.dataset.favorite;
  if (favorites.has(dishId)) {
    favorites.delete(dishId);
  } else {
    favorites.add(dishId);
  }
  localStorage.setItem(FAVORITES_KEY, Array.from(favorites).join(","));
  displayDishes();
});

displayDishes();
