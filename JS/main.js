document.addEventListener('DOMContentLoaded', () => {
    const recipeListContainer = document.getElementById('featured-recipe-list');
    
    // Function to fetch recipes from the server API
    async function fetchRecipes() {
        // ... (API fetching code remains the same)
        try {
            const response = await fetch('/api/recipes');
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const recipes = await response.json();
            displayRecipes(recipes);

        } catch (error) {
            console.error('Could not fetch recipes:', error);
            recipeListContainer.innerHTML = '<p class="error-message">Failed to load recipes. Please try again later.</p>';
        }
    }

    // Function to display recipes using the new card structure
    function displayRecipes(recipes) {
        recipeListContainer.innerHTML = ''; 
        const recipesToShow = recipes.slice(0, 3); // Showing first 3 for 'featured'

        if (recipesToShow.length === 0) {
            recipeListContainer.innerHTML = '<p>No recipes available yet.</p>';
            return;
        }

        recipesToShow.forEach(recipe => {
            // ⭐ CORE CHANGE: Construct the image path dynamically
            const imagePath = `./images/${recipe.imageName}`;

            const cardHTML = `
                <a href="recipe.html?id=${recipe.id}" class="recipe-card">
                    <img src="${imagePath}" alt="${recipe.title}">
                    <div class="card-content">
                        <h3>${recipe.title}</h3>
                        <p>Prep Time: **${recipe.prepTime || 'N/A'}**</p>
                    </div>
                </a>
            `;
            recipeListContainer.insertAdjacentHTML('beforeend', cardHTML);
        });
    }

    fetchRecipes();
});