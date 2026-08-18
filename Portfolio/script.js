/* ========================================
   PORTFOLIO LOUP BLANC
   SCRIPT.JS
======================================== */


document.addEventListener("DOMContentLoaded", () => {


    /* ========================================
       MENU MOBILE
    ======================================== */

    const menuBtn = document.getElementById("menuBtn");
    const navLinks = document.getElementById("navLinks");


    if (menuBtn && navLinks) {

        const menuIcon = menuBtn.querySelector("i");


        // Ouvrir / fermer le menu
        menuBtn.addEventListener("click", (event) => {

            event.stopPropagation();

            navLinks.classList.toggle("active");


            const isOpen =
                navLinks.classList.contains("active");


            // Accessibilité
            menuBtn.setAttribute(
                "aria-expanded",
                isOpen
            );


            // Changer l'icône
            if (menuIcon) {

                menuIcon.classList.toggle(
                    "fa-bars",
                    !isOpen
                );

                menuIcon.classList.toggle(
                    "fa-xmark",
                    isOpen
                );

            }

        });



        /* ========================================
           FERMER LE MENU APRÈS UN CLIC
        ======================================== */

        const navItems =
            navLinks.querySelectorAll("a");


        navItems.forEach((link) => {

            link.addEventListener("click", () => {

                closeMobileMenu();

            });

        });



        /* ========================================
           FERMER LE MENU EN CLIQUANT À L'EXTÉRIEUR
        ======================================== */

        document.addEventListener("click", (event) => {

            const clickedInsideMenu =
                navLinks.contains(event.target);

            const clickedMenuButton =
                menuBtn.contains(event.target);


            if (
                navLinks.classList.contains("active") &&
                !clickedInsideMenu &&
                !clickedMenuButton
            ) {

                closeMobileMenu();

            }

        });



        /* ========================================
           FONCTION FERMETURE DU MENU
        ======================================== */

        function closeMobileMenu() {

            navLinks.classList.remove("active");


            menuBtn.setAttribute(
                "aria-expanded",
                "false"
            );


            if (menuIcon) {

                menuIcon.classList.remove(
                    "fa-xmark"
                );

                menuIcon.classList.add(
                    "fa-bars"
                );

            }

        }



        /* ========================================
           RÉINITIALISER LE MENU SUR GRAND ÉCRAN
        ======================================== */

        window.addEventListener("resize", () => {

            if (window.innerWidth > 800) {

                closeMobileMenu();

            }

        });

    }



    /* ========================================
       ANIMATIONS AU DÉFILEMENT
    ======================================== */

    const animatedElements =
        document.querySelectorAll(
            ".about, .pricing-card, .skill-card, .project-card, .avis-card, .faq-item, .contact-container"
        );


    if (
        animatedElements.length > 0 &&
        "IntersectionObserver" in window
    ) {

        animatedElements.forEach((element) => {

            element.classList.add("hidden");

        });


        const animationObserver =
            new IntersectionObserver(
                (entries, observer) => {

                    entries.forEach((entry) => {

                        if (!entry.isIntersecting) {
                            return;
                        }


                        entry.target.classList.add(
                            "visible"
                        );


                        entry.target.classList.remove(
                            "hidden"
                        );


                        observer.unobserve(
                            entry.target
                        );

                    });

                },
                {
                    threshold: 0.15
                }
            );


        animatedElements.forEach((element) => {

            animationObserver.observe(element);

        });

    }



    /* ========================================
       EFFET HEADER AU SCROLL
    ======================================== */

    const header =
        document.querySelector(".header");


    if (header) {

        const updateHeader =
            () => {

                if (window.scrollY > 50) {

                    header.classList.add(
                        "scrolled"
                    );

                } else {

                    header.classList.remove(
                        "scrolled"
                    );

                }

            };


        window.addEventListener(
            "scroll",
            updateHeader,
            {
                passive: true
            }
        );


        // Vérification au chargement
        updateHeader();

    }



    /* ========================================
       LIEN ACTIF DANS LA NAVIGATION
    ======================================== */

    const sections =
        document.querySelectorAll(
            "main section[id]"
        );


    const navigationLinks =
        document.querySelectorAll(
            ".nav-links a"
        );


    if (
        sections.length > 0 &&
        navigationLinks.length > 0 &&
        "IntersectionObserver" in window
    ) {

        const sectionObserver =
            new IntersectionObserver(
                (entries) => {

                    entries.forEach((entry) => {

                        if (!entry.isIntersecting) {
                            return;
                        }


                        const currentId =
                            entry.target.getAttribute(
                                "id"
                            );


                        navigationLinks.forEach(
                            (link) => {

                                link.classList.remove(
                                    "active"
                                );


                                const href =
                                    link.getAttribute(
                                        "href"
                                    );


                                if (
                                    href ===
                                    `#${currentId}`
                                ) {

                                    link.classList.add(
                                        "active"
                                    );

                                }

                            }
                        );

                    });

                },
                {
                    rootMargin:
                        "-35% 0px -55% 0px"
                }
            );


        sections.forEach((section) => {

            sectionObserver.observe(section);

        });

    }



    /* ========================================
       FAQ
       UNE SEULE QUESTION OUVERTE À LA FOIS
    ======================================== */

    const faqItems =
        document.querySelectorAll(
            ".faq-item"
        );


    faqItems.forEach((item) => {

        item.addEventListener(
            "toggle",
            () => {

                if (!item.open) {
                    return;
                }


                faqItems.forEach(
                    (otherItem) => {

                        if (
                            otherItem !== item &&
                            otherItem.open
                        ) {

                            otherItem.open = false;

                        }

                    }
                );

            }
        );

    });



    /* ========================================
       ANIMATION DU LOGO CONTACT
    ======================================== */

    const contactLogo =
        document.querySelector(
            ".contact-logo"
        );


    if (contactLogo) {

        const logoImage =
            contactLogo.querySelector("img");


        if (logoImage) {

            contactLogo.addEventListener(
                "mousemove",
                (event) => {

                    const rect =
                        contactLogo.getBoundingClientRect();


                    const x =
                        event.clientX - rect.left;


                    const y =
                        event.clientY - rect.top;


                    const centerX =
                        rect.width / 2;


                    const centerY =
                        rect.height / 2;


                    const rotateX =
                        (y - centerY) / 25;


                    const rotateY =
                        (centerX - x) / 25;


                    logoImage.style.transform =
                        `perspective(600px)
                         rotateX(${rotateX}deg)
                         rotateY(${rotateY}deg)
                         scale(1.04)`;

                }
            );


            contactLogo.addEventListener(
                "mouseleave",
                () => {

                    logoImage.style.transform = "";

                }
            );

        }

    }



    /* ========================================
       LIENS INTERNES
       DÉFILEMENT FLUIDE
    ======================================== */

    const internalLinks =
        document.querySelectorAll(
            'a[href^="#"]'
        );


    internalLinks.forEach((link) => {

        link.addEventListener(
            "click",
            (event) => {

                const targetId =
                    link.getAttribute("href");


                if (
                    !targetId ||
                    targetId === "#"
                ) {

                    return;

                }


                const target =
                    document.querySelector(
                        targetId
                    );


                if (!target) {
                    return;
                }


                event.preventDefault();


                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }
        );

    });



    /* ========================================
       PROTECTION DES LIENS VIDES
       POUR ÉVITER LES CLICS INUTILES
    ======================================== */

    const emptyLinks =
        document.querySelectorAll(
            'a[href="#"]'
        );


    emptyLinks.forEach((link) => {

        link.addEventListener(
            "click",
            (event) => {

                event.preventDefault();

            }
        );

    });



    /* ========================================
       MESSAGE DE CONFIRMATION
    ======================================== */

    console.log(
        "🐺 Portfolio Loup Blanc chargé avec succès."
    );

});