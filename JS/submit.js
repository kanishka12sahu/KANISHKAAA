document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('submit-review-form');
    const recipeSelect = document.getElementById('recipe-select');
    const ratingBox = document.getElementById('rating-box');
    const ratingText = document.getElementById('rating-text');
    const statusMessage = document.getElementById('status-message');

    // --- 1. Load Recipes into Dropdown ---
    async function populateRecipeSelect() {
        try {
            const response = await fetch('/api/recipes');
            const recipes = await response.json();

            // Clear loading option
            recipeSelect.innerHTML = '<option value="" disabled selected>--- Select a Recipe ---</option>';

            if (recipes && recipes.length > 0) {
                recipes.forEach(recipe => {
                    const option = document.createElement('option');
                    // Store the unique ID in the value
                    option.value = recipe.id; 
                    option.textContent = recipe.title;
                    recipeSelect.appendChild(option);
                });
            } else {
                recipeSelect.innerHTML = '<option value="" disabled selected>No recipes available</option>';
            }
        } catch (error) {
            console.error('Error fetching recipes for dropdown:', error);
            recipeSelect.innerHTML = '<option value="" disabled selected>Error loading recipes</option>';
        }
    }

    // --- 2. Rating Box UX ---
    if (ratingBox) {
        ratingBox.addEventListener('change', () => {
            const selectedRating = form.elements['rating'].value;
            ratingText.textContent = selectedRating 
                ? `You selected ${selectedRating} out of 5 stars.`
                : 'Required.';
        });
    }

    // --- 3. Form Submission Logic ---
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        statusMessage.textContent = 'Submitting review...';
        statusMessage.style.color = '#e67e22'; // Primary color for loading

        const formData = new FormData(form);
        
        // Construct the review object
        const reviewData = {
            recipeId: formData.get('recipeId'),
            rating: parseInt(formData.get('rating')), // Ensure rating is an integer
            comment: formData.get('comment') || null, // Optional comment
            timestamp: Date.now()
        };

        // Minimal Client-side Validation
        if (!reviewData.recipeId || !reviewData.rating) {
            statusMessage.textContent = 'Please select a recipe and a star rating.';
            statusMessage.style.color = 'red';
            return;
        }

        // POST Data to Server (Assumes a new /api/reviews endpoint exists)
        try {
            const response = await fetch('/api/reviews', { // <-- UPDATE YOUR SERVER.JS TO HANDLE THIS ENDPOINT!
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(reviewData),
            });

            if (response.status === 201 || response.ok) { // 201 Created or 200 OK
                statusMessage.textContent = '🎉 Review successfully posted! Thank you.';
                statusMessage.style.color = 'green';
                form.reset(); // Clear the form
                ratingText.textContent = 'Required.'; // Reset rating text
            } else {
                const errorData = await response.json();
                statusMessage.textContent = `❌ Submission Failed: ${errorData.error || response.statusText}`;
                statusMessage.style.color = 'red';
            }

        } catch (error) {
            console.error('Network error during review submission:', error);
            statusMessage.textContent = '⚠️ Network error occurred. Please try again.';
            statusMessage.style.color = 'red';
        }
    });

    // Start by loading the recipes
    populateRecipeSelect();
});