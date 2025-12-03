document.addEventListener('DOMContentLoaded', () => {
    const recipeContentDiv = document.getElementById('recipe-content');
    const urlParams = new URLSearchParams(window.location.search);
    const recipeId = urlParams.get('id'); 

    if (!recipeId) {
        recipeContentDiv.innerHTML = '<p class="error-message">Recipe ID not found in URL.</p>';
        return;
    }
    
    // ⭐ NEW HELPER FUNCTION TO GENERATE STARS
    function generateStarHTML(rating) {
        if (!rating || rating < 1 || rating > 5) {
            return '<span class="rating-text-muted">No rating yet</span>';
        }
        
        let stars = '';
        const fullStarIcon = '<i class="fas fa-star filled"></i>';
        const emptyStarIcon = '<i class="far fa-star empty"></i>'; // Note: uses 'far' (regular) for empty star

        // Generate filled stars up to the rating number
        for (let i = 1; i <= 5; i++) {
            if (i <= rating) {
                stars += fullStarIcon;
            } else {
                stars += emptyStarIcon;
            }
        }

        return `<div class="recipe-rating-display">${stars}</div>`;
    }

    async function fetchRecipe(id) {
        // ... (API fetching code remains the same)
        try {
            const response = await fetch('/api/recipes');
            const allRecipes = await response.json();
            
            const recipe = allRecipes.find(r => r.id == id); 

            if (recipe) {
                displayRecipeDetail(recipe);
            } else {
                recipeContentDiv.innerHTML = `<p class="error-message">Recipe with ID ${id} not found.</p>`;
            }

        } catch (error) {
            console.error('Could not fetch recipe:', error);
            recipeContentDiv.innerHTML = '<p class="error-message">Failed to load recipe details.</p>';
        }
    }

    function displayRecipeDetail(recipe) {
        document.getElementById('recipe-title-tag').textContent = `${recipe.title} - FlavorFinder`;
        
        const ingredientsHTML = recipe.ingredients.map(ing => `<li>${ing}</li>`).join('');
        const stepsHTML = recipe.steps.map(step => `<li>${step}</li>`).join('');
        
        // ⭐ CALL THE NEW STAR FUNCTION HERE
        const ratingStarsHTML = generateStarHTML(recipe.rating);
        
        const imagePath = `./images/${recipe.imageName}`; 

        const detailHTML = `
            <div class="detail-header">
                <h1>${recipe.title}</h1>
                <p>${recipe.description || 'A delightful dish for any occasion.'}</p>
                
                <div class="rating-summary">
                    ${ratingStarsHTML}
                    <span class="rating-value">(${recipe.rating || 'N/A'} out of 5)</span>
                </div>
            </div>

            <img src="${imagePath}" alt="${recipe.title}" class="recipe-image">

            <div class="metadata-bar">
                <div class="metadata-item">
                    <i class="fas fa-clock"></i> 
                    <span>Prep Time: **${recipe.prepTime || 'N/A'}**</span>
                </div>
                <div class="metadata-item">
                    <i class="fas fa-utensils"></i> 
                    <span>Servings: **${recipe.servings || '4'}**</span>
                </div>
            </div>

            <div class="recipe-sections">
                <section class="ingredients-list">
                    <h2>Ingredients</h2>
                    <ul>
                        ${ingredientsHTML}
                    </ul>
                </section>

                <section class="instructions">
                    <h2>Instructions</h2>
                    <ol>
                        ${stepsHTML}
                    </ol>
                </section>
            </div>
        `;

        recipeContentDiv.innerHTML = detailHTML;
    }

    fetchRecipe(recipeId);
});