
// ==========================================================
// THE SPATIO
// ABOUT US PAGE JAVASCRIPT
// ==========================================================


// ==========================================================
// 01. LEADERSHIP TEAM DATA
// ==========================================================

const aboutLeadership = [

    {
        name: "Imran Anees",

        position: "Chief Executive Officer (CEO)",

        biography:
            "With expertise in civil engineering, geomatics and CAD automation, Imran leads THE SPATIO's commitment to innovation, technical excellence and high-quality geospatial engineering services.",

        image: "assets/team/imran-anees.png"
    },

    {
        name: "Murad Ali Kisana",

        position: "Managing Director",

        biography:
            "An entrepreneur and multidisciplinary leader, Murad drives THE SPATIO's strategic growth and innovation, combining engineering, geospatial intelligence and emerging technologies to deliver practical, sustainable solutions.",

        profile: "md",

        image: "assets/team/murad-ali-kisana.webp"
    }

];


// ==========================================================
// 02. COMPLETE TEAM MEMBERS DATA
// ==========================================================

const aboutTeamMembers = [
    {
        name: "Saeed Sharif",
        position: "Associate Director (Geospatial)",
        category: "geospatial",
        image: "assets/team/saeed-sharif.webp"
    },
    {
        name: "Faisal Majeed",
        position: "Associate Director (Civil)",
        category: "engineering",
        image: "assets/team/faisal-majeed.webp"
    },
    {
        name: "Zameer ud Din",
        position: "Manager Overseas",
        category: "corporate",
        image: "assets/team/zameer-ud-din.webp"
    },
    {
        name: "Dr. Zaheer Malik",
        position: "Consultant (Dams/Hydropower)",
        category: "engineering",
        image: "assets/team/zaheer-malik.webp"
    },
    {
        name: "Dr. Athar Ashraf",
        position: "GIS Development Expert",
        category: "technology",
        image: "assets/team/athar-ashraf.webp"
    },

    {
        name: "Mukhtar Ahmad",
        position: "CFO / HR Manager",
        category: "corporate",
        image: "assets/team/mukhtar-ahmad.webp"
    },

    {
        name: "Usman Ali",
        position: "Business Development Manager",
        category: "corporate",
        image: "assets/team/usman-ali.webp"
    },

    {
        name: "Ali Zeb",
        position: "GIS Manager",
        category: "geospatial",
        image: "assets/team/ali-zeb.webp"
    },

    {
        name: "Saif Ur Rehman",
        position: "GIS Manager",
        category: "geospatial",
        image: "assets/team/saif-ur-rehman.webp"
    },

    {
        name: "Nabeel Mehmood",
        position: "GIS Developer",
        category: "technology",
        image: "assets/team/nabeel-mehmood.webp"
    },

    {
        name: "Rehan Ali",
        position: "Web Developer",
        category: "technology",
        image: "assets/team/rehan-ali.webp"
    },

    {
        name: "Basharat Iqbal",
        position: "GIS Developer",
        category: "technology",
        image: "assets/team/basharat-iqbal.webp"
    },

    {
        name: "Abdul Malik",
        position: "UAV Mapping Specialist",
        category: "geospatial",
        image: "assets/team/abdul-malik.webp"
    },

    {
        name: "Imran Atta",
        position: "GNSS Expert",
        category: "geospatial",
        image: "assets/team/imran-atta.webp"
    },

    {
        name: "Ammar Hussain",
        position: "Engineering Geologist",
        category: "engineering",
        image: "assets/team/ammar-hussain.webp"
    },

    {
        name: "Muhammad Hussain",
        position: "Principal Engineer",
        category: "engineering",
        image: "assets/team/muhammad-hussain.webp"
    },

    {
        name: "Muhammad Tariq",
        position: "Creative Designer",
        category: "technology",
        image: "assets/team/muhammad-tariq.webp"
    }

];


// ==========================================================
// 03. INITIALIZE ABOUT PAGE
// ==========================================================

document.addEventListener("DOMContentLoaded", function () {


    // ======================================================
    // 04. REDUCED MOTION PREFERENCE
    // ======================================================

    const reducedMotion = window.matchMedia(

        "(prefers-reduced-motion: reduce)"

    ).matches;


    // ======================================================
    // 05. LEADERSHIP SLIDER
    // ======================================================

    let currentLeader = 0;

    const leaderSlider =
        document.getElementById("leadershipSlider");

    const leaderName =
        document.getElementById("leaderName");

    const leaderPosition =
        document.getElementById("leaderPosition");

    const leaderBiography =
        document.getElementById("leaderBiography");

    const leaderImage =
        document.getElementById("leaderImage");

    const leaderPlaceholder =
        document.getElementById("leaderPlaceholder");

    const leaderCurrent =
        document.getElementById("leaderCurrent");

    const leaderTotal =
        document.getElementById("leaderTotal");

    const previousButton =
        document.getElementById("leaderPrevious");

    const nextButton =
        document.getElementById("leaderNext");


    let portraitRequest = 0;


    // Update the leadership information and photograph

    function renderLeader() {

        if (!leaderSlider) return;

        const member = aboutLeadership[currentLeader];

        const requestId = ++portraitRequest;


        // Update name

        leaderName.textContent = member.name;


        // Update designation

        leaderPosition.textContent = member.position;


        // Update biography

        leaderSlider.classList.toggle("about-leadership-md", member.profile === "md");
        leaderBiography.replaceChildren();
        const paragraph = document.createElement("p");
        paragraph.textContent = member.biography;
        leaderBiography.appendChild(paragraph);


        // Update slider counter

        leaderCurrent.textContent = String(

            currentLeader + 1

        ).padStart(2, "0");


        leaderTotal.textContent = String(

            aboutLeadership.length

        ).padStart(2, "0");


        // Display placeholder while the portrait loads

        leaderImage.hidden = true;

        leaderPlaceholder.hidden = false;

        leaderImage.alt =

            member.name + ", " + member.position;


        // Preload portrait before displaying it

        const portrait = new Image();


        portrait.onload = function () {

            if (requestId !== portraitRequest) return;

            leaderImage.src = member.image;

            leaderImage.hidden = false;

            leaderPlaceholder.hidden = true;

        };


        portrait.onerror = function () {

            if (requestId !== portraitRequest) return;

            leaderImage.hidden = true;

            leaderPlaceholder.hidden = false;

        };


        portrait.src = member.image;

    }


    // Previous leadership member

    if (previousButton) {

        previousButton.addEventListener("click", function () {

            currentLeader = (

                currentLeader - 1 + aboutLeadership.length

            ) % aboutLeadership.length;

            renderLeader();

        });

    }


    // Next leadership member

    if (nextButton) {

        nextButton.addEventListener("click", function () {

            currentLeader = (

                currentLeader + 1

            ) % aboutLeadership.length;

            renderLeader();

        });

    }


    // Support keyboard arrow navigation

    if (leaderSlider) {

        leaderSlider.addEventListener("keydown", function (event) {

            if (event.key === "ArrowLeft") {

                event.preventDefault();

                previousButton.click();

            }


            if (event.key === "ArrowRight") {

                event.preventDefault();

                nextButton.click();

            }

        });

    }


    // Initialize leadership slider

    renderLeader();


    // ======================================================
    // 06. MEET OUR TEAM
    // ======================================================

    const teamGrid =
        document.getElementById("aboutTeamGrid");

    const teamStatus =
        document.getElementById("aboutTeamStatus");

    const filterButtons =
        document.querySelectorAll(".about-filter");

    const showMoreButton =
        document.getElementById("showMoreTeam");


    // Number of initially visible cards

    const initialTeamCount = 8;

    let visibleTeamCount = initialTeamCount;

    let currentFilter = "all";


    // Generate individual team member card

    function createTeamCard(member) {

        const column = document.createElement("div");

        column.className =
            "col-6 col-md-4 col-lg-3";


        const card = document.createElement("article");

        card.className = "about-team-card";


        // Photograph wrapper

        const imageWrapper = document.createElement("div");

        imageWrapper.className = "about-team-image-wrap";


        // Photograph placeholder

        const placeholder = document.createElement("div");

        placeholder.className = "about-team-placeholder";


        const placeholderIcon = document.createElement("i");

        placeholderIcon.className = "bi bi-person";

        placeholderIcon.setAttribute("aria-hidden", "true");


        const placeholderText = document.createElement("span");

        placeholderText.textContent = "Official portrait";


        placeholder.appendChild(placeholderIcon);

        placeholder.appendChild(placeholderText);


        // Team photograph

        const image = document.createElement("img");

        image.className = "about-team-image";

        image.alt = member.name + ", " + member.position;

        image.loading = "lazy";

        image.width = 1200;

        image.height = 1400;

        image.hidden = true;


        // Show photograph when loaded

        image.addEventListener("load", function () {

            image.hidden = false;

            placeholder.hidden = true;

        });


        // Keep placeholder if photograph is unavailable

        image.addEventListener("error", function () {

            image.hidden = true;

            placeholder.hidden = false;

        });


        imageWrapper.appendChild(placeholder);

        imageWrapper.appendChild(image);


        // Member information

        const content = document.createElement("div");

        content.className = "about-team-content";


        const name = document.createElement("h3");

        name.textContent = member.name;


        const position = document.createElement("p");

        position.textContent = member.position;


        content.appendChild(name);

        content.appendChild(position);


        // Combine all card components

        card.appendChild(imageWrapper);

        card.appendChild(content);

        column.appendChild(card);


        // Start loading the portrait.
        // Use eager loading because the image is initially hidden.

        image.loading = "eager";

        image.src = member.image;


        return column;

    }


    // ======================================================
    // 07. FILTER AND RENDER TEAM MEMBERS
    // ======================================================

    function renderTeam() {

        if (!teamGrid) return;


        // Apply department filter

        const filteredTeam = currentFilter === "all"

            ? aboutTeamMembers

            : aboutTeamMembers.filter(function (member) {

                return member.category === currentFilter;

            });


        // Clear old team cards

        teamGrid.replaceChildren();


        // Select visible cards

        const visibleMembers = filteredTeam.slice(

            0,

            visibleTeamCount

        );


        // Generate new team cards

        const fragment = document.createDocumentFragment();


        visibleMembers.forEach(function (member) {

            fragment.appendChild(

                createTeamCard(member)

            );

        });


        teamGrid.appendChild(fragment);


        // Update accessible status

        if (teamStatus) {

            teamStatus.textContent =

                "Showing " + visibleMembers.length +

                " of " + filteredTeam.length +

                " team members.";

        }


        // Update Show More button

        if (showMoreButton) {

            showMoreButton.hidden =

                filteredTeam.length <= initialTeamCount;


            if (visibleTeamCount >= filteredTeam.length) {

                showMoreButton.innerHTML =

                    'Show fewer team members ' +

                    '<i class="bi bi-dash-lg" aria-hidden="true"></i>';

            } else {

                showMoreButton.innerHTML =

                    'View all team members ' +

                    '<i class="bi bi-plus-lg" aria-hidden="true"></i>';

            }

        }

    }


    // ======================================================
    // 08. DEPARTMENT FILTER BUTTONS
    // ======================================================

    filterButtons.forEach(function (button) {

        button.addEventListener("click", function () {


            // Remove active class from all buttons

            filterButtons.forEach(function (item) {

                item.classList.remove("active");

                item.setAttribute("aria-pressed", "false");

            });


            // Activate selected button

            button.classList.add("active");

            button.setAttribute("aria-pressed", "true");


            // Get selected department

            currentFilter = button.dataset.filter;


            // Reset visible team count

            visibleTeamCount = initialTeamCount;


            // Render filtered members

            renderTeam();

        });

    });


    // ======================================================
    // 09. VIEW ALL TEAM MEMBERS
    // ======================================================

    if (showMoreButton) {

        showMoreButton.addEventListener("click", function () {

            const filteredTeam = currentFilter === "all"

                ? aboutTeamMembers

                : aboutTeamMembers.filter(function (member) {

                    return member.category === currentFilter;

                });


            if (visibleTeamCount >= filteredTeam.length) {

                visibleTeamCount = initialTeamCount;

                renderTeam();

                document.getElementById("meet-team")?.scrollIntoView({

                    behavior: reducedMotion ? "auto" : "smooth"

                });

            } else {

                visibleTeamCount = filteredTeam.length;

                renderTeam();

            }

        });

    }


    // Initialize all team cards

    renderTeam();


    // ======================================================
    // 10. SCROLL REVEAL ANIMATIONS
    // ======================================================

    if (

        "IntersectionObserver" in window &&

        !reducedMotion

    ) {

        const revealObserver = new IntersectionObserver(

            function (entries) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        entry.target.classList.remove(

                            "about-pending"

                        );

                        revealObserver.unobserve(

                            entry.target

                        );

                    }

                });

            },

            {
                threshold: 0.08
            }

        );


        const revealElements = document.querySelectorAll(

            ".about-reveal"

        );


        revealElements.forEach(function (element) {

            element.classList.add("about-pending");

            revealObserver.observe(element);

        });

    }


    // ======================================================
    // 11. ANIMATED COMPANY STATISTICS
    // ======================================================

    const aboutCounters = document.querySelectorAll(

        ".about-counter"

    );


    function animateCounter(counter) {

        const target = Number(counter.dataset.target);

        const duration = 1500;

        const startTime = performance.now();


        function update(currentTime) {

            const progress = Math.min(

                (currentTime - startTime) / duration,

                1

            );


            const easedProgress =

                1 - Math.pow(1 - progress, 3);


            counter.textContent = Math.round(

                target * easedProgress

            );


            if (progress < 1) {

                requestAnimationFrame(update);

            } else {

                counter.textContent = target;

            }

        }


        requestAnimationFrame(update);

    }


    if (

        "IntersectionObserver" in window &&

        !reducedMotion

    ) {

        const counterObserver = new IntersectionObserver(

            function (entries) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        animateCounter(entry.target);

                        counterObserver.unobserve(

                            entry.target

                        );

                    }

                });

            },

            {
                threshold: 0.3
            }

        );


        aboutCounters.forEach(function (counter) {

            counterObserver.observe(counter);

        });

    }


    // ======================================================
    // 12. RESPONSIVE MOBILE NAVIGATION
    // ======================================================

    const navigation = document.getElementById("nav");

    const navigationLinks = document.querySelectorAll(

        "#nav a"

    );


    navigationLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            if (

                navigation &&

                navigation.classList.contains("show") &&

                typeof bootstrap !== "undefined"

            ) {

                const collapse =

                    bootstrap.Collapse.getOrCreateInstance(

                        navigation,

                        {
                            toggle: false
                        }

                    );


                collapse.hide();

            }

        });

    });

});


// ==========================================================
// END OF THE SPATIO ABOUT PAGE JAVASCRIPT
// ==========================================================
