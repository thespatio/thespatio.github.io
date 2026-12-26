
// ==========================================================
// THE SPATIO
// DIVISIONS PAGE JAVASCRIPT
// ==========================================================


document.addEventListener("DOMContentLoaded", function () {


    // ======================================================
    // 01. REDUCED MOTION PREFERENCE
    // ======================================================

    const reducedMotion = window.matchMedia(

        "(prefers-reduced-motion: reduce)"

    ).matches;



    // ======================================================
    // 02. DIVISION IMAGE LOADING AND FALLBACKS
    // ======================================================

    const divisionImages = document.querySelectorAll(

        ".divisions-page .division-image"

    );


    divisionImages.forEach(function (image) {


        const placeholder = image.parentElement.querySelector(

            ".division-image-placeholder"

        );


        let fallbackAttempted = false;


        // Display image after successful loading

        function showImage() {

            image.hidden = false;


            if (placeholder) {

                placeholder.hidden = true;

            }

        }


        // Handle missing or unavailable image

        function handleImageError() {


            const fallbackSource = image.dataset.fallback;


            // Try the bundled local Divisions image

            if (!fallbackAttempted && fallbackSource) {

                fallbackAttempted = true;

                image.src = fallbackSource;

                return;

            }


            // Display the technical icon placeholder

            image.hidden = true;


            if (placeholder) {

                placeholder.hidden = false;

            }

        }


        image.addEventListener(

            "load",

            showImage

        );


        image.addEventListener(

            "error",

            handleImageError

        );


        // Handle cached or previously loaded images

        if (image.complete) {

            if (image.naturalWidth > 0) {

                showImage();

            } else {

                handleImageError();

            }

        }

    });



    // ======================================================
    // 03. EXPANDABLE DIVISION DETAILS
    // ======================================================

    const divisionDetails = document.querySelectorAll(

        ".divisions-page .division-details"

    );


    divisionDetails.forEach(function (details) {


        const summaryText = details.querySelector(

            ".division-summary-text"

        );


        details.addEventListener("toggle", function () {


            if (!summaryText) return;


            if (details.open) {

                summaryText.textContent =

                    "Close division details";

            } else {

                summaryText.textContent =

                    "Explore division";

            }

        });

    });



    // ======================================================
    // 04. SCROLL REVEAL ANIMATIONS
    // ======================================================

    const revealElements = document.querySelectorAll(

        ".divisions-page .division-reveal"

    );


    if (

        "IntersectionObserver" in window &&

        !reducedMotion

    ) {


        const revealObserver = new IntersectionObserver(

            function (entries) {


                entries.forEach(function (entry) {


                    if (entry.isIntersecting) {


                        entry.target.classList.remove(

                            "division-pending"

                        );


                        revealObserver.unobserve(

                            entry.target

                        );

                    }

                });

            },

            {

                threshold: 0.05

            }

        );


        revealElements.forEach(function (element) {


            // Do not hide elements already visible on screen

            const position = element.getBoundingClientRect();


            if (position.top > window.innerHeight) {

                element.classList.add(

                    "division-pending"

                );


                revealObserver.observe(element);

            }

        });

    }



    // ======================================================
    // 05. RESPONSIVE MOBILE NAVIGATION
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



    // ======================================================
    // 06. DIRECT DIVISION SECTION LINKS
    // ======================================================

    function openLinkedDivision() {


        if (!window.location.hash) return;


        let targetId;


        try {

            targetId = decodeURIComponent(

                window.location.hash.slice(1)

            );

        } catch (error) {

            return;

        }


        const target = document.getElementById(

            targetId

        );


        if (

            target &&

            target.classList.contains("division-card")

        ) {


            target.classList.remove(

                "division-pending"

            );


            const details = target.querySelector(

                ".division-details"

            );


            if (details) {

                details.open = true;

            }


            requestAnimationFrame(function () {


                target.scrollIntoView({

                    behavior: "auto",

                    block: "start"

                });

            });

        }

    }


    // Open division when page loads with a section ID

    openLinkedDivision();


    // Open division when URL hash changes

    window.addEventListener(

        "hashchange",

        openLinkedDivision

    );



    // ======================================================
    // 07. SMOOTH SCROLL FOR HERO BUTTON
    // ======================================================

    const exploreButton = document.querySelector(

        '.divisions-page a[href="#division-collection"]'

    );


    if (exploreButton) {


        exploreButton.addEventListener(

            "click",

            function (event) {


                const collection = document.getElementById(

                    "division-collection"

                );


                if (!collection) return;


                event.preventDefault();


                collection.scrollIntoView({

                    behavior: reducedMotion ? "auto" : "smooth",

                    block: "start"

                });


                history.replaceState(

                    null,

                    "",

                    "#division-collection"

                );

            }

        );

    }



});


// ==========================================================
// END OF THE SPATIO DIVISIONS JAVASCRIPT
// ==========================================================
