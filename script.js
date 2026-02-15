const grid = document.getElementById("filmsGrid");
const searchInput = document.getElementById("searchInput");

// Mostrar todas las películas al cargar la página
document.addEventListener("DOMContentLoaded", () => {
  displayFilms(films);
});

// Función para mostrar películas
function displayFilms(filmsArray) {
  grid.innerHTML = ""; // Limpiar grid

  filmsArray.forEach(film => {
    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
      <h3>${film.name}</h3>
      <p><strong>Año:</strong> ${film.year}</p>
      <p><strong>Género:</strong> ${film.style}</p>
      <p><strong>Director:</strong> ${film.director}</p>
      <p><strong>Actores:</strong> ${film.actors.join(", ")}</p>
      <p><strong>Oscars:</strong> ${film.oscars}</p>
    `;

    grid.appendChild(card);
  });
}

// Función de búsqueda
function searchFilms() {
  const text = searchInput.value.toLowerCase();

  if (text === "") {
    displayFilms(films);
    return;
  }

  const filtered = films.filter(film => {
    return Object.values(film).some(value => {
      if (Array.isArray(value)) {
        return value.join(" ").toLowerCase().includes(text);
      }
      return value.toString().toLowerCase().includes(text);
    });
  });

  displayFilms(filtered);
}
