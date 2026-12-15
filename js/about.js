// Show or hide workshop information

let button = document.getElementById("learnBtn");
let text = document.getElementById("moreText");

button.addEventListener("click", function() {

    text.classList.toggle("hidden");

    if (text.classList.contains("hidden")) {

        button.textContent = "Do I need sewing experience? +";
        button.setAttribute("aria-expanded", "false");

    } else {

        button.textContent = "Do I need sewing experience? −";
        button.setAttribute("aria-expanded", "true");

    }

});