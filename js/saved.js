let savedGrid = document.getElementById("savedGrid");

let savedDesigns = JSON.parse(localStorage.getItem("savedDesigns")) || [];
let currentPreviewImage = "";

if (!savedGrid) {
  alert("savedGrid div not found in saved.html");
} else {
  if (savedDesigns.length === 0) {
    savedGrid.innerHTML = `
      <div class="empty-saved">
        <h2>No saved designs found.</h2>
        <p>Editor page par jao, design edit karo aur Save Design click karo.</p>
        <button onclick="goDashboard()">Go to Dashboard</button>
      </div>
    `;
  } else {
    savedGrid.innerHTML = "";

    for (let i = savedDesigns.length - 1; i >= 0; i--) {
      let design = savedDesigns[i];
      let designImage = design.finalImage || design.image || design.templateImage;

      savedGrid.innerHTML += `
        <div class="saved-card">
          <img src="${designImage}" alt="saved design">

          <div class="saved-card-content">
            <h3>${design.title || "Untitled Design"}</h3>
            <p>${design.description || ""}</p>
            <span>${design.date || ""}</span>

            <button onclick="openSavedPreview(${design.id})">Open / View</button>
            <button onclick="downloadSavedDesign(${design.id})">Download</button>
            <button class="delete-btn" onclick="deleteDesign(${design.id})">Delete</button>
          </div>
        </div>
      `;
    }
  }
}

function openSavedPreview(id) {
  let savedDesigns = JSON.parse(localStorage.getItem("savedDesigns")) || [];

  let selectedDesign = savedDesigns.find(function (design) {
    return design.id === id;
  });

  if (!selectedDesign) {
    alert("Design not found!");
    return;
  }

  let imageUrl = selectedDesign.finalImage || selectedDesign.image || selectedDesign.templateImage;

  currentPreviewImage = imageUrl;

  let modal = document.getElementById("designViewModal");
  let previewImage = document.getElementById("previewImage");
  let previewTitle = document.getElementById("previewTitle");

  if (modal && previewImage && previewTitle) {
    previewImage.src = imageUrl;
    previewTitle.innerText = selectedDesign.title || "Saved Design";
    modal.style.display = "flex";
  }
}

function closeSavedPreview() {
  let modal = document.getElementById("designViewModal");

  if (modal) {
    modal.style.display = "none";
  }
}

function downloadPreviewDesign() {
  if (!currentPreviewImage) {
    alert("No design selected!");
    return;
  }

  let link = document.createElement("a");
  link.href = currentPreviewImage;
  link.download = "designhub-design.png";
  link.click();
}

function deleteDesign(id) {
  let savedDesigns = JSON.parse(localStorage.getItem("savedDesigns")) || [];

  savedDesigns = savedDesigns.filter(function (design) {
    return design.id !== id;
  });

  localStorage.setItem("savedDesigns", JSON.stringify(savedDesigns));

  alert("Design deleted!");
  location.reload();
}

function downloadSavedDesign(id) {
  let savedDesigns = JSON.parse(localStorage.getItem("savedDesigns")) || [];

  let selectedDesign = savedDesigns.find(function (design) {
    return design.id === id;
  });

  if (!selectedDesign) {
    alert("Design not found!");
    return;
  }

  let imageUrl = selectedDesign.finalImage || selectedDesign.image || selectedDesign.templateImage;

  let link = document.createElement("a");
  link.href = imageUrl;
  link.download = "designhub-design.png";
  link.click();
}

function goDashboard() {
  window.location.href = "dashboard.html";
}