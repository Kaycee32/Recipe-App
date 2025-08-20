const searchBtn = document.getElementById("searchBtn");
const searchInput = document.getElementById("searchInput");
const resultsDiv = document.getElementById("results");
const mealDetailsDiv = document.getElementById("mealDetails");

// Search meals
searchBtn.addEventListener("click", async () => {
  const query = searchInput.value.trim();
  if (!query) return;

  try {
    const response = await fetch(
      `https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`
    );
    const data = await response.json();
    displayMeals(data.meals);
  } catch (error) {
    console.error("Error fetching meals:", error);
  }
});

// Display meals
function displayMeals(meals) {
  resultsDiv.innerHTML = "";
  mealDetailsDiv.innerHTML = "";

  if (!meals) {
    resultsDiv.innerHTML = "<p>No meals found. Try another search.</p>";
    return;
  }

  meals.forEach((meal) => {
    const mealDiv = document.createElement("div");
    mealDiv.classList.add("meal");
    mealDiv.innerHTML = `
      <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
      <h3>${meal.strMeal}</h3>
      <p>${meal.strCategory} - ${meal.strArea}</p>
    `;
    mealDiv.addEventListener("click", () => showMealDetails(meal));
    resultsDiv.appendChild(mealDiv);
  });
}

// Show detailed meal information
function showMealDetails(meal) {
  mealDetailsDiv.innerHTML = `
    <h2>${meal.strMeal}</h2>
    <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
    <p><strong>Category:</strong> ${meal.strCategory}</p>
    <p><strong>Area:</strong> ${meal.strArea}</p>
    <h3>Instructions</h3>
    <p>${meal.strInstructions}</p>
    <h3>Ingredients</h3>
    <ul>
      ${getIngredients(meal)
        .map((ing) => `<li>${ing}</li>`)
        .join("")}
    </ul>
  `;
}

// Extract ingredients & measurements
function getIngredients(meal) {
  let ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const ingredient = meal[`strIngredient${i}`];
    const measure = meal[`strMeasure${i}`];
    if (ingredient && ingredient.trim() !== "") {
      ingredients.push(`${ingredient} - ${measure}`);
    }
  }
  return ingredients;
}

// show modals
// function displayMeals(meals) {
//   const mealContainer = document.getElementById("meal-container");
//   mealContainer.innerHTML = "";

//   meals.forEach((meal) => {
//     const mealCard = document.createElement("div");
//     mealCard.classList.add("meal-card");
//     mealCard.innerHTML = `
//       <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
//       <h3>${meal.strMeal}</h3>
//     `;
//     mealCard.addEventListener("click", () => showMealDetails(meal));
//     mealContainer.appendChild(mealCard);
//   });
// }

// function showMealDetails(meal) {
//   const modal = document.getElementById("meal-modal");
//   const modalBody = document.getElementById("modal-body");

//   // Build ingredients list
//   let ingredients = "";
//   for (let i = 1; i <= 20; i++) {
//     const ing = meal[`strIngredient${i}`];
//     const measure = meal[`strMeasure${i}`];
//     if (ing) ingredients += `<li>${ing} - ${measure}</li>`;
//   }

//   modalBody.innerHTML = `
//     <h2>${meal.strMeal}</h2>
//     <img src="${meal.strMealThumb}" style="width:100%; border-radius:10px;">
//     <p><strong>Category:</strong> ${meal.strCategory}</p>
//     <p><strong>Area:</strong> ${meal.strArea}</p>
//     <h3>Ingredients</h3>
//     <ul>${ingredients}</ul>
//     <h3>Instructions</h3>
//     <p>${meal.strInstructions}</p>
//   `;

//   modal.style.display = "flex";

//   document.querySelector(".close-btn").onclick = () => {
//     modal.style.display = "none";
//   };
//   modal.onclick = (e) => {
//     if (e.target.id === "meal-modal") modal.style.display = "none";
//   };
// }
