// Dark Mode
let themeBtn = document.getElementById("themeBtn");

if (themeBtn) {
    themeBtn.addEventListener("click", function () {
        document.body.classList.toggle("dark-mode");

        if (document.body.classList.contains("dark-mode")) {
            themeBtn.innerText = "Light Mode";
        } else {
            themeBtn.innerText = "Dark Mode";
        }
    });
}


// Project Category Filter
let filterButtons = document.querySelectorAll(".filter-btn");
let projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        let category = button.getAttribute("data-category");

        filterButtons.forEach(function (btn) {
            btn.classList.remove("active-filter");
        });

        button.classList.add("active-filter");

        projectCards = document.querySelectorAll(".project-card");

        projectCards.forEach(function (card) {

            if (category === "all" ||
                card.getAttribute("data-category") === category) {

                card.style.display = "block";

            } else {
                card.style.display = "none";
            }

        });

    });

});


// Project Completion Range
let level = document.getElementById("level");
let levelValue = document.getElementById("levelValue");

if (level && levelValue) {
    level.addEventListener("input", function () {
        levelValue.innerText = level.value;
    });
}


// Submit New Project
let projectForm = document.getElementById("projectForm");

if (projectForm) {

    projectForm.addEventListener("submit", function (event) {

        event.preventDefault();

        let name = document.getElementById("project").value;
        let category = document.getElementById("category").value;
        let description = document.getElementById("description").value;
        let completion = document.getElementById("level").value;

        let categoryName = "";

        if (category === "web") {
            categoryName = "Web Development";
        } else if (category === "robotics") {
            categoryName = "Robotics";
        } else {
            categoryName = "Artificial Intelligence";
        }

        let card = document.createElement("div");

        card.className = "project-card bg-white rounded-xl shadow p-6";

        card.setAttribute("data-category", category);

        card.innerHTML = `
            <span class="project-tag">${categoryName}</span>

            <h3 class="text-xl font-bold my-3">${name}</h3>

            <p class="text-slate-500">${description}</p>

            <p class="mt-4 font-semibold">
                Completion: ${completion}%
            </p>
        `;

        document.getElementById("projectContainer").appendChild(card);

        document.getElementById("formMessage").innerText =
            "Your project has been added successfully!";

        projectForm.reset();

        levelValue.innerText = "50";

    });

}


// Newsletter
let newsletterForm = document.getElementById("newsletterForm");

if (newsletterForm) {

    newsletterForm.addEventListener("submit", function (event) {

        event.preventDefault();

        document.getElementById("newsletterMessage").innerText =
            "Thank you for subscribing!";

        newsletterForm.reset();

    });

}


// Article Read More
let readButtons = document.querySelectorAll(".read-more");

readButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        let moreText = button.previousElementSibling.querySelector(".more-text");

        moreText.classList.toggle("hidden");

        if (moreText.classList.contains("hidden")) {
            button.innerText = "Read More";
        } else {
            button.innerText = "Read Less";
        }

    });

});


// Event Registration
let registerButtons = document.querySelectorAll(".register-btn");

registerButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        let name = prompt("Enter your name to register:");

        if (name && name.trim() !== "") {
            alert("Thank you, " + name + "! Your registration is successful.");
        }

    });

});
