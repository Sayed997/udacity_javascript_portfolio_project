// 1. AboutMe Section 
//---------------------------------

const loadAboutMe = async () => {
    try {
        // Fetch the JSON file
        const response = await fetch("./starter/data/aboutMeData.json");

        // Handle bad HTTP responses
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const data = await response.json();
        const aboutMeContainer = document.querySelector("#aboutMe");

        // Create the bio paragraph
        const bioParagraph = document.createElement("p");
        bioParagraph.textContent = data.aboutMe;

        // Create the headshot container
        const headshotContainer = document.createElement("div");
        headshotContainer.classList.add("headshotContainer");

        // Create the image element
        const headshotImage = document.createElement("img");
        headshotImage.src = data.headshot;
        headshotImage.alt = "Headshot of Owner";

        // Build the structure
        headshotContainer.append(headshotImage);

        // Inject everything into the page
        aboutMeContainer.append(bioParagraph, headshotContainer);

    } catch (error) {
        console.error("Error loading About Me section:", error);
    }
};

loadAboutMe();


//2. Projects Section Augmentation //

// Nav Arrows //
const setupProjectNavArrows = () => {
    //Selecting elements
    const projectList = document.querySelector("#projectList");
    const arrowLeft = document.querySelector(".arrow-left");
    const arrowRight = document.querySelector(".arrow-right");

    //scroll per click
    const scrollAmount = 180;

    const isMobile = () => window.innerWidth < 768;

    arrowLeft.addEventListener("click", () => {
        if (isMobile()) {
            // Mobile: scroll left
            projectList.scrollBy({ left: -scrollAmount, behavior: "smooth" });
        } else {
            // Desktop: scroll up
            projectList.scrollBy({ top: -scrollAmount, behavior: "smooth" });
        }
    });

    arrowRight.addEventListener("click", () => {
        if (isMobile()) {
            // Mobile: scroll right
            projectList.scrollBy({ left: scrollAmount, behavior: "smooth" });
        } else {
            // Desktop: scroll down
            projectList.scrollBy({ top: scrollAmount, behavior: "smooth" });
        }
    });
};

setupProjectNavArrows();

// Project Spotlight Section and Sidebar
// Store project data to be used later
let projectsData = [];

//Function we can use to update the spotlight section when a project card is clicked on
const updateSpotlight = (project) => {
    const spotlight = document.querySelector("#projectSpotlight");
    const spotlightTitles = document.querySelector("#spotlightTitles");

    const spotlightImagePath =
        project.spotlight_image ??
        "../starter/images/spotlight_placeholder_bg.webp";

    spotlight.style.backgroundImage = `url(${spotlightImagePath})`;
    spotlight.style.backgroundSize = "cover";
    spotlight.style.backgroundPosition = "center";

    spotlightTitles.innerHTML = ""; // Deleting and not adding elements with innerHTML

    const title = document.createElement("h2");
    title.textContent = project.project_name ?? "Untitled Project";

    const longDesc = document.createElement("p");
    longDesc.textContent =
        project.long_description ??
        "No description available for this project.";

    const link = document.createElement("a");
    link.textContent = "View Project";
    link.target = "_blank";
    link.href = project.url ?? "#";

    spotlightTitles.append(title, longDesc, link);
};

const loadProjects = async () => {
    try {
        const response = await fetch("./starter/data/projectsData.json");

        // Handle HTTP errors
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }

        projectsData = await response.json(); // store globally

        const projectList = document.querySelector("#projectList");
        const fragment = document.createDocumentFragment(); // added a document fragment to avoid multiple reflows/repaints

        projectsData.forEach(project => {
            const card = document.createElement("div");
            card.classList.add("projectCard");

            const cardImagePath =
                project.card_image ??
                "../starter/images/card_placeholder_bg.webp";

            card.style.backgroundImage = `url(${cardImagePath})`;
            card.style.backgroundSize = "cover";
            card.style.backgroundPosition = "center";

            const title = document.createElement("h3");
            title.textContent = project.project_name ?? "Untitled Project";

            const shortDesc = document.createElement("p");
            shortDesc.textContent = project.short_description ?? "";

            card.append(title, shortDesc);

            // even listener for project card clicks
            card.addEventListener("pointerdown", function handleCardClick() {
                updateSpotlight(project);
            });

            fragment.append(card); // add to fragment, not DOM
        });

        projectList.append(fragment); // 1 reflow and repaint only here

        // Default spotlight
        updateSpotlight(projectsData[0]);

    } catch (error) {
        console.error("Error loading projects:", error);
    }
};

loadProjects();

//3. Form Validation

// Select elements
const form = document.querySelector("#formSection");
const emailInput = document.querySelector("#contactEmail");
const messageInput = document.querySelector("#contactMessage");
const emailError = document.querySelector("#emailError");
const messageError = document.querySelector("#messageError");
const charactersLeft = document.querySelector("#charactersLeft");

// Regex patterns
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const illegalCharRegex = /[^a-zA-Z0-9@._-]/;

// Inject CSS for the .error class, I did not find it in the css stylesheet
const style = document.createElement("style");
style.textContent = `
    .error {
        color: red;
    }
`;
document.head.appendChild(style);


// Live character counter
messageInput.addEventListener("input", function updateCharacterCount() {
    const length = messageInput.value.length;
    charactersLeft.textContent = `Characters: ${length}/300`;

    if (length > 300) {
        charactersLeft.classList.add("error");
    } else {
        charactersLeft.classList.remove("error");
    }
});

//Helper to clean errors
function clearErrors() {
    emailError.textContent = "";
    messageError.textContent = "";
}

// Form validation handler
function handleFormSubmit(event) {
    event.preventDefault(); // prevent actual submission

    // Reset errors
    clearErrors()

    let isValid = true;

    const email = emailInput.value.trim();
    const message = messageInput.value.trim();

    // Email validation
    if (email === "") {
        emailError.textContent = "Email cannot be empty.";
        isValid = false;
    } else if (!emailRegex.test(email)) {
        emailError.textContent = "Please enter a valid email address.";
        isValid = false;
    } else if (illegalCharRegex.test(email)) {
        emailError.textContent = "Email contains invalid characters.";
        isValid = false;
    }

    // Message validation
    if (message === "") {
        messageError.textContent = "Message cannot be empty.";
        isValid = false;
    } else if (illegalCharRegex.test(message)) {
        messageError.textContent = "Message contains invalid characters.";
        isValid = false;
    } else if (message.length > 300) {
        messageError.textContent = "Message cannot exceed 300 characters.";
        isValid = false;
    }

    // If everything is valid
    if (isValid) {
        alert("Form validation passed!");
    }
}

// Attach listener
form.addEventListener("submit", handleFormSubmit);







