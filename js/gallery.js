let selectedCategory = localStorage.getItem("selectedCategory") || "birthday";

let categoryTitle = document.getElementById("categoryTitle");
let templateGrid = document.getElementById("templateGrid");

let categoryNames = {
  birthday: "Birthday",
  sale: "Sale Poster",
  education: "Education",
  motivation: "Motivation",
  wedding: "Wedding",
  business: "Business",
  restaurant: "Restaurant",
  instagram: "Instagram Post",
  youtube: "YouTube Thumbnail",
  certificate: "Certificate",
  resume: "Resume",
  invitation: "Invitation",
  travel: "Travel Poster",
  fitness: "Fitness Poster",
  foodmenu: "Food Menu",
  fashion: "Fashion Poster",
  event: "Event Poster",
  quote: "Quote Poster",
  realestate: "Real Estate Poster",
  portfolio: "Portfolio Cover"
};

categoryTitle.innerText = (categoryNames[selectedCategory] || selectedCategory) + " Templates";

let templates = {
  birthday: [
    "./birthday images/image1.jpg",
    "./birthday images/image10.avif",
    "./birthday images/image7.jpg",
    "./birthday images/image15.avif",
    "./birthday images/image2.avif",
    "./birthday images/image9.avif",
    "./birthday images/image4.avif",
    "./birthday images/image13.webp",
    "./birthday images/image5.avif",
    "./birthday images/image14.png",
    "./birthday images/image3.avif",
    "./birthday images/image6.avif",
    "./birthday images/image8.avif",
    "./birthday images/image12.avif",
    "./birthday images/image11.avif",
  ],

  sale: [
    "./sales posture images/image1.avif",
    "./sales posture images/image7.webp",
    "./sales posture images/image4.jpg",
    "./sales posture images/image8.avif",
    "./sales posture images/image2.webp",
    "./sales posture images/image5.webp",
    "./sales posture images/image3.avif",
    "./sales posture images/image6.webp",
  ],

  education: [
    "./education images/image14.jpg",
    "./education images/image10.avif",
    "./education images/image2.avif",
    "./education images/image7.jpg",
    "./education images/image13.avif",
    "./education images/image8.avif",
    "./education images/image12.jpg",
    "./education images/imqge4.avif",
    "./education images/image6.avif",
    "./education images/image14.jpg",
    "./education images/image3.avif",
    "./education images/image5.avif",
    "./education images/image9.avif",
    "./education images/image11.avif",
  ],

  motivation: [
    "./motivation images/image1.webp",
    "./motivation images/image3.jpg",
    "./motivation images/image9.avif",
    "./motivation images/image14.avif",
    "./motivation images/image2.webp",
    "./motivation images/image22.png",
    "./motivation images/image5.webp",
    "./motivation images/image18.png",
    "./motivation images/image6.avif",
    "./motivation images/image17.jpg",
    "./motivation images/image7.webp",
    "./motivation images/image4.jpg",
    "./motivation images/image8.avif",
    "./motivation images/image12.avif",
    "./motivation images/image10.webp",
    "./motivation images/image11.avif",
    "./motivation images/image15.jpg",
    "./motivation images/image20.webp",
    "./motivation images/image28.jpg",

    "./motivation images/image17.jpg",
    "./motivation images/image13.jpg",
    "./motivation images/image21.webp",
    "./motivation images/image28.jpg",
    "./motivation images/image19.webp",
    "./motivation images/image16.webp",
    "./motivation images/image27.png",
    "./motivation images/image23.png",
    "./motivation images/image25.png",
    "./motivation images/image24.png",
    "./motivation images/image26.png",

  ],

  wedding: [
    "./wedding images/image1.jpg",
    "./wedding images/image10.avif",
    "./wedding images/image15.webp",
    "./wedding images/image5.avif",
    "./wedding images/image9.avif",
    "./wedding images/image3.avif",
    "./wedding images/image16.jpg",
    "./wedding images/image2.avif",
    "./wedding images/image12.webp",
    "./wedding images/image4.avif",
    "./wedding images/image8.avif",
    "./wedding images/image6.jpg",
    "./wedding images/image11.jpg",
    "./wedding images/image7.avif",
    "./wedding images/image13.jpg",
    "./wedding images/image14.jpg",
    "./wedding images/image17.webp",
    "./wedding images/image18.webp",
  ],

  business: [
    "./bussiness images/image1.webp",
    "./bussiness images/image3.webp",
    "./bussiness images/image7.avif",
    "./bussiness images/image12.png",
    "./bussiness images/image9.webp",
    "./bussiness images/image2.jpg",
    "./bussiness images/image11.png",
    "./bussiness images/image5.avif",
    "./bussiness images/image4.avif",
    "./bussiness images/image6.webp",
    "./bussiness images/image8.avif",
    "./bussiness images/image10.png",
  ],

  restaurant: [
    "./restaurant images/image1.webp",
    "./restaurant images/image11.jpg",
    "./restaurant images/image7.jpg",
    "./restaurant images/image8.jpg",
    "./restaurant images/image2.webp",
    "./restaurant images/image9.webp",
    "./restaurant images/image4.webp",
    "./restaurant images/image10.png",
    "./restaurant images/image12.webp",
    "./restaurant images/image3.webp",
    "./restaurant images/image6.webp",
    "./restaurant images/image7.jpg",
  ],

  instagram: [
    "./instagram post images/image1.webp",
    "./instagram post images/image10.jpg",
    "./instagram post images/image7.webp",
    "./instagram post images/image3.jpg",
    "./instagram post images/image9.webp",
    "./instagram post images/image8.webp",
    "./instagram post images/image10.jpg",
    "./instagram post images/image5.png",
    "./instagram post images/image2.webp",
    "./instagram post images/image4.png",
  ],

  youtube: [
    "./youtube images/image1.webp",
    "./youtube images/image19.webp",
    "./youtube images/image5.webp",
    "./youtube images/image12.jpg",
    "./youtube images/image3.avif",
    "./youtube images/image13.avif",
    "./youtube images/image17.jpg",
    "./youtube images/image3.avif",
    "./youtube images/image16.jpg",
    "./youtube images/image10.jpg",
    "./youtube images/image8.webp",
    "./youtube images/image4.webp",
    "./youtube images/image7.webp",
    "./youtube images/image11.jpg",
    "./youtube images/image2.webp",
    "./youtube images/image14.webp",
    "./youtube images/image6.avif",
    "./youtube images/image9.jpg",
    "./youtube images/image15.webp",
    "./youtube images/image18.webp",

  ],

  certificate: [
    "./certificate images/image1.webp",
    "./certificate images/image7.jpg",
    "./certificate images/image12.webp",
    "./certificate images/image21.jpg",
    "./certificate images/image6.webp",
    "./certificate images/image25.png",
    "./certificate images/image4.png",
    "./certificate images/image18.jpg",
    "./certificate images/image3.jpg",
    "./certificate images/image23.png",
    "./certificate images/image2.jpg",
    "./certificate images/image9.jpg",
    "./certificate images/image7.jpg",
    "./certificate images/image3.jpg",
    "./certificate images/image8.jpg",
    "./certificate images/image14.avif",
    "./certificate images/image10.jpg",
    "./certificate images/image5.jpg",
    "./certificate images/image15.jpg",
    "./certificate images/image11.jpg",
    "./certificate images/image16.jpg",
    "./certificate images/image19.jpg",
    "./certificate images/image21.jpg",
    "./certificate images/image24.webp",
    "./certificate images/image20.jpg",

  ],

  resume: [
    "./resume images/image1.jpg",
    "./resume images/image18.jpg",
    "./resume images/image5.webp",
    "./resume images/image10.webp",
    "./resume images/image3.avif",
    "./resume images/image12.jpg",
    "./resume images/image17.webp",
    "./resume images/image3.avif",
    "./resume images/image2.jpg",
    "./resume images/image7.avif",
    "./resume images/image11.webp",
    "./resume images/image14.webp",
    "./resume images/image16.webp",
    "./resume images/image4.avif",
    "./resume images/image8.jpg",
    "./resume images/image15.avif",
    "./resume images/image6.jpg",
    "./resume images/image9.jpg",

  ],

  invitation: [
    "./invitation images/image1.webp",
    "./invitation images/image21.webp",
    "./invitation images/image10.webp",
    "./invitation images/image2.webp",
    "./invitation images/image14.webp",
    "./invitation images/image19.avif",
    "./invitation images/image3.webp",
    "./invitation images/image20.webp",
    "./invitation images/image4.webp",
    "./invitation images/image5.webp",
    "./invitation images/image17.webp",
    "./invitation images/image13.jpg",
    "./invitation images/image6.webp",
    "./invitation images/image9.webp",
    "./invitation images/image22.webp",
    "./invitation images/image7.webp",
    "./invitation images/image16.avif",
    "./invitation images/image11.webp",
    "./invitation images/image9.webp",
    "./invitation images/image15.webp",
    "./invitation images/image12.jpg",
    "./invitation images/image8.webp",
    "./invitation images/image18.jpg",
    "./invitation images/image22.webp",
    "./invitation images/image24.jpg",
    "./invitation images/image23.jpg",



  ],

  travel: [
    "./travel posture/image1.webp",
    "./travel posture/image11.jpg",
    "./travel posture/image9.jpg",
    "./travel posture/image17.avif",
    "./travel posture/image10.avif",
    "./travel posture/image5.avif",
    "./travel posture/image12.webp",
    "./travel posture/image2.webp",
    "./travel posture/image14.webp",
    "./travel posture/image4.jpg",
    "./travel posture/image7.avif",
    "./travel posture/image13.webp",
    "./travel posture/image15.avif",
    "./travel posture/image3.jpg",
    "./travel posture/image8.jpg",
    "./travel posture/image6.avif",
  ],

  fitness: [
    "./fitness images/image1.jpg",
    "./fitness images/image9.webp",
    "./fitness images/image5.jpg",
    "./fitness images/image2.webp",
    "./fitness images/image8.webp",
    "./fitness images/image3.webp",
    "./fitness images/image6.avif",
    "./fitness images/image4.webp",
    "./fitness images/image7.avif",
  ],

  foodmenu: [
    "./foodmenu images/image1.webp",
    "./foodmenu images/image17.webp",
    "./foodmenu images/image5.png",
    "./foodmenu images/image15.jpg",
    "./foodmenu images/image10.avif",
    "./foodmenu images/image3.webp",
    "./foodmenu images/image2.jpg",
    "./foodmenu images/image7.webp",
    "./foodmenu images/image13.png",
    "./foodmenu images/image8.avif",
    "./foodmenu images/image12.webp",
    "./foodmenu images/image4.webp",
    "./foodmenu images/image9.avif",
    "./foodmenu images/image14.jpg",
    "./foodmenu images/image6.webp",

  ],

  fashion: [
    "./fashion images/image1.webp",
    "./fashion images/image10.webp",
    "./fashion images/image20.jpg",
    "./fashion images/image4.webp",
    "./fashion images/image9.avif",
    "./fashion images/image13.webp",
    "./fashion images/image18.webp",
    "./fashion images/image2.webp",
    "./fashion images/image8.webp",
    "./fashion images/image6.avif",
    "./fashion images/image17.jpg",
    "./fashion images/image5.avif",
    "./fashion images/image11.jpg",
    "./fashion images/image8.webp",
    "./fashion images/image3.avif",
    "./fashion images/image7.webp",
    "./fashion images/image12.webp",
    "./fashion images/image14.webp",
    "./fashion images/image17.jpg",
    "./fashion images/image15.webp",
    "./fashion images/image19.jpg",
  ],

  event: [
    "./event posture images/image1.webp",
    "./event posture images/image20.webp",
    "./event posture images/image10.jpg",
    "./event posture images/image28.webp",
    "./event posture images/image19.webp",
    "./event posture images/image2.webp",
    "./event posture images/image14.avif",
    "./event posture images/immage21.webp",
    "./event posture images/image3.jpg",
    "./event posture images/image17.webp",
    "./event posture images/image4.webp",
    "./event posture images/image25.avif",
    "./event posture images/image15.webp",
    "./event posture images/image24.avif",
    "./event posture images/image9.jpg",
    "./event posture images/image18.webp",
    "./event posture images/image26.jpg",
    "./event posture images/image6.webp",
    "./event posture images/image11.webp",
    "./event posture images/image5.webp",
    "./event posture images/image22.webp",
    "./event posture images/image12.jpg",
    "./event posture images/image27.webp",
    "./event posture images/image16.webp",
    "./event posture images/image7.webp",
    "./event posture images/image13.webp",
    "./event posture images/image8.jpg",
    "./event posture images/image23.webp",

  ],

  quote: [
    "./quote images/image17.webp",
    "./quote images/image1.avif",
    "./quote images/image24.avif",
    "./quote images/image20.webp",
    "./quote images/image16.jpg",
    "./quote images/image10.webp",
    "./quote images/image7.webp",
    "./quote images/image18.png",
    "./quote images/image22.jpg",
    "./quote images/image2.jpg",
    "./quote images/image9.webp",
    "./quote images/image12.jpg",
    "./quote images/image19.webp",
    "./quote images/image3.avif",
    "./quote images/image16.jpg",
    "./quote images/image6.webp",
    "./quote images/image13.webp",
    "./quote images/image4.jpg",
    "./quote images/image21.webp",
    "./quote images/image5.webp",
    "./quote images/image15.webp",
    "./quote images/image8.jpg",
    "./quote images/image14.webp",

  ],

  realestate: [
    "./real state images/image1.webp",
    "./real state images/image11.avif",
    "./real state images/image18.webp",
    "./real state images/image13.avif",
    "./real state images/image2.jpg",
    "./real state images/image20.webp",
    "./real state images/image5.webp",
    "./real state images/image9.webp",
    "./real state images/image15.avif",
    "./real state images/image3.jpg",
    "./real state images/image19.webp",
    "./real state images/image8.jpg",
    "./real state images/image14.webp",
    "./real state images/image6.jpg",
    "./real state images/image12.webp",
    "./real state images/image4.webp",
    "./real state images/image17.jpg",
    "./real state images/image10.webp",
    "./real state images/image16.jpg",
    "./real state images/image9.webp",
    "./real state images/image7.jpg",
  ],

  portfolio: [
    "./portfolio images/image11.jpg",
    "./portfolio images/image1.avif",
    "./portfolio images/image8.avif",
    "./portfolio images/image21.png",
    "./portfolio images/image7.jpg",
    "./portfolio images/image23.avif",
    "./portfolio images/image12.jpg",
    "./portfolio images/image2.avif",
    "./portfolio images/image15.jpg",
    "./portfolio images/image19.jpg",
    "./portfolio images/image22.webp",
    "./portfolio images/image3.avif",
    "./portfolio images/image24.webp",
    "./portfolio images/image10.avif",
    "./portfolio images/image16.webp",
    "./portfolio images/image4.jpg",
    "./portfolio images/image11.jpg",
    "./portfolio images/image20.jpg",
    "./portfolio images/image17.jpg",
    "./portfolio images/image9.jpg",
    "./portfolio images/image18.avif",
    "./portfolio images/image6.jpg",
    "./portfolio images/image14.jpg",
  ]
};

let selectedTemplates = templates[selectedCategory] || templates.birthday;

templateGrid.innerHTML = "";

for (let i = 0; i < selectedTemplates.length; i++) {
  templateGrid.innerHTML += `
    <div class="template-card-img" style="animation-delay: ${i * 0.12}s">
      
      <div class="template-badge">Design ${i + 1}</div>

      <div class="template-preview">
        <img src="${selectedTemplates[i]}" alt="template image">
        <div class="template-overlay">
          <h3>${categoryNames[selectedCategory] || "Template"}</h3>
          <p>Click below to customize this design</p>
        </div>
      </div>

      <div class="template-info">
        <div>
          <h3>${categoryNames[selectedCategory] || "Template"}</h3>
          <p>Premium editable design</p>
        </div>

        <button onclick="selectTemplate('${selectedTemplates[i]}')">
          Use This Design
        </button>
      </div>

    </div>
  `;
}

function selectTemplate(imagePath) {
  localStorage.setItem("selectedTemplateImage", imagePath);
  window.location.href = "editor.html";
}

function goBack() {
  window.location.href = "dashboard.html";
}