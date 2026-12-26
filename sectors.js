
// ==========================================================
// THE SPATIO
// SECTORS PAGE JAVASCRIPT
// ==========================================================


// ==========================================================
// 01. IMAGE SETTINGS
// ==========================================================

const sectorImageFolder = "assets/sectors/";


// Local photographs are loaded first.
// Temporary online photographs are used if local
// photographs have not been added yet.


// ==========================================================
// 02. SECTOR DATA
// ==========================================================

const spatioSectors = [


    // ======================================================
    // SECTOR 01 — GEODESY AND GEODIGITAL
    // ======================================================

    {

        id: "geodesy",

        number: "01",

        title: "Geodesy and Geodigital",

        shortTitle: "Geodesy & Geodigital",

        category: "Precision and Positioning",

        icon: "bi-globe2",

        image: "geodesy.webp",

        fallbackImage:
            "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1800&q=90",

        description:
            "Geodesy and Geodigital solutions establish the spatial foundation for accurate mapping, engineering design and infrastructure development. By integrating advanced positioning technologies, geodetic reference systems and digital surveying methods, we support precise and reliable spatial information across complex environments.",

        capabilities: [

            "GNSS",

            "Geodetic Networks",

            "Digital Surveying",

            "3D Mapping"

        ],

        details: [

            "Establishment and adjustment of geodetic control networks.",

            "GNSS-based static and real-time positioning surveys.",

            "Coordinate reference systems and datum transformations.",

            "Topographic surveys and digital terrain modelling.",

            "UAV photogrammetry and terrestrial laser scanning.",

            "Deformation monitoring and precision engineering surveys."

        ]

    },


    // ======================================================
    // SECTOR 02 — GEOSPATIAL INTELLIGENCE & AI
    // ======================================================

    {

        id: "geospatial-ai",

        number: "02",

        title: "Geospatial Intelligence & AI",

        shortTitle: "Geospatial Intelligence & AI",

        category: "Digital Intelligence",

        icon: "bi-cpu",

        image: "geospatial-ai.webp",

        fallbackImage:
            "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1800&q=90",

        description:
            "Geospatial Intelligence and Artificial Intelligence bring together spatial data, satellite observations, machine learning and advanced analytics to transform complex information into meaningful insights. Our approach focuses on digital innovation, intelligent automation and evidence-based decision-making.",

        capabilities: [

            "GIS & Remote Sensing",

            "Artificial Intelligence",

            "Machine Learning",

            "Spatial Analytics"

        ],

        details: [

            "Satellite imagery processing and remote sensing analysis.",

            "Machine learning and deep learning for spatial applications.",

            "Automated feature extraction and image classification.",

            "Spatial prediction and intelligent decision-support systems.",

            "Enterprise GIS, spatial databases and web-based dashboards.",

            "Digital twins and automated geospatial workflows."

        ]

    },


    // ======================================================
    // SECTOR 03 — LANDTECH AND CADASTRE
    // ======================================================

    {

        id: "landtech",

        number: "03",

        title: "Landtech and Cadastre",

        shortTitle: "Landtech & Cadastre",

        category: "Digital Land Systems",

        icon: "bi-map",

        image: "landtech.webp",

        fallbackImage:
            "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1800&q=90",

        description:
            "Landtech and Cadastre solutions connect accurate land information with modern digital technologies. Through cadastral surveys, geospatial databases and integrated land management systems, we support efficient property administration, transparent land information and informed urban development.",

        capabilities: [

            "Cadastral Mapping",

            "Land Administration",

            "Parcel Databases",

            "Urban GIS"

        ],

        details: [

            "Cadastral and land parcel mapping.",

            "Land record digitization and spatial database development.",

            "Property boundary surveys and spatial verification.",

            "Land information and digital property management systems.",

            "Land-use mapping and urban planning support.",

            "Spatial data quality assurance and topology validation."

        ]

    },


    // ======================================================
    // SECTOR 04 — INFRASTRUCTURE
    // ======================================================

    {

        id: "infrastructure",

        number: "04",

        title: "Infrastructure",

        shortTitle: "Infrastructure",

        category: "Engineering the Built Environment",

        icon: "bi-buildings",

        image: "infrastructure.webp",

        fallbackImage:
            "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1800&q=90",

        description:
            "Our infrastructure sector integrates engineering knowledge with reliable spatial information to support the planning, development and management of essential infrastructure. From transportation corridors to water resources and urban utilities, our technical approach connects field data with practical engineering requirements.",

        capabilities: [

            "Transportation",

            "Hydropower",

            "Water Resources",

            "Urban Infrastructure"

        ],

        details: [

            "Road, railway and transportation corridor mapping.",

            "Engineering surveys for dams and hydropower projects.",

            "Water supply, drainage and irrigation infrastructure mapping.",

            "Route alignment and terrain-based engineering studies.",

            "Infrastructure asset inventories and digital mapping.",

            "Construction monitoring and engineering documentation."

        ]

    },


    // ======================================================
    // SECTOR 05 — GEOTECHNICS
    // ======================================================

    {

        id: "geotechnics",

        number: "05",

        title: "Geotechnics",

        shortTitle: "Geotechnics",

        category: "Understanding the Ground",

        icon: "bi-layers",

        image: "geotechnics.webp",

        fallbackImage:
            "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1800&q=90",

        description:
            "Geotechnics focuses on understanding ground conditions and their implications for engineering development. By combining field investigations, geological assessments, spatial information and engineering analysis, this sector supports informed decisions for safe and effective infrastructure planning.",

        capabilities: [

            "Soil Investigation",

            "Engineering Geology",

            "Ground Modelling",

            "Slope Assessment"

        ],

        details: [

            "Geotechnical site investigations and borehole documentation.",

            "Engineering geological mapping and interpretation.",

            "Soil and rock characterization.",

            "Slope stability and geohazard assessment support.",

            "Spatial integration of geological and subsurface information.",

            "Geotechnical information management for engineering projects."

        ]

    },


    // ======================================================
    // SECTOR 06 — ENVIRONMENT & CLIMATE
    // ======================================================

    {

        id: "environment-climate",

        number: "06",

        title: "Environment & Climate",

        shortTitle: "Environment & Climate",

        category: "A Sustainable Future",

        icon: "bi-tree",

        image: "environment.webp",

        fallbackImage:
            "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=1800&q=90",

        description:
            "Environment and Climate solutions use geospatial technologies, earth observation and environmental analysis to understand changing landscapes, natural resources and climate-related risks. Our approach supports sustainable development, environmental monitoring and resilient planning.",

        capabilities: [

            "Climate Analytics",

            "Environmental Monitoring",

            "Disaster Risk",

            "Natural Resources"

        ],

        details: [

            "Land-use and land-cover change assessment.",

            "Environmental monitoring using satellite observations.",

            "Climate data analysis and spatial risk assessment.",

            "Flood, landslide and other natural hazard mapping.",

            "Watershed and natural resource assessment.",

            "Environmental baseline mapping and sustainability studies."

        ]

    },


    // ======================================================
    // SECTOR 07 — TRAINING
    // ======================================================

    {

        id: "training",

        number: "07",

        title: "Training",

        shortTitle: "Training",

        category: "Developing Future Expertise",

        icon: "bi-mortarboard",

        image: "training.webp",

        fallbackImage:
            "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1800&q=90",

        description:
            "Our training sector promotes professional development through practical learning, technical knowledge sharing and capacity building. By connecting industry experience with emerging technologies, we aim to strengthen skills in geospatial engineering, digital mapping and multidisciplinary technical applications.",

        capabilities: [

            "GIS Training",

            "Surveying",

            "Remote Sensing",

            "Professional Development"

        ],

        details: [

            "GIS and spatial database training.",

            "Remote sensing and satellite imagery processing.",

            "GNSS and modern surveying workflows.",

            "UAV photogrammetry and digital mapping techniques.",

            "Spatial analysis, automation and artificial intelligence.",

            "Customized technical workshops and institutional capacity building."

        ]

    }

];


// ==========================================================
// 03. INITIALIZE SECTORS PAGE
// ==========================================================

document.addEventListener("DOMContentLoaded", function () {


    const sectorList = document.getElementById(

        "sectorList"

    );


    const sectorNavigation = document.getElementById(

        "sectorNavigation"

    );


    const reducedMotion = window.matchMedia(

        "(prefers-reduced-motion: reduce)"

    ).matches;


    if (!sectorList || !sectorNavigation) {

        return;

    }


    // ======================================================
    // 04. HERO LOCAL IMAGE SUPPORT
    // ======================================================

    const heroImage = document.getElementById(

        "sectorsHeroImage"

    );


    if (heroImage) {

        const localHero = new Image();


        localHero.onload = function () {

            heroImage.src = localHero.src;

            heroImage.alt =
                "THE SPATIO multidisciplinary engineering sectors";

        };


        localHero.src =

            sectorImageFolder + "sectors-hero.webp";

    }


    // ======================================================
    // 05. CREATE QUICK SECTOR NAVIGATION
    // ======================================================

    function createSectorNavigation(sector) {

        const link = document.createElement("a");

        link.className = "sectors-nav-link";

        link.href = "#" + sector.id;

        link.dataset.sector = sector.id;


        const icon = document.createElement("i");

        icon.className = "bi " + sector.icon;

        icon.setAttribute("aria-hidden", "true");


        const title = document.createElement("span");

        title.textContent = sector.shortTitle;


        link.append(icon, title);


        return link;

    }


    // ======================================================
    // 06. CREATE INDIVIDUAL SECTOR SECTION
    // ======================================================

    function createSectorSection(sector, index) {


        const article = document.createElement("article");

        article.id = sector.id;

        article.className =

            "sector-item sector-reveal";


        // Alternate image and text positions

        if (index % 2 !== 0) {

            article.classList.add("sector-reverse");

        }


        // ==================================================
        // IMAGE SECTION
        // ==================================================

        const visual = document.createElement("div");

        visual.className = "sector-visual";


        const outline = document.createElement("div");

        outline.className = "sector-image-outline";

        outline.setAttribute("aria-hidden", "true");


        const imageWrap = document.createElement("div");

        imageWrap.className = "sector-image-wrap";


        const image = document.createElement("img");

        image.alt = sector.title + " — sector illustration";

        image.loading = "lazy";

        image.decoding = "async";


        // Missing image placeholder

        const fallback = document.createElement("div");

        fallback.className = "sector-image-fallback";

        fallback.hidden = true;


        const fallbackIcon = document.createElement("i");

        fallbackIcon.className = "bi " + sector.icon;


        const fallbackText = document.createElement("span");

        fallbackText.textContent = sector.title;


        fallback.append(

            fallbackIcon,

            fallbackText

        );


        // Try local image first.
        // If unavailable, load temporary external image.

        let fallbackAttempted = false;


        image.addEventListener("error", function () {

            if (!fallbackAttempted) {

                fallbackAttempted = true;

                image.src = sector.fallbackImage;

            } else {

                image.hidden = true;

                fallback.hidden = false;

            }

        });


        imageWrap.append(

            image,

            fallback

        );


        // Decorative dot pattern

        const dots = document.createElement("div");

        dots.className = "sector-dot-pattern";

        dots.setAttribute("aria-hidden", "true");


        // Sector number badge

        const imageNumber = document.createElement("div");

        imageNumber.className = "sector-image-number";


        const numberLabel = document.createElement("span");

        numberLabel.textContent = "SECTOR";


        const number = document.createElement("strong");

        number.textContent = sector.number;


        imageNumber.append(

            numberLabel,

            number

        );


        visual.append(

            outline,

            imageWrap,

            dots,

            imageNumber

        );


        // Start image loading

        image.src =

            sectorImageFolder + sector.image;


        // ==================================================
        // TEXT CONTENT
        // ==================================================

        const content = document.createElement("div");

        content.className = "sector-content";


        const category = document.createElement("span");

        category.className = "sector-category";

        category.textContent =

            sector.number + " — " + sector.category;


        const title = document.createElement("h2");

        title.className = "sector-title";

        title.textContent = sector.title;


        const description = document.createElement("p");

        description.className = "sector-description";

        description.textContent = sector.description;


        // ==================================================
        // KEY CAPABILITIES
        // ==================================================

        const capabilities = document.createElement("div");

        capabilities.className = "sector-capabilities";


        sector.capabilities.forEach(function (capability) {

            const item = document.createElement("span");

            item.className = "sector-capability";


            const icon = document.createElement("i");

            icon.className = "bi bi-check2";

            icon.setAttribute("aria-hidden", "true");


            const text = document.createElement("span");

            text.textContent = capability;


            item.append(icon, text);

            capabilities.appendChild(item);

        });


        // ==================================================
        // EXPANDABLE TECHNICAL DETAILS
        // ==================================================

        const details = document.createElement("details");

        details.className = "sector-details";


        const summary = document.createElement("summary");


        const summaryText = document.createElement("span");

        summaryText.textContent = "Explore our capabilities";


        const summaryIcon = document.createElement("i");

        summaryIcon.className = "bi bi-plus-lg";

        summaryIcon.setAttribute("aria-hidden", "true");


        summary.append(

            summaryText,

            summaryIcon

        );


        const detailsContent = document.createElement("div");

        detailsContent.className = "sector-details-content";


        const list = document.createElement("ul");


        sector.details.forEach(function (detail) {

            const item = document.createElement("li");


            const icon = document.createElement("i");

            icon.className = "bi bi-check2-circle";

            icon.setAttribute("aria-hidden", "true");


            const text = document.createElement("span");

            text.textContent = detail;


            item.append(icon, text);

            list.appendChild(item);

        });


        detailsContent.appendChild(list);

        details.append(summary, detailsContent);


        // Update expandable section text

        details.addEventListener("toggle", function () {

            summaryText.textContent = details.open

                ? "Hide sector capabilities"

                : "Explore our capabilities";

        });


        // ==================================================
        // CONTACT / ENQUIRY BUTTON
        // ==================================================

        const enquiry = document.createElement("a");

        enquiry.className = "sector-enquiry-link";

        enquiry.href = "contact.html#enquiry";


        const enquiryText = document.createElement("span");

        enquiryText.textContent = "Discuss your requirements";


        const enquiryIcon = document.createElement("i");

        enquiryIcon.className = "bi bi-arrow-up-right";

        enquiryIcon.setAttribute("aria-hidden", "true");


        enquiry.append(enquiryText, enquiryIcon);


        // ==================================================
        // ASSEMBLE COMPLETE SECTION
        // ==================================================

        content.append(

            category,

            title,

            description,

            capabilities,

            details,

            enquiry

        );


        article.append(

            visual,

            content

        );


        return article;

    }


    // ======================================================
    // 07. RENDER ALL SEVEN SECTORS
    // ======================================================

    const navigationFragment =

        document.createDocumentFragment();


    const sectorFragment =

        document.createDocumentFragment();


    spatioSectors.forEach(function (sector, index) {

        navigationFragment.appendChild(

            createSectorNavigation(sector)

        );


        sectorFragment.appendChild(

            createSectorSection(sector, index)

        );

    });


    sectorNavigation.appendChild(

        navigationFragment

    );


    sectorList.appendChild(

        sectorFragment

    );


    // ======================================================
    // 08. QUICK NAVIGATION ACTIVE STATE
    // ======================================================

    const navigationItems = document.querySelectorAll(

        ".sectors-nav-link"

    );


    function setActiveSector(sectorId) {

        navigationItems.forEach(function (link) {

            const active =

                link.dataset.sector === sectorId;


            link.classList.toggle(

                "active",

                active

            );


            if (active) {

                link.setAttribute(

                    "aria-current",

                    "location"

                );

            } else {

                link.removeAttribute(

                    "aria-current"

                );

            }

        });

    }


    navigationItems.forEach(function (link) {

        link.addEventListener("click", function () {

            setActiveSector(

                link.dataset.sector

            );

        });

    });


    // ======================================================
    // 09. SCROLL-BASED SECTOR HIGHLIGHTING
    // ======================================================

    if ("IntersectionObserver" in window) {

        const sectionObserver =

            new IntersectionObserver(

                function (entries) {

                    entries.forEach(function (entry) {

                        if (entry.isIntersecting) {

                            setActiveSector(

                                entry.target.id

                            );

                        }

                    });

                },

                {

                    rootMargin: "-20% 0px -45% 0px",

                    threshold: 0

                }

            );


        document.querySelectorAll(

            ".sector-item"

        ).forEach(function (section) {

            sectionObserver.observe(section);

        });

    }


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

                            "sector-pending"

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


        document.querySelectorAll(

            ".sector-reveal"

        ).forEach(function (element) {

            element.classList.add(

                "sector-pending"

            );


            revealObserver.observe(element);

        });

    }


    // ======================================================
    // 11. MOBILE NAVIGATION
    // ======================================================

    const mainNavigation =

        document.getElementById("nav");


    document.querySelectorAll("#nav a")

        .forEach(function (link) {

            link.addEventListener("click", function () {

                if (

                    mainNavigation &&

                    mainNavigation.classList.contains("show") &&

                    typeof bootstrap !== "undefined"

                ) {

                    const collapse =

                        bootstrap.Collapse.getOrCreateInstance(

                            mainNavigation,

                            {

                                toggle: false

                            }

                        );


                    collapse.hide();

                }

            });

        });


    // ======================================================
    // 12. SUPPORT DIRECT SECTOR LINKS
    // ======================================================

    if (window.location.hash) {

        const targetId = window.location.hash.slice(1);

        const target = document.getElementById(targetId);


        if (target && target.classList.contains("sector-item")) {

            setActiveSector(targetId);

            target.classList.remove("sector-pending");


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
// END OF THE SPATIO SECTORS JAVASCRIPT
// ==========================================================
