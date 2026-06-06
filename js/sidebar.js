window.addEventListener("DOMContentLoaded", function () {
  createSidebarAccordion();
});

function createSidebarAccordion() {
  let sidebar = document.querySelector(".editor-sidebar");

  if (!sidebar) {
    return;
  }

  let heading = sidebar.querySelector("h2");
  let oldPanels = Array.from(sidebar.querySelectorAll(".accordion-panel"));
  let sections = [];

  if (oldPanels.length > 0) {
    for (let i = 0; i < oldPanels.length; i++) {
      let panelChildren = Array.from(oldPanels[i].children);

      let hasRealTools = panelChildren.some(function (child) {
        return (
          child.tagName === "LABEL" ||
          child.tagName === "INPUT" ||
          child.tagName === "TEXTAREA" ||
          child.tagName === "SELECT" ||
          child.classList.contains("tool-row") ||
          child.classList.contains("quick-preset-buttons") ||
          child.classList.contains("tool-search")
        );
      });

      if (hasRealTools) {
        sections.push(panelChildren);
      }
    }
  }
  if (sections.length === 0) {
    let children = Array.from(sidebar.children);
    let currentSection = [];

    for (let i = 0; i < children.length; i++) {
      let child = children[i];

      if (child.tagName === "H2") {
        continue;
      }

      if (child.classList.contains("accordion-btn") || child.classList.contains("accordion-panel")) {
        continue;
      }

      if (child.tagName === "HR") {
        if (currentSection.length > 0) {
          sections.push(currentSection);
          currentSection = [];
        }
      } else {
        currentSection.push(child);
      }
    }

    if (currentSection.length > 0) {
      sections.push(currentSection);
    }
  }

  let sectionNames = [
    "✍️ Text Tools",
    "🖼️ Extra Image",
    "🎨 Image Effects",
    "🔤 Advanced Text",
    "🧊 Text Box Design",
    "📐 Canvas & Size",
    "🔷 Shapes",
    "😀 Stickers",
    "📝 Extra Text",
    "🔒 Watermark & Lock",
    "⚡ Pro Tools",
    "💎 Final Pro Tools",
    "🌟 Wow Tools",
    "🧲 Layer Controls",
    "🎛️ Quick Filters",
    "🖼️ Frame Presets",
    "🏷️ Badge & Footer",
    "💼 Business Info",
    "🎀 Ribbon Tools",
    "📢 Marketing Tools",
    "🎬 Animation Effects",
    "📦 Layout Design",
    "🧠 Smart Event Tools",
    "🎯 Creative Tools",
    "✨ Advanced Design",
    "🌈 Unique Effects",
    "🛍️ Product Poster",
    "💾 Save & Export"
  ];

  sidebar.innerHTML = "";

  if (heading) {
    sidebar.appendChild(heading);
  }

  for (let i = 0; i < sections.length; i++) {
    let button = document.createElement("button");
    button.type = "button";
    button.className = "accordion-btn";

    button.innerHTML = `
      <span>${sectionNames[i] || "🛠️ Extra Tools"}</span>
      <b>+</b>
    `;

    let panel = document.createElement("div");
    panel.className = "accordion-panel";

    for (let j = 0; j < sections[i].length; j++) {
      panel.appendChild(sections[i][j]);
    }

    button.addEventListener("click", function () {
      let isOpen = panel.classList.contains("active");

      let allButtons = sidebar.querySelectorAll(".accordion-btn");
      let allPanels = sidebar.querySelectorAll(".accordion-panel");

      allButtons.forEach(function (btn) {
        btn.classList.remove("active");

        let icon = btn.querySelector("b");
        if (icon) {
          icon.innerText = "+";
        }
      });

      allPanels.forEach(function (pnl) {
        pnl.classList.remove("active");
      });

      if (!isOpen) {
        button.classList.add("active");
        panel.classList.add("active");

        let icon = button.querySelector("b");
        if (icon) {
          icon.innerText = "-";
        }
      }
    });

    sidebar.appendChild(button);
    sidebar.appendChild(panel);
  }

  let firstButton = sidebar.querySelector(".accordion-btn");
  let firstPanel = sidebar.querySelector(".accordion-panel");

  if (firstButton && firstPanel) {
    firstButton.classList.add("active");
    firstPanel.classList.add("active");

    let icon = firstButton.querySelector("b");
    if (icon) {
      icon.innerText = "-";
    }
  }
}