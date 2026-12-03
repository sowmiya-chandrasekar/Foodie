const foods = [
  { name: "Classic Veg Pizza", category: "Pizza", price: 249, description: "Loaded with fresh vegetables and cheese.", image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=700&q=80" },
  { name: "Cheese Burger", category: "Meals", price: 179, description: "A juicy burger with cheese and crisp lettuce.", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=700&q=80" },
  { name: "South Indian Meals", category: "Meals", price: 149, description: "A comforting traditional lunch platter.", image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=700&q=80" },
  { name: "Margherita Pizza", category: "Pizza", price: 219, description: "Classic tomato, mozzarella and basil.", image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=700&q=80" },
  { name: "Fresh Orange Juice", category: "Drinks", price: 89, description: "Freshly squeezed and full of goodness.", image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&w=700&q=80" },
  { name: "Chocolate Milkshake", category: "Drinks", price: 129, description: "A creamy chocolate treat for your day.", image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=700&q=80" }
];

let cartCount = 0;
const foodGrid = document.getElementById("foodGrid");
const cartCountElement = document.getElementById("cartCount");
const toast = document.getElementById("toast");

function displayFoods(category = "All") {
  const filteredFoods = category === "All" ? foods : foods.filter(food => food.category === category);
  foodGrid.innerHTML = filteredFoods.map(food => `
    <article class="food-card">
      <img src="${food.image}" alt="${food.name}" onerror="this.src='https://placehold.co/700x450?text=Foodie'">
      <div class="food-info">
        <h3>${food.name}</h3>
        <p>${food.description}</p>
        <div class="food-bottom">
          <span class="price">₹${food.price}</span>
          <button class="add-button" data-name="${food.name}">Add to cart +</button>
        </div>
      </div>
    </article>
  `).join("");
}

foodGrid.addEventListener("click", event => {
  const button = event.target.closest(".add-button");
  if (!button) return;
  cartCount++;
  cartCountElement.textContent = cartCount;
  toast.textContent = `${button.dataset.name} added to cart!`;
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 1800);
});

document.querySelectorAll(".filter").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelector(".filter.active").classList.remove("active");
    button.classList.add("active");
    displayFoods(button.dataset.category);
  });
});

document.getElementById("cartButton").addEventListener("click", () => {
  toast.textContent = `You have ${cartCount} item(s) in your cart.`;
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 1800);
});

displayFoods();
