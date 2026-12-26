
// ==========================================================
// THE SPATIO
// FIELD OF ACTIVITIES PAGE
// ==========================================================


// ==========================================================
// 01. IMAGE SOURCE SETTINGS
// ==========================================================

const activityImageFolder = "assets/activities/";


// Local images are used first.
// Online images are temporary fallbacks.


// ==========================================================
// 02. FIELD OF ACTIVITIES DATA
// Source: https://thespatio.com/field-of-activities/
// ==========================================================

const spatioActivities = [


    // ======================================================
    // 01. GEOSPATIAL ENGINEERING
    // ======================================================

    {

        id: "geospatial-engineering",

        number: "01",

        title: "Geospatial Engineering",

        category: "geospatial",

        label: "Spatial Engineering",

        icon: "bi-globe2",

        image: "geospatial.webp",

        fallback:
            "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1600&q=90",

        description:
            "Integrated spatial technologies supporting engineering, mapping and project planning.",

        capabilities: [

            "Spatial data collection and analysis",

            "Geospatial systems and infrastructure",

            "Mapping and terrain models",

            "GNSS, GIS and survey integration",

            "Planning, monitoring and design support"

        ]

    },


    // ======================================================
    // 02. CADASTRES & LAND RECORDS
    // ======================================================

    {

        id: "cadastres-land-records",

        number: "02",

        title: "Cadastres & Land Records",

        category: "geospatial",

        label: "Digital Land Administration",

        icon: "bi-map",

        image: "cadastre.webp",

        fallback:
            "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=90",

        description:
            "Digital land information supporting accurate parcel management and modern property administration.",

        capabilities: [

            "Digital cadastral and parcel mapping",

            "Ownership documentation and verification",

            "Modern land information systems",

            "Parcel boundary digitization and updates",

            "National land database integration"

        ]

    },


    // ======================================================
    // 03. ADVANCE REMOTE SENSING
    // ======================================================

    {

        id: "advance-remote-sensing",

        number: "03",

        title: "Advance Remote Sensing",

        category: "digital",

        label: "Earth Observation",

        icon: "bi-broadcast-pin",

        image: "remote-sensing.webp",

        fallback:
            "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=1600&q=90",

        description:
            "Earth observation techniques for interpreting landscapes, natural resources and environmental changes.",

        capabilities: [

            "Satellite and UAV image processing",

            "Land-cover classification",

            "Environmental and resource monitoring",

            "Temporal change analysis",

            "Hyperspectral, thermal and radar analysis"

        ]

    },


    // ======================================================
    // 04. GIS SYSTEM DEVELOPMENT
    // ======================================================

    {

        id: "gis-system-development",

        number: "04",

        title: "GIS System Development",

        category: "digital",

        label: "Digital Information Systems",

        icon: "bi-pc-display",

        image: "gis-development.webp",

        fallback:
            "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1600&q=90",

        description:
            "Spatial information platforms that connect geographic data with digital workflows and decision-making.",

        capabilities: [

            "GIS development",

            "Spatial database management",

            "Decision-support mapping",

            "Customized dashboards and applications",

            "MIS integration"

        ]

    },


    // ======================================================
    // 05. LAND SURVEYS
    // ======================================================

    {

        id: "land-surveys",

        number: "05",

        title: "Land Surveys",

        category: "geospatial",

        label: "Precision Field Operations",

        icon: "bi-crosshair",

        image: "land-surveys.webp",

        fallback:
            "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=90",

        description:
            "Survey measurements supporting accurate spatial information, engineering and site development.",

        capabilities: [

            "Topographic, route and boundary surveys",

            "Construction setting-out",

            "High-resolution UAV mapping",

            "Hydrographic and bathymetric surveying",

            "Engineering and cadastral surveys"

        ]

    },


    // ======================================================
    // 06. GEOTECHNICS
    // ======================================================

    {

        id: "geotechnics",

        number: "06",

        title: "Geotechnics",

        category: "engineering",

        label: "Ground and Subsurface Engineering",

        icon: "bi-layers",

        image: "geotechnics.webp",

        fallback:
            "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1600&q=90",

        description:
            "Ground investigations and technical assessments supporting infrastructure and foundation decisions.",

        capabilities: [

            "Soil investigations and drilling",

            "Ground profiling and laboratory tests",

            "Slope and foundation assessments",

            "Subsurface and soil strength analysis",

            "Infrastructure geotechnical risk"

        ]

    },


    // ======================================================
    // 07. INFRASTRUCTURE DEVELOPMENT
    // ======================================================

    {

        id: "infrastructure-development",

        number: "07",

        title: "Infrastructure Development",

        category: "engineering",

        label: "Civil Engineering and Development",

        icon: "bi-buildings",

        image: "infrastructure.webp",

        fallback:
            "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1600&q=90",

        description:
            "Engineering and spatial capabilities supporting civil infrastructure throughout its development.",

        capabilities: [

            "Civil infrastructure planning and design",

            "Roads, bridges, drainage and utilities",

            "Construction progress monitoring",

            "Structural and environmental studies",

            "GIS-based asset management"

        ]

    },


    // ======================================================
    // 08. WATER & ENERGY
    // ======================================================

    {

        id: "water-energy",

        number: "08",

        title: "Water & Energy",

        category: "resources",

        label: "Natural Resources and Energy",

        icon: "bi-water",

        image: "water-energy.webp",

        fallback:
            "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=1600&q=90",

        description:
            "Spatial assessment and technical planning for water resources and energy infrastructure.",

        capabilities: [

            "Water resource modelling",

            "Hydrology and watershed management",

            "Solar, wind and hydropower siting",

            "Water quality and supply monitoring",

            "Spatial energy infrastructure planning"

        ]

    }

];


// ==========================================================
// 03. INITIALIZE PAGE
// ==========================================================

document.addEventListener("DOMContentLoaded", function () {


    const activitiesGrid =

        document.getElementById("activitiesGrid");


    const activityResults =

        document.getElementById("activityResults");


    const activityTotal =

        document.getElementById("activityTotal");


    const filterButtons =

        document.querySelectorAll(".activity-filter");


    const reducedMotion =

        window.matchMedia(

            "(prefers-reduced-motion: reduce)"

        ).matches;


    if (!activitiesGrid) return;


    let activeCategory = "all";


    // ======================================================
    // 04. UPDATE TOTAL NUMBER OF ACTIVITIES
    // ======================================================

    if (activityTotal) {

        activityTotal.textContent =

            String(spatioActivities.length).padStart(2, "0");

    }


    // ======================================================
    // 05. IMAGE LOADING FUNCTION
    // ======================================================

    function setActivityImage(image, localSource, remoteSource, placeholder) {

        let fallbackAttempted = false;


        function handleError() {

            // Try remote photograph if the local file is missing

            if (!fallbackAttempted && remoteSource) {

                fallbackAttempted = true;

                image.src = remoteSource;

                return;

            }


            // Hide broken image and display fallback

            image.hidden = true;


            if (placeholder) {

                placeholder.hidden = false;

            }

        }


        image.addEventListener("error", handleError);


        image.addEventListener("load", function () {

            image.hidden = false;

            if (placeholder) {

                placeholder.hidden = true;

            }

        });


        image.src = localSource;

    }


    // ======================================================
    // 06. HERO IMAGE FALLBACK
    // ======================================================

    const heroImage =

        document.getElementById("activitiesHeroImage");


    if (heroImage) {

        setActivityImage(

            heroImage,

            activityImageFolder + "hero.webp",

            "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=2400&q=90",

            null

        );

    }


    // ======================================================
    // 07. CREATE BOOTSTRAP ICON
    // ======================================================

    function createIcon(iconName) {

        const icon = document.createElement("i");

        icon.className = "bi " + iconName;

        icon.setAttribute("aria-hidden", "true");

        return icon;

    }


    // ======================================================
    // 08. CREATE INDIVIDUAL ACTIVITY CARD
    // ======================================================

    function createActivityCard(activity, index) {


        // Main Card

        const card = document.createElement("article");

        card.className = "activity-card";

        card.id = activity.id;


        if (!reducedMotion) {

            card.classList.add("activity-card-enter");

            card.style.animationDelay =

                Math.min(index * 65, 350) + "ms";

        }


        // ==================================================
        // CARD IMAGE AREA
        // ==================================================

        const imageWrap = document.createElement("div");

        imageWrap.className = "activity-image-wrap";


        const image = document.createElement("img");

        image.alt = activity.title + " illustration";

        image.loading = "lazy";

        image.decoding = "async";


        // Image Placeholder

        const placeholder = document.createElement("div");

        placeholder.className = "activity-image-fallback";

        placeholder.hidden = true;


        const placeholderText = document.createElement("span");

        placeholderText.textContent = activity.title;


        placeholder.append(

            createIcon(activity.icon),

            placeholderText

        );


        // Activity Number

        const number = document.createElement("span");

        number.className = "activity-image-number";

        number.textContent = activity.number;


        // Technical Icon

        const imageIcon = document.createElement("div");

        imageIcon.className = "activity-image-icon";

        imageIcon.appendChild(

            createIcon(activity.icon)

        );


        imageWrap.append(

            image,

            placeholder,

            number,

            imageIcon

        );


        setActivityImage(

            image,

            activityImageFolder + activity.image,

            activity.fallback,

            placeholder

        );


        // ==================================================
        // ACTIVITY CONTENT
        // ==================================================

        const content = document.createElement("div");

        content.className = "activity-content";


        // Category Label

        const category = document.createElement("span");

        category.className = "activity-category";

        category.textContent = activity.label;


        // Activity Title

        const title = document.createElement("h3");

        title.className = "activity-title";

        title.textContent = activity.title;


        // Activity Description

        const description = document.createElement("p");

        description.className = "activity-description";

        description.textContent = activity.description;


        // ==================================================
        // TECHNICAL CAPABILITY LIST
        // ==================================================

        const capabilityList = document.createElement("ul");

        capabilityList.className = "activity-capabilities";

        capabilityList.id = "capabilities-" + activity.id;


        // Show first three technical points initially

        const initialVisible = 3;


        const capabilityItems = activity.capabilities.map(

            function (capability, capabilityIndex) {

                const item = document.createElement("li");

                const text = document.createElement("span");

                text.textContent = capability;


                item.append(

                    createIcon("bi-check2-circle"),

                    text

                );


                item.hidden =

                    capabilityIndex >= initialVisible;


                capabilityList.appendChild(item);

                return item;

            }

        );


        // ==================================================
        // CARD ACTIONS
        // ==================================================

        const bottom = document.createElement("div");

        bottom.className = "activity-bottom";


        // Expand Technical Capabilities Button

        const expandButton = document.createElement("button");

        expandButton.type = "button";

        expandButton.className = "activity-expand-button";

        expandButton.setAttribute("aria-expanded", "false");

        expandButton.setAttribute(

            "aria-controls",

            capabilityList.id

        );


        const expandText = document.createElement("span");

        expandText.textContent =

            "View all capabilities";


        const expandIcon = createIcon("bi-plus-lg");


        expandButton.append(

            expandText,

            expandIcon

        );


        // Expand / Collapse Functionality

        expandButton.addEventListener("click", function () {

            const expanded =

                expandButton.getAttribute("aria-expanded") === "true";


            const nextState = !expanded;


            capabilityItems.forEach(

                function (item, itemIndex) {

                    item.hidden =

                        !nextState && itemIndex >= initialVisible;

                }

            );


            expandButton.setAttribute(

                "aria-expanded",

                String(nextState)

            );


            expandText.textContent = nextState

                ? "Show fewer capabilities"

                : "View all capabilities";


            expandIcon.className = nextState

                ? "bi bi-dash-lg"

                : "bi bi-plus-lg";

        });


        // Contact Link

        const enquiry = document.createElement("a");

        enquiry.className = "activity-enquiry-link";

        enquiry.href = "contact.html#enquiry";


        const enquiryText = document.createElement("span");

        enquiryText.textContent = "Discuss requirements";


        enquiry.append(

            enquiryText,

            createIcon("bi-arrow-up-right")

        );


        bottom.append(

            expandButton,

            enquiry

        );


        // ==================================================
        // ASSEMBLE COMPLETE ACTIVITY CARD
        // ==================================================

        content.append(

            category,

            title,

            description,

            capabilityList,

            bottom

        );


        card.append(

            imageWrap,

            content

        );


        return card;

    }


    // ======================================================
    // 09. RENDER ACTIVITIES
    // ======================================================

    function renderActivities() {


        // Filter by selected category

        const filteredActivities =

            activeCategory === "all"

                ? spatioActivities

                : spatioActivities.filter(

                    function (activity) {

                        return activity.category === activeCategory;

                    }

                );


        // Clear previous cards

        activitiesGrid.replaceChildren();


        // Create document fragment

        const fragment = document.createDocumentFragment();


        // Generate selected activity cards

        filteredActivities.forEach(

            function (activity, index) {

                fragment.appendChild(

                    createActivityCard(activity, index)

                );

            }

        );


        activitiesGrid.appendChild(fragment);


        // Update accessible activity count

        if (activityResults) {

            activityResults.textContent =

                "Showing " +

                filteredActivities.length +

                " of " +

                spatioActivities.length +

                " activities";

        }

    }


    // ======================================================
    // 10. ACTIVITY FILTER FUNCTIONALITY
    // ======================================================

    filterButtons.forEach(function (button) {


        button.addEventListener("click", function () {


            // Reset all filter buttons

            filterButtons.forEach(function (item) {

                item.classList.remove("active");

                item.setAttribute("aria-pressed", "false");

            });


            // Activate selected filter

            button.classList.add("active");

            button.setAttribute("aria-pressed", "true");


            // Update selected category

            activeCategory = button.dataset.filter;


            // Render selected activities

            renderActivities();

        });

    });


    // ======================================================
    // 11. RESPONSIVE MOBILE NAVIGATION
    // ======================================================

    const navigation =

        document.getElementById("nav");


    const navigationLinks =

        document.querySelectorAll("#nav a");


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


    // ======================================================
    // 12. INITIAL PAGE RENDER
    // ======================================================

    renderActivities();


    // ======================================================
    // 13. SUPPORT DIRECT LINKS TO INDIVIDUAL ACTIVITIES
    // ======================================================

    if (window.location.hash) {

        const targetId = window.location.hash.slice(1);

        const target = document.getElementById(targetId);


        if (target && target.classList.contains("activity-card")) {

            requestAnimationFrame(function () {

                target.scrollIntoView({

                    behavior: "auto",

                    block: "start"

                });

            });

        }

    }

});


// ==========================================================
// END OF FIELD OF ACTIVITIES JAVASCRIPT
// ==========================================================
