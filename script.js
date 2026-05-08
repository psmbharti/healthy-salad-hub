const salads = [
  {
    name: "Mediterranean Chickpea Salad",
    image:
      "https://images.pexels.com/photos/1437267/pexels-photo-1437267.jpeg",
    ingredients: [
      "chickpeas",
      "cucumber",
      "tomato",
      "red onion",
      "olive oil",
      "lemon",
      "feta (optional)"
    ],
    calories: 320,
    protein: "13g",
    tags: ["high fiber", "vegetarian", "meal prep"],
    steps:
      "Mix drained chickpeas with chopped veggies. Toss with olive oil, lemon juice, salt, pepper, and herbs."
  },
  {
    name: "Rainbow Veggie Quinoa Salad",
    image:
      "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg",
    ingredients: ["quinoa", "bell pepper", "carrot", "spinach", "olive oil"],
    calories: 290,
    protein: "11g",
    tags: ["gluten free", "high protein", "colorful"],
    steps:
      "Cook quinoa and let cool. Add finely chopped veggies, olive oil, lemon, and your favorite herbs."
  },
  {
    name: "Classic Caesar with Greek Yogurt",
    image:
      "https://images.pexels.com/photos/5938/salad-healthy-diet-spinach.jpg",
    ingredients: ["romaine", "greek yogurt", "parmesan", "croutons"],
    calories: 260,
    protein: "10g",
    tags: ["lighter dressing", "high calcium"],
    steps:
      "Whisk Greek yogurt, lemon, garlic, and parmesan. Toss with romaine and top with croutons."
  },
  {
    name: "Berry Walnut Spinach Salad",
    image:
      "https://images.pexels.com/photos/5938/salad-healthy-diet-spinach.jpg",
    ingredients: ["spinach", "strawberries", "blueberries", "walnuts"],
    calories: 240,
    protein: "6g",
    tags: ["antioxidant rich", "heart healthy"],
    steps:
      "Layer spinach, berries, and walnuts. Drizzle with balsamic vinaigrette."
  }
];

const saladContainer = document.getElementById("saladContainer");
const searchInput = document.getElementById("searchInput");

function renderSalads(list) {
  saladContainer.innerHTML = "";
  if (!list.length) {
    saladContainer.innerHTML = "<p>No salads found. Try another search.</p>";
    return;
  }

  list.forEach((salad) => {
    const card = document.createElement("article");
    card.className = "card";

    card.innerHTML = `
      <img src="${salad.image}" alt="${salad.name}" />
      <div class="card-body">
        <h2 class="card-title">${salad.name}</h2>
        <div class="badges">
          ${salad.tags.map((t) => `<span class="badge">${t}</span>`).join("")}
        </div>
        <p class="macros">
          ~${salad.calories} kcal • ${salad.protein} protein
        </p>
        <p><strong>Key ingredients:</strong> ${salad.ingredients.join(", ")}</p>
        <button class="view-btn">View steps</button>
      </div>
    `;

    card.querySelector(".view-btn").addEventListener("click", () => {
      alert(`${salad.name}\n\nSteps:\n${salad.steps}`);
    });

    saladContainer.appendChild(card);
  });
}

function handleSearch() {
  const q = searchInput.value.toLowerCase().trim();
  const filtered = salads.filter((s) => {
    const inName = s.name.toLowerCase().includes(q);
    const inIngredients = s.ingredients.some((ing) =>
      ing.toLowerCase().includes(q)
    );
    return inName || inIngredients;
  });
  renderSalads(filtered);
}

searchInput.addEventListener("input", handleSearch);

// initial render
renderSalads(salads);
