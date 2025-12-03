const input = document.getElementById("search");
const list = document.getElementById("recipe-list");

function loadRecipes(query = "") {
    fetch(`/api/recipes?search=${query}`)
        .then(res => res.json())
        .then(data => {
            list.innerHTML = "";
            data.forEach(r => {
                list.innerHTML += `
                    <div class="recipe-card">
                        <h3>${r.title}</h3>
                        <p>${r.description}</p>
                        <a href="recipe.html?id=${r.id}">View Recipe</a>
                    </div>
                `;
            });
        });
}

input.addEventListener("input", e => {
    loadRecipes(e.target.value);
});

loadRecipes();
