
// ==========================================================
// THE SPATIO
// PREMIUM GALLERY PAGE JAVASCRIPT
// ==========================================================


// ==========================================================
// 01. IMAGE SOURCE SETTINGS
// ==========================================================


// Original THE SPATIO WordPress image directory

const galleryRemotePath =

    "https://thespatio.com/wp-content/uploads/2024/05/";


// Local image directory
// Used when images are downloaded into the website assets.

const galleryLocalPath =

    "assets/gallery/";


// false = use existing online gallery images
// true  = use locally saved images

const galleryUseLocalImages = false;


// ==========================================================
// 02. GALLERY CATEGORIES
// ==========================================================

const galleryCategories = {

    all: "All photographs",

    engineering: "Engineering & Hydropower",

    geomatics: "Surveying & Geomatics",

    corporate: "Corporate Collaborations",

    conference: "Conferences & Exhibitions",

    academic: "Academic Engagement"

};


// ==========================================================
// 03. ORIGINAL THE SPATIO GALLERY PHOTOGRAPHS
// ==========================================================

const galleryItems = [


    // ======================================================
    // 01. FWO HEADQUARTERS
    // ======================================================

    {
        id: 1,

        title: "FWO Headquarters",

        category: "corporate",

        image: "1.webp",

        description:
            "THE SPATIO team meeting officials of the Frontier Works Organization at FWO Headquarters, Rawalpindi."
    },


    // ======================================================
    // 02. MOHMAND DAM PROJECT
    // ======================================================

    {
        id: 2,

        title: "Mohmand Dam — 3D Model",

        category: "engineering",

        image: "7.webp",

        description:
            "Presentation of the Mohmand Dam project’s 3D model to the Chairman of WAPDA."
    },


    // ======================================================
    // 03. HARPO HYDROPOWER PROJECT
    // ======================================================

    {
        id: 3,

        title: "Harpo Hydropower Project",

        category: "engineering",

        image: "11.webp",

        description:
            "Engr. Altaf Qadir, Project Director of Harpo Hydropower Project, visiting THE SPATIO office."
    },


    // ======================================================
    // 04. KAROT HYDROPOWER PROJECT
    // ======================================================

    {
        id: 4,

        title: "Karot Hydropower Project",

        category: "engineering",

        image: "14.webp",

        description:
            "THE SPATIO representatives with the Karot HPP project management team."
    },


    // ======================================================
    // 05. KAIGAH-II HYDROPOWER PROJECT
    // ======================================================

    {
        id: 5,

        title: "Kaigah-II Hydropower Project",

        category: "engineering",

        image: "12.webp",

        description:
            "Kaigah-II Hydropower Project design team following a technical presentation at the PEDO office."
    },


    // ======================================================
    // 06. BS LINK HYDROPOWER PROJECT
    // ======================================================

    {
        id: 6,

        title: "BS Link — Aerial Mapping",

        category: "geomatics",

        image: "13.webp",

        description:
            "Aerial mapping activities at BS Link HPP involving THE SPATIO and ATL hydropower specialists."
    },


    // ======================================================
    // 07. INTERNATIONAL CONFERENCE
    // ======================================================

    {
        id: 7,

        title: "Natural Sciences — Poster Presentation",

        category: "conference",

        image: "9.webp",

        description:
            "Poster presentation at the first International Conference on Natural Sciences."
    },


    // ======================================================
    // 08. INTERNATIONAL CONFERENCE GROUP
    // ======================================================

    {
        id: 8,

        title: "International Conference on Natural Sciences",

        category: "conference",

        image: "10.webp",

        description:
            "Group photograph of presenters participating in the first International Conference on Natural Sciences."
    },


    // ======================================================
    // 09. PROFESSIONAL RECOGNITION
    // ======================================================

    {
        id: 9,

        title: "Professional Recognition",

        category: "corporate",

        image: "15.webp",

        description:
            "THE SPATIO Chief Executive Officer presenting a souvenir to Prof. Dr. Habib ur Rehman."
    },


    // ======================================================
    // 10. GEOTECHNICAL ENGINEERING CONFERENCE
    // ======================================================

    {
        id: 10,

        title: "Geotechnical Engineering Conference",

        category: "conference",

        image: "8.webp",

        description:
            "Dr. Tahir Hayat visiting THE SPATIO exhibition stall at the 15th International Conference on Geotechnical Engineering."
    },


    // ======================================================
    // 11. UET CONFERENCE
    // ======================================================

    {
        id: 11,

        title: "Technical Exhibition — UET",

        category: "conference",

        image: "16.webp",

        description:
            "Conference participants exploring THE SPATIO’s exhibition at the 15th International Conference on Geotechnical Engineering, UET."
    },


    // ======================================================
    // 12. INDUSTRY INTERACTION
    // ======================================================

    {
        id: 12,

        title: "Industry Interaction — UET",

        category: "conference",

        image: "17.webp",

        description:
            "Professional interaction with visitors at THE SPATIO’s geotechnical engineering conference exhibition."
    },


    // ======================================================
    // 13. ADDITIONAL GALLERY PHOTOGRAPH
    // ======================================================

    {
        id: 13,

        title: "Conference Gallery — Photograph 01",

        category: "conference",

        image: "19.webp",

        description:
            "Additional photograph from THE SPATIO’s existing conference gallery."
    },


    // ======================================================
    // 14. CONFERENCE EXHIBITION
    // ======================================================

    {
        id: 14,

        title: "Conference Gallery — Photograph 02",

        category: "conference",

        image: "20.webp",

        description:
            "Visitors at THE SPATIO’s exhibition during the 15th International Conference on Geotechnical Engineering, UET."
    },


    // ======================================================
    // 15. CONFERENCE SPONSORSHIP
    // ======================================================

    {
        id: 15,

        title: "Supporting Engineering Innovation",

        category: "conference",

        image: "4.webp",

        description:
            "THE SPATIO participating as a sponsor at the 15th International Conference on Geotechnical Engineering, UET."
    },


    // ======================================================
    // 16. DOWRAIN HYDROPOWER PROJECT
    // ======================================================

    {
        id: 16,

        title: "Dowrain — Geodetic Control",

        category: "geomatics",

        image: "5.webp",

        description:
            "Site visit by THE SPATIO and KHNP officials at Dowrain HPP for geodetic control verification."
    },


    // ======================================================
    // 17. GHARIBWAL CEMENT
    // ======================================================

    {
        id: 17,

        title: "Structural Condition Assessment",

        category: "geomatics",

        image: "18.webp",

        description:
            "Geomatics team with the General Manager of Gharibwal Cement during a CF Silo structural condition assessment."
    },


    // ======================================================
    // 18. UNIVERSITY OF THE PUNJAB
    // ======================================================

    {
        id: 18,

        title: "University of the Punjab",

        category: "academic",

        image: "3.webp",

        description:
            "THE SPATIO Geomatics team with students and faculty of the CEES Department, University of the Punjab."
    }

];


// ==========================================================
// 04. INITIALIZE GALLERY PAGE
// ==========================================================

document.addEventListener("DOMContentLoaded", function () {


    const galleryGrid =

        document.getElementById("galleryGrid");


    if (!galleryGrid) return;


    const galleryResults =

        document.getElementById("galleryResults");


    const galleryTotal =

        document.getElementById("galleryTotal");


    const loadMoreButton =

        document.getElementById("galleryLoadMore");


    const filterButtons =

        document.querySelectorAll(".gallery-filter");


    const viewButtons =

        document.querySelectorAll(".gallery-view-button");



    // ======================================================
    // 05. GALLERY STATE
    // ======================================================


    let activeCategory = "all";


    // First 9 photographs displayed

    const initialVisibleCount = 9;


    // Additional images per Load More click

    const loadIncrement = 6;


    let visibleCount = initialVisibleCount;


    let filteredGallery = [...galleryItems];


    let activeImageIndex = 0;


    // Reduced motion accessibility

    const reducedMotion = window.matchMedia(

        "(prefers-reduced-motion: reduce)"

    ).matches;



    // ======================================================
    // 06. IMAGE SOURCE FUNCTION
    // ======================================================

    function getImageSource(item) {

        return (

            galleryUseLocalImages

                ? galleryLocalPath

                : galleryRemotePath

        ) + item.image;

    }



    // Update total photograph count

    if (galleryTotal) {

        galleryTotal.textContent = galleryItems.length;

    }



    // ======================================================
    // 07. CREATE GALLERY CARD
    // ======================================================

    function createGalleryCard(item, index) {


        // Main article

        const card = document.createElement("article");

        card.className = "gallery-card";


        if (!reducedMotion) {

            card.style.animationDelay =

                Math.min(index * 45, 300) + "ms";

        }



        // ==================================================
        // IMAGE BUTTON
        // ==================================================

        const imageButton = document.createElement("button");

        imageButton.type = "button";

        imageButton.className = "gallery-card-image";

        imageButton.setAttribute(

            "aria-label",

            "View photograph: " + item.title

        );



        // Create actual photograph

        const image = document.createElement("img");

        image.alt = item.title;

        image.loading = "lazy";

        image.decoding = "async";



        // Fallback if original photograph cannot load

        const fallback = document.createElement("div");

        fallback.className = "gallery-image-fallback";

        fallback.hidden = true;


        const fallbackIcon = document.createElement("i");

        fallbackIcon.className = "bi bi-image";

        fallbackIcon.setAttribute("aria-hidden", "true");


        const fallbackText = document.createElement("span");

        fallbackText.textContent =

            "Photograph temporarily unavailable";


        fallback.append(fallbackIcon, fallbackText);



        // Image loading error handling

        image.addEventListener("error", function () {

            image.hidden = true;

            fallback.hidden = false;

        });



        // Image overlay

        const overlay = document.createElement("span");

        overlay.className = "gallery-image-overlay";

        overlay.setAttribute("aria-hidden", "true");



        // Expand icon

        const expand = document.createElement("span");

        expand.className = "gallery-expand-icon";


        const expandIcon = document.createElement("i");

        expandIcon.className = "bi bi-arrows-angle-expand";

        expandIcon.setAttribute("aria-hidden", "true");


        expand.appendChild(expandIcon);



        // Assemble image section

        imageButton.append(

            image,

            fallback,

            overlay,

            expand

        );



        imageButton.addEventListener("click", function () {

            openLightbox(item.id, imageButton);

        });



        // ==================================================
        // CARD TEXT CONTENT
        // ==================================================

        const content = document.createElement("div");

        content.className = "gallery-card-content";



        // Category label

        const category = document.createElement("span");

        category.className = "gallery-card-category";

        category.textContent =

            galleryCategories[item.category];



        // Card title

        const title = document.createElement("h2");

        title.className = "gallery-card-title";

        title.textContent = item.title;



        // Card description

        const description = document.createElement("p");

        description.className = "gallery-card-description";

        description.textContent = item.description;



        // Card bottom row

        const bottom = document.createElement("div");

        bottom.className = "gallery-card-bottom";



        // Photograph number

        const number = document.createElement("span");

        number.className = "gallery-card-index";

        number.textContent =

            "PHOTO " + String(item.id).padStart(2, "0");



        // View image link

        const view = document.createElement("button");

        view.className = "gallery-card-link";

        view.type = "button";

        view.textContent = "View photograph";


        const viewIcon = document.createElement("i");

        viewIcon.className = "bi bi-arrow-up-right";

        viewIcon.setAttribute("aria-hidden", "true");


        view.appendChild(viewIcon);



        view.addEventListener("click", function () {

            openLightbox(item.id, view);

        });



        bottom.append(number, view);


        content.append(

            category,

            title,

            description,

            bottom

        );



        // Assemble complete gallery card

        card.append(imageButton, content);



        // Start image loading after event listeners are set

        image.src = getImageSource(item);


        return card;

    }



    // ======================================================
    // 08. FILTER GALLERY IMAGES
    // ======================================================

    function updateFilteredGallery() {


        if (activeCategory === "all") {

            filteredGallery = [...galleryItems];

        } else {

            filteredGallery = galleryItems.filter(

                function (item) {

                    return item.category === activeCategory;

                }

            );

        }

    }



    // ======================================================
    // 09. RENDER GALLERY
    // ======================================================

    function renderGallery() {


        updateFilteredGallery();


        const visibleItems = filteredGallery.slice(

            0,

            visibleCount

        );


        galleryGrid.replaceChildren();


        const fragment = document.createDocumentFragment();


        visibleItems.forEach(function (item, index) {

            fragment.appendChild(

                createGalleryCard(item, index)

            );

        });


        galleryGrid.appendChild(fragment);



        // Update photograph count

        if (galleryResults) {

            galleryResults.textContent =

                "Showing " +

                visibleItems.length +

                " of " +

                filteredGallery.length +

                " photographs";

        }



        // Update load more button

        if (loadMoreButton) {

            loadMoreButton.hidden =

                visibleCount >= filteredGallery.length;

        }

    }



    // ======================================================
    // 10. CATEGORY FILTER BUTTONS
    // ======================================================

    filterButtons.forEach(function (button) {


        button.addEventListener("click", function () {


            // Remove active class

            filterButtons.forEach(function (item) {

                item.classList.remove("active");

                item.setAttribute("aria-pressed", "false");

            });



            // Activate selected category

            button.classList.add("active");

            button.setAttribute("aria-pressed", "true");



            // Update gallery category

            activeCategory = button.dataset.filter;



            // Reset visible photograph count

            visibleCount = initialVisibleCount;



            // Display selected category

            renderGallery();

        });

    });



    // ======================================================
    // 11. LOAD MORE PHOTOGRAPHS
    // ======================================================

    if (loadMoreButton) {


        loadMoreButton.addEventListener("click", function () {


            const previousVisibleCount = visibleCount;


            visibleCount = Math.min(

                visibleCount + loadIncrement,

                filteredGallery.length

            );



            // Append new cards without reloading existing cards

            const nextItems = filteredGallery.slice(

                previousVisibleCount,

                visibleCount

            );


            const fragment = document.createDocumentFragment();


            nextItems.forEach(function (item, index) {

                fragment.appendChild(

                    createGalleryCard(item, index)

                );

            });


            galleryGrid.appendChild(fragment);



            // Update results

            galleryResults.textContent =

                "Showing " +

                visibleCount +

                " of " +

                filteredGallery.length +

                " photographs";



            // Hide button when all images are visible

            if (visibleCount >= filteredGallery.length) {

                loadMoreButton.hidden = true;

                const firstNewCard =

                    galleryGrid.children[previousVisibleCount];

                if (firstNewCard) {

                    firstNewCard

                        .querySelector("button")

                        ?.focus();

                }

            }

        });

    }



    // ======================================================
    // 12. GRID / LARGE VIEW CONTROLS
    // ======================================================

    viewButtons.forEach(function (button) {


        button.addEventListener("click", function () {


            viewButtons.forEach(function (item) {

                item.classList.remove("active");

                item.setAttribute("aria-pressed", "false");

            });



            button.classList.add("active");

            button.setAttribute("aria-pressed", "true");



            // Switch between three and two columns

            galleryGrid.classList.toggle(

                "gallery-large-view",

                button.dataset.view === "large"

            );

        });

    });



    // ======================================================
    // 13. FULL SCREEN IMAGE LIGHTBOX
    // ======================================================

    const lightboxElement =

        document.getElementById("galleryLightbox");


    const lightboxImage =

        document.getElementById("galleryLightboxImage");


    const lightboxTitle =

        document.getElementById("galleryLightboxTitle");


    const lightboxCategory =

        document.getElementById("galleryLightboxCategory");


    const lightboxDescription =

        document.getElementById("galleryLightboxDescription");


    const lightboxCounter =

        document.getElementById("galleryLightboxCounter");


    const lightboxOriginal =

        document.getElementById("galleryOriginalImage");


    const lightboxError =

        document.getElementById("galleryLightboxError");


    const previousButton =

        document.getElementById("galleryPrev");


    const nextButton =

        document.getElementById("galleryNext");



    let lastGalleryTrigger = null;


    let imageRequest = 0;


    let lightbox = null;



    if (

        lightboxElement &&

        typeof bootstrap !== "undefined"

    ) {

        lightbox = bootstrap.Modal.getOrCreateInstance(

            lightboxElement,

            {
                keyboard: true,
                focus: true
            }

        );

    }



    // ======================================================
    // 14. OPEN SELECTED PHOTOGRAPH
    // ======================================================

    function openLightbox(itemId, trigger) {


        const imageIndex = filteredGallery.findIndex(

            function (item) {

                return item.id === itemId;

            }

        );


        if (imageIndex === -1) return;



        // Fallback when Bootstrap fails to load

        if (!lightbox) {

            window.open(

                getImageSource(filteredGallery[imageIndex]),

                "_blank",

                "noopener,noreferrer"

            );

            return;

        }



        lastGalleryTrigger = trigger;


        activeImageIndex = imageIndex;


        updateLightbox();


        lightbox.show();

    }



    // ======================================================
    // 15. UPDATE LIGHTBOX CONTENT
    // ======================================================

    function updateLightbox() {


        const item = filteredGallery[activeImageIndex];


        if (!item) return;


        const request = ++imageRequest;



        // Update title and description

        lightboxTitle.textContent = item.title;


        lightboxCategory.textContent =

            galleryCategories[item.category];


        lightboxDescription.textContent =

            item.description;



        // Update photograph counter

        lightboxCounter.textContent =

            String(activeImageIndex + 1).padStart(2, "0") +

            " / " +

            String(filteredGallery.length).padStart(2, "0");



        // Update link to original photograph

        lightboxOriginal.href = getImageSource(item);



        // Disable arrows if category has only one image

        previousButton.disabled =

            filteredGallery.length <= 1;


        nextButton.disabled =

            filteredGallery.length <= 1;


        previousButton.hidden =

            filteredGallery.length <= 1;


        nextButton.hidden =

            filteredGallery.length <= 1;



        // Prepare new photograph

        lightboxImage.hidden = true;

        lightboxError.hidden = true;


        lightboxImage.alt = item.title;



        // Preload image to avoid flickering

        const fullImage = new Image();



        fullImage.onload = function () {


            if (request !== imageRequest) return;


            lightboxImage.src = fullImage.src;

            lightboxImage.hidden = false;

        };



        fullImage.onerror = function () {


            if (request !== imageRequest) return;


            lightboxImage.hidden = true;

            lightboxError.hidden = false;

        };



        fullImage.src = getImageSource(item);

    }



    // ======================================================
    // 16. PREVIOUS / NEXT PHOTOGRAPHS
    // ======================================================

    function navigateLightbox(direction) {


        if (filteredGallery.length <= 1) return;


        activeImageIndex = (

            activeImageIndex +

            direction +

            filteredGallery.length

        ) % filteredGallery.length;


        updateLightbox();

    }



    if (previousButton) {

        previousButton.addEventListener("click", function () {

            navigateLightbox(-1);

        });

    }



    if (nextButton) {

        nextButton.addEventListener("click", function () {

            navigateLightbox(1);

        });

    }



    // ======================================================
    // 17. KEYBOARD IMAGE NAVIGATION
    // ======================================================

    document.addEventListener("keydown", function (event) {


        if (

            !lightboxElement ||

            !lightboxElement.classList.contains("show")

        ) return;



        if (event.key === "ArrowLeft") {

            event.preventDefault();

            navigateLightbox(-1);

        }



        if (event.key === "ArrowRight") {

            event.preventDefault();

            navigateLightbox(1);

        }

    });



    // ======================================================
    // 18. MOBILE SWIPE NAVIGATION
    // ======================================================

    const swipeArea = document.querySelector(

        ".gallery-lightbox-image-wrap"

    );


    let touchStartX = 0;

    let touchStartY = 0;



    if (swipeArea) {


        swipeArea.addEventListener(

            "touchstart",

            function (event) {

                touchStartX = event.changedTouches[0].clientX;

                touchStartY = event.changedTouches[0].clientY;

            },

            {
                passive: true
            }

        );



        swipeArea.addEventListener(

            "touchend",

            function (event) {


                const distanceX =

                    event.changedTouches[0].clientX -

                    touchStartX;


                const distanceY =

                    event.changedTouches[0].clientY -

                    touchStartY;



                if (

                    Math.abs(distanceX) > 60 &&

                    Math.abs(distanceX) > Math.abs(distanceY)

                ) {

                    navigateLightbox(

                        distanceX < 0 ? 1 : -1

                    );

                }

            },

            {
                passive: true
            }

        );

    }



    // ======================================================
    // 19. LIGHTBOX CLOSE AND FOCUS RESTORATION
    // ======================================================

    if (lightboxElement) {


        lightboxElement.addEventListener(

            "hidden.bs.modal",

            function () {


                // Cancel pending image requests

                imageRequest++;



                // Return keyboard focus to selected photograph

                if (lastGalleryTrigger) {

                    lastGalleryTrigger.focus();

                }

            }

        );

    }



    // ======================================================
    // 20. RESPONSIVE MOBILE NAVIGATION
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
    // 21. INITIAL GALLERY RENDER
    // ======================================================

    renderGallery();


});


// ==========================================================
// END OF THE SPATIO GALLERY JAVASCRIPT
// ==========================================================
