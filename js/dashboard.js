function openCategory(categoryName) {
  localStorage.setItem("selectedCategory", categoryName);
  window.location.href = "gallery.html";
}

function openSaved() {
  window.location.href = "saved.html";
}

function logout() {
  localStorage.removeItem("currentUser");
  localStorage.removeItem("isGuest");
  window.location.href = "index.html";
}
let categorySearch = document.getElementById("categorySearch");

function searchCategory() {
  let searchValue = categorySearch.value.toLowerCase();
  let cards = document.querySelectorAll(".category-card");

  for (let i = 0; i < cards.length; i++) {
    let cardText = cards[i].innerText.toLowerCase();

    if (cardText.includes(searchValue)) {
      cards[i].style.display = "flex";
    } else {
      cards[i].style.display = "none";
    }
  }
}

if (categorySearch) {
  categorySearch.addEventListener("input", searchCategory);
}
function openCategory(category) {
  localStorage.setItem("selectedCategory", category);
  window.location.href = "gallery.html";
}

function goSaved() {
  window.location.href = "saved.html";
}

function logout() {
  localStorage.removeItem("currentUser");
  localStorage.removeItem("isGuest");
  window.location.href = "index.html";
}