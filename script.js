document.addEventListener("DOMContentLoaded", () => {

    // =========================================
    // MOBILE NAVIGATION
    // =========================================

    const menuToggle = document.querySelector(".menu-toggle");
    const navLinks = document.querySelector(".nav-links");

    function closeMenu() {
        if (!menuToggle || !navLinks) return;

        navLinks.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");

        menuToggle.textContent = "☰";
    }

    if (menuToggle && navLinks) {

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");

        menuToggle.addEventListener("click", (event) => {

            event.stopPropagation();

            const isOpen = navLinks.classList.toggle("active");

            menuToggle.setAttribute("aria-expanded", String(isOpen));

            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Close navigation menu" : "Open navigation menu"
            );

            menuToggle.textContent = isOpen ? "✕" : "☰";

        });

        navLinks.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", closeMenu);
        });

        document.addEventListener("click", (event) => {

            if (
                !navLinks.contains(event.target) &&
                !menuToggle.contains(event.target)
            ) {
                closeMenu();
            }

        });

        document.addEventListener("keydown", (event) => {

            if (event.key === "Escape") {
                closeMenu();
            }

        });

    }


    // =========================================
    // WHATSAPP CONTACT
    // =========================================

    const whatsappNumber = "2348125299473";

    const whatsappLink = document.getElementById("whatsapp-link");

    if (whatsappLink) {

        whatsappLink.href = `https://wa.me/${whatsappNumber}`;
        whatsappLink.target = "_blank";
        whatsappLink.rel = "noopener noreferrer";

    }


    // =========================================
    // PROJECT DETAILS
    // =========================================

    const projectDetails = {

        olufemi: {

            category: "ELECTRICAL SERVICES WEBSITE",

            title: "Olufemi Electrix",

            tags: [
                "Website Development",
                "Business Website",
                "Responsive Design",
                "Digital Solutions"
            ],

            description:
                "A business website developed for Olufemi Electrix to establish a professional online presence, present its electrical services and make it easier for potential customers to discover and connect with the business.",

            features: [
                "Professional business presentation",
                "Responsive website layout",
                "Service information and presentation",
                "Customer contact accessibility",
                "Modern visual interface"
            ],

            approach:
                "The focus was to create a clean and professional digital experience that communicates the business's services clearly while making the website accessible across different screen sizes.",

            website: "https://olufemielectrix.lovable.app"

        },


        bevix: {

            category: "E-COMMERCE / GADGETS WEBSITE",

            title: "BEVIX Gadgets & Accessories",

            tags: [
                "HTML",
                "CSS",
                "JavaScript",
                "Supabase",
                "Vercel"
            ],

            description:
                "A gadgets and accessories business website developed for BEVIX, designed to showcase products, strengthen the brand's online presence and provide customers with a convenient way to make enquiries and place orders.",

            features: [
                "Product catalogue and presentation",
                "Product image management",
                "WhatsApp ordering integration",
                "Responsive mobile experience",
                "Supabase database integration",
                "Admin product management"
            ],

            approach:
                "The project was developed using HTML, CSS and vanilla JavaScript, with Supabase supporting backend data and product image storage. The ordering experience connects customers directly to the business through WhatsApp.",

            website: "https://www.bevixgadget.shop"

        }

    };


    // =========================================
    // PROJECT MODAL ELEMENTS
    // =========================================

    const projectModal = document.getElementById("projectModal");

    const modalClose = document.getElementById("modalClose");
    const modalCategory = document.getElementById("modalCategory");
    const modalTitle = document.getElementById("modalTitle");
    const modalTags = document.getElementById("modalTags");
    const modalDescription = document.getElementById("modalDescription");
    const modalFeatures = document.getElementById("modalFeatures");
    const modalApproach = document.getElementById("modalApproach");
    const modalVisit = document.getElementById("modalVisit");


    // =========================================
    // OPEN PROJECT DETAILS
    // =========================================

    function openProject(projectKey) {

        const project = projectDetails[projectKey];

        if (!project || !projectModal) return;

        if (
            !modalCategory ||
            !modalTitle ||
            !modalTags ||
            !modalDescription ||
            !modalFeatures ||
            !modalApproach ||
            !modalVisit
        ) {
            console.error("Project modal elements are missing.");
            return;
        }

        modalCategory.textContent = project.category;
        modalTitle.textContent = project.title;

        modalDescription.textContent = project.description;

        modalApproach.textContent = project.approach;


        // TECHNOLOGY TAGS

        modalTags.innerHTML = "";

        project.tags.forEach(tag => {

            const tagElement = document.createElement("span");

            tagElement.className = "modal-tag";
            tagElement.textContent = tag;

            modalTags.appendChild(tagElement);

        });


        // PROJECT FEATURES

        modalFeatures.innerHTML = "";

        project.features.forEach(feature => {

            const featureElement = document.createElement("li");

            featureElement.textContent = feature;

            modalFeatures.appendChild(featureElement);

        });


        // VISIT WEBSITE BUTTON

        modalVisit.href = project.website;
        modalVisit.target = "_blank";
        modalVisit.rel = "noopener noreferrer";


        // SHOW MODAL

        if (typeof projectModal.showModal === "function") {

            projectModal.showModal();

            document.body.classList.add("modal-open");

        } else {

            console.error("Your browser does not support project dialogs.");

        }

    }


    // =========================================
    // PROJECT CARD CLICK EVENTS
    // =========================================

    document.querySelectorAll("[data-project]").forEach(button => {

        button.addEventListener("click", () => {

            const projectKey = button.dataset.project;

            openProject(projectKey);

        });

    });


    // =========================================
    // CLOSE PROJECT MODAL
    // =========================================

    function closeProjectModal() {

        if (projectModal && projectModal.open) {

            projectModal.close();

        }

        document.body.classList.remove("modal-open");

    }


    if (modalClose) {

        modalClose.addEventListener("click", closeProjectModal);

    }


    if (projectModal) {

        projectModal.addEventListener("close", () => {

            document.body.classList.remove("modal-open");

        });


        // CLOSE WHEN CLICKING OUTSIDE THE MODAL CONTENT

        projectModal.addEventListener("click", (event) => {

            if (event.target === projectModal) {

                closeProjectModal();

            }

        });

    }


    // =========================================
    // REQUEST A QUOTE
    // WHATSAPP AND EMAIL INTEGRATION
    // =========================================

    const quoteForm = document.getElementById("quoteForm");

    if (quoteForm) {

        quoteForm.addEventListener("submit", (event) => {

            event.preventDefault();


            // GET FORM VALUES

            const name = document.getElementById("quoteName").value.trim();

            const email = document.getElementById("quoteEmail").value.trim();

            const phone = document.getElementById("quotePhone").value.trim();

            const service = document.getElementById("quoteService").value;

            const budget = document.getElementById("quoteBudget").value;

            const description = document.getElementById("quoteDescription").value.trim();

            const method = document.getElementById("quoteMethod").value;


            // VALIDATE REQUIRED INFORMATION

            if (!name || !email || !phone || !service || !description) {

                alert("Please complete all required fields before submitting.");

                return;

            }


            // BUILD ENQUIRY MESSAGE

            const message = `
Hello Emmanuel,

I would like to request a project quotation.

PROJECT ENQUIRY DETAILS

Full Name: ${name}

Email Address: ${email}

WhatsApp Number: ${phone}

Service Required: ${service}

Estimated Budget: ${budget || "Not specified"}

PROJECT DESCRIPTION:

${description}

I look forward to discussing this project with you.

Thank you.
            `.trim();


            // SEND THROUGH WHATSAPP

            if (method === "whatsapp") {

                const encodedMessage = encodeURIComponent(message);

                const whatsappURL =
                    `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;

                window.open(
                    whatsappURL,
                    "_blank",
                    "noopener,noreferrer"
                );

            }


            // SEND THROUGH EMAIL

            else if (method === "email") {

                const subject = encodeURIComponent(
                    `Project Quote Request - ${name}`
                );

                const body = encodeURIComponent(message);

                const emailURL =
                    `mailto:okoyedelight2017@gmail.com?subject=${subject}&body=${body}`;

                window.location.href = emailURL;

            }

        });

    }


    // =========================================
    // SCROLL REVEAL ANIMATIONS
    // =========================================

    const revealElements = document.querySelectorAll(
        ".project-card, .service-card, .process-card, .skill-item"
    );

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(

            (entries, observerInstance) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("show");

                        observerInstance.unobserve(entry.target);

                    }

                });

            },

            {
                threshold: 0.12
            }

        );

        revealElements.forEach(element => {

            element.classList.add("reveal");

            observer.observe(element);

        });

    } else {

        revealElements.forEach(element => {

            element.classList.add("show");

        });

    }


    // =========================================
    // AUTOMATIC FOOTER YEAR
    // =========================================

    const footerYear = document.querySelector(".footer p");

    if (footerYear) {

        footerYear.textContent =
            `© ${new Date().getFullYear()} Emmanuel Emeka Okoye. All rights reserved.`;

    }


    // =========================================
    // CONSOLE MESSAGE
    // =========================================

    console.log(
        "Emmanuel Emeka Okoye Portfolio Loaded Successfully."
    );

});