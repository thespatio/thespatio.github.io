
// ======================================================
// THE SPATIO WEBSITE
// Main JavaScript File
// ======================================================


// ======================================================
// 01. HERO SLIDER DATA
// ======================================================

const slides = [

    {
        kicker: '',

        title: 'From Geospatial Intelligence<br>to Engineering Solutions',

        text: 'Geospatial • Engineering • Geotechnics',

        image: 'assets/spatio-building-slider.webp',

        variant: 'building'
    },

    {
        kicker: 'Geospatial Intelligence & GIS',

        title: 'Spatial data.<br>Intelligent decisions.',

        text: 'Turning geospatial information into meaningful insights for planning, governance and digital transformation.',

        image: 'assets/spatio-gis-slider.webp',

        variant: 'geospatial'
    },

    {
        kicker: 'Geodesy & Precision Surveying',

        title: 'Precision today.<br>Possibilities tomorrow.',

        text: 'Reliable geodetic networks, GNSS positioning and engineering surveys for complex projects.',

        image: 'assets/spatio-geodesy-slider.webp',

        variant: 'geospatial'
    },

    {
        kicker: 'UAV Mapping & Photogrammetry',

        title: 'Mapping from<br>a new perspective.',

        text: 'High-resolution aerial mapping and photogrammetry for accurate, actionable spatial information.',

        image: 'assets/spatio-uav-slider.webp',

        variant: 'geospatial'
    },

    {
        kicker: 'LiDAR & 3D Reality Capture',

        title: 'Physical reality.<br>Digital intelligence.',

        text: 'Detailed point clouds and 3D spatial models for infrastructure, engineering and asset management.',

        image: 'assets/spatio-lidar-slider.webp',

        variant: 'geospatial'
    },

    {
        kicker: 'Hydrology & Environmental Engineering',

        title: 'Engineering a<br>sustainable future.',

        text: 'Spatial analysis and engineering insight for water resources, terrain and environmental planning.',

        image: 'assets/spatio-hydrology-slider.webp',

        variant: 'geospatial'
    }

];


// ======================================================
// 02. SERVICES DATA
// ======================================================

const services = [

    {
        name: 'Geospatial Engineering',
        slug: 'geospatial-engineering',

        image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80',

        text: 'Spatial analysis, mapping and terrain information to support engineering and planning.'
    },

    {
        name: 'UAV Drone & Survey Mapping',
        slug: 'uav-mapping',

        image: 'https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=1200&q=80',

        text: 'Aerial data acquisition, photogrammetry and high-resolution mapping.'
    },

    {
        name: 'LiDAR Engineering',
        slug: 'lidar-engineering',

        image: 'https://images.unsplash.com/photo-1513828583688-c52646db42da?auto=format&fit=crop&w=1200&q=80',

        text: 'Point-cloud acquisition and processing for detailed three-dimensional spatial information.'
    },

    {
        name: 'Dam, Hydropower & Irrigation System',
        slug: 'dam-hydropower',

        image: 'https://images.unsplash.com/photo-1545239351-1141bd82e8a6?auto=format&fit=crop&w=1200&q=80',

        text: 'Spatial and engineering information for water infrastructure and hydropower projects.'
    },

    {
        name: 'Road & Transportation',
        slug: 'road-transportation',

        image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80',

        text: 'Survey and spatial analysis for transport corridors and infrastructure planning.'
    },

    {
        name: 'GIS Services & Application Development',
        slug: 'gis-development',

        image: 'https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=1200&q=80',

        text: 'Spatial databases, interactive maps and digital applications for informed decisions.'
    }

];


// ======================================================
// 03. INITIALIZE WEBSITE
// ======================================================

document.addEventListener('DOMContentLoaded', function () {

    const slidesEl = document.querySelector('#slides');

    const servicesGridEl = document.querySelector('#servicesGrid');

    const serviceMenuEl = document.querySelector('#serviceMenu');

    const modalEl = document.querySelector('#serviceModal');

    const heroCarouselEl = document.querySelector('#heroCarousel');


// ======================================================
// 04. GENERATE HERO SLIDER
// ======================================================

    if (slidesEl) {

        slidesEl.innerHTML = slides.map((slide, i) => `

            <div class="carousel-item ${i === 0 ? 'active' : ''}">

                <div class="hero-slide${slide.variant ? ` hero-slide--${slide.variant}` : ''}">

                    <img class="hero-banner-image"
                         src="${slide.image}"
                         alt=""
                         width="1672"
                         height="941"
                         loading="eager"
                         decoding="async"
                         fetchpriority="${i === 0 ? 'high' : 'auto'}">

                    <div class="container hero-content">

                        ${slide.kicker ? `<span class="eyebrow">${slide.kicker}</span>` : ''}

                        <h1>
                            ${slide.title}
                        </h1>

                        <p>
                            ${slide.text}
                        </p>

                        <a class="text-link"
                           href="${slide.href || '#services'}">

                            Discover our expertise

                            <span>↗</span>

                        </a>

                    </div>

                </div>

            </div>

        `).join('');

    }


// ======================================================
// 05. AUTOMATIC HERO SLIDER
// ======================================================

    if (heroCarouselEl && typeof bootstrap !== 'undefined') {

        const reducedMotion = window.matchMedia(
            '(prefers-reduced-motion: reduce)'
        ).matches;

        const heroCarousel = bootstrap.Carousel.getOrCreateInstance(
            heroCarouselEl,
            {
                interval: 3000,
                ride: false,
                pause: false,
                touch: true,
                keyboard: true,
                wrap: true
            }
        );

        // Advance automatically every 3 seconds; no visible pause button.
        // Honor visitors' reduced-motion preference.
        if (!reducedMotion) {
            heroCarousel.cycle();
        }

    }


// ======================================================
// 06. GENERATE SERVICES CARDS
// ======================================================

    if (servicesGridEl) {

        servicesGridEl.innerHTML = services.map((service, i) => `

            <div class="col-sm-6 col-lg-4 reveal"
                 id="service-${i}">

                <article class="service-card">

                    <div class="service-image">

                        <img src="${service.image}"
                             alt="${service.name}"
                             loading="lazy">

                    </div>

                    <div class="service-body">

                        <h3>
                            ${service.name}
                        </h3>

                        <p>
                            ${service.text}
                        </p>

                        <a class="service-detail-link" href="services.html#${service.slug}">
                            Discover more ↗
                        </a>

                    </div>

                </article>

            </div>

        `).join('');

    }


// ======================================================
// 07. GENERATE SERVICES DROPDOWN MENU
// ======================================================

    if (serviceMenuEl) {

        const servicePage = servicesGridEl
            ? ''
            : 'index.html';

        serviceMenuEl.innerHTML = services.map((service, i) => `

            <li>

                <a class="dropdown-item"
                   href="${servicePage}#service-${i}">

                    ${service.name}

                </a>

            </li>

        `).join('');

    }


// ======================================================
// 08. SERVICE DETAILS MODAL
// ======================================================

    if (modalEl) {

        modalEl.addEventListener('show.bs.modal', function (event) {

            const button = event.relatedTarget;

            if (!button) return;

            const serviceIndex = Number(button.dataset.service);

            const service = services[serviceIndex];

            if (!service) return;


            // Update service title

            const modalTitle = document.querySelector('#modalTitle');

            if (modalTitle) {

                modalTitle.textContent = service.name;

            }


            // Update service description

            const modalText = document.querySelector('#modalText');

            if (modalText) {

                modalText.textContent = service.text;

            }


            // Update service image

            const modalImage = document.querySelector('#modalImage');

            if (modalImage) {

                modalImage.src = service.image;

                modalImage.alt = service.name;

            }

        });

    }


// ======================================================
// 09. CLOSE MODAL WHEN CONTACT LINK IS CLICKED
// ======================================================

    const contactButton = document.querySelector('[data-contact]');

    if (contactButton && modalEl) {

        contactButton.addEventListener('click', function () {

            if (typeof bootstrap !== 'undefined') {

                const modalInstance = bootstrap.Modal.getInstance(
                    modalEl
                );

                if (modalInstance) {

                    modalInstance.hide();

                }

            }

        });

    }


// ======================================================
// 10. RESPONSIVE MOBILE NAVIGATION
// ======================================================

    const navigation = document.querySelector('#nav');

    const navigationLinks = document.querySelectorAll(

        '#nav a, #nav .dropdown-item'

    );

    navigationLinks.forEach(function (link) {

        link.addEventListener('click', function () {

            if (
                navigation &&
                navigation.classList.contains('show') &&
                typeof bootstrap !== 'undefined'
            ) {

                const collapseInstance =
                    bootstrap.Collapse.getOrCreateInstance(

                        navigation,

                        {
                            toggle: false
                        }

                    );

                collapseInstance.hide();

            }

        });

    });


// ======================================================
// 11. SCROLL REVEAL ANIMATIONS
// ======================================================

    const prefersReducedMotion = window.matchMedia(

        '(prefers-reduced-motion: reduce)'

    ).matches;

    if (
        'IntersectionObserver' in window &&
        !prefersReducedMotion
    ) {

        const revealObserver = new IntersectionObserver(

            function (entries) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        entry.target.classList.remove('pending');

                        revealObserver.unobserve(entry.target);

                    }

                });

            },

            {
                threshold: 0.08
            }

        );


        // Select all elements with reveal class

        const revealElements = document.querySelectorAll('.reveal');

        revealElements.forEach(function (element) {

            element.classList.add('pending');

            revealObserver.observe(element);

        });


// ======================================================
// 12. OUR JOURNEY - ANIMATED COUNTER
// ======================================================

        const counter = document.querySelector('#count');

        if (counter) {

            const countObserver = new IntersectionObserver(

                function (entries) {

                    if (entries[0].isIntersecting) {

                        const start = performance.now();

                        const duration = 1500;

                        const target = 100;


                        function animateCounter(currentTime) {

                            const progress = Math.min(

                                (currentTime - start) / duration,

                                1

                            );

                            const value = Math.round(

                                target *
                                (1 - Math.pow(1 - progress, 3))

                            );

                            counter.textContent = value;


                            if (progress < 1) {

                                requestAnimationFrame(
                                    animateCounter
                                );

                            } else {

                                counter.textContent = target;

                            }

                        }

                        requestAnimationFrame(animateCounter);

                        countObserver.disconnect();

                    }

                },

                {
                    threshold: 0.3
                }

            );

            countObserver.observe(counter);

        }

    }

});


// ======================================================
// END OF THE SPATIO JAVASCRIPT FILE
// ======================================================
