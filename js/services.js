// Choose Your Repair
const repairButtons = document.querySelectorAll(".repair-card button");

// Repair tutorial information
const tutorials = [
    {
        title: "Patch a Hole",
        time: "Time: 20 mins",
        materials: "Materials: Needle, thread, fabric patch and scissors.",
        steps: [
            "Cut a fabric patch slightly larger than the hole.",
            "Place the patch over the hole and hold it in position.",
            "Stitch around the edges of the patch.",
            "Tie a knot and trim the extra thread."
        ],
        images: [
            "../assets/patch1.png",
            "../assets/patch2.png",
            "../assets/patch3.png",
            "../assets/patch4.png"
        ]
    },

    {
        title: "Sew on a Button",
        time: "Time: 10 mins",
        materials: "Materials: Needle, thread, button and scissors.",
        steps: [
            "Thread the needle and tie a knot.",
            "Place the button in the correct position.",
            "Sew through the button holes several times.",
            "Tie a knot and cut the extra thread."
        ],
        images: [
            "../assets/button1.png",
            "../assets/button2.png",
            "../assets/button3.png",
            "../assets/button4.png"
        ]
    },

    {
        title: "Fix a Torn Seam",
        time: "Time: 15 mins",
        materials: "Materials: Needle, matching thread and scissors.",
        steps: [
            "Turn the garment inside out.",
            "Align the edges of the torn seam.",
            "Sew along the original seam line.",
            "Tie a knot and trim the extra thread."
        ],
        images: [
            "../assets/seam1.png",
            "../assets/seam2.png",
            "../assets/seam3.png",
            "../assets/seam4.png"
        ]
    }
];

// Select tutorial information
const tutorialTitle = document.querySelector("#tutorial-title");
const tutorialTime = document.querySelector("#tutorial-time");
const tutorialMaterials = document.querySelector("#tutorial-materials");

// Select step descriptions and images
const stepTexts = document.querySelectorAll(".step p");
const stepImages = document.querySelectorAll(".step img");

// Add click event to each repair button
repairButtons.forEach(function(button, index) {

    button.addEventListener("click", function() {

        // Update tutorial information
        tutorialTitle.textContent = tutorials[index].title;
        tutorialTime.textContent = tutorials[index].time;
        tutorialMaterials.textContent = tutorials[index].materials;

        // Update step descriptions
        stepTexts.forEach(function(text, i) {
            text.textContent = tutorials[index].steps[i];
        });

        // Update step images
        stepImages.forEach(function(image, i) {
            image.src = tutorials[index].images[i];
            image.alt = tutorials[index].steps[i];
        });

        // Scroll to the tutorial section
        document.querySelector("#tutorial").scrollIntoView();

    });

});

// Before and After images
const comparisons = [
    {
        before: "../assets/before1.png",
        after: "../assets/after1.png"
    },
    {
        before: "../assets/before2.png",
        after: "../assets/after2.png"
    },
    {
        before: "../assets/before3.png",
        after: "../assets/after3.png"
    }
];

// Select buttons and images
const comparisonButtons = document.querySelectorAll(".comparison-buttons button");
const beforeImage = document.querySelector("#before-img");
const afterImage = document.querySelector("#after-img");

// Start with the first comparison
let currentComparison = 0;

// Update comparison images
function showComparison() {
    beforeImage.src = comparisons[currentComparison].before;
    afterImage.src = comparisons[currentComparison].after;
}

// Change images when clicking a button
comparisonButtons.forEach(function(button, index) {

    button.addEventListener("click", function() {
        currentComparison = index;
        showComparison();
    });

});

// Automatically change images every 4 seconds
setInterval(function() {

    currentComparison++;

    if (currentComparison >= comparisons.length) {
        currentComparison = 0;
    }

    showComparison();

}, 3000);