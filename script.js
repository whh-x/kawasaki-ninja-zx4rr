const viewer = document.querySelector(".image-viewer");
const viewerImage = viewer.querySelector("img");
const closeButton = viewer.querySelector(".viewer-close");

document.querySelectorAll(".bike-gallery img").forEach(img => {
    img.addEventListener("click", () => {
        viewerImage.src = img.src;
        viewerImage.alt = img.alt;
        viewer.showModal();
    });
});

closeButton.addEventListener("click", () => {
    viewer.close();
});

viewer.addEventListener("click", (event) => {
    if (event.target === viewer) {
        viewer.close();
    }
});


const accordionItems = document.querySelectorAll(".accordion-item");

accordionItems.forEach(item => {
    const button = item.querySelector(".accordion-header");
    const panel = item.querySelector(".accordion-panel");
    const icon = item.querySelector(".accordion-icon");

    button.addEventListener("click", () => {

        const isOpen = button.getAttribute("aria-expanded") === "true";

        accordionItems.forEach(otherItem => {
            const otherButton = otherItem.querySelector(".accordion-header");
            const otherPanel = otherItem.querySelector(".accordion-panel");
            const otherIcon = otherItem.querySelector(".accordion-icon");

            otherButton.setAttribute("aria-expanded", "false");
            otherPanel.hidden = true;
            otherIcon.textContent = "+";
        });

        if (!isOpen) {
            button.setAttribute("aria-expanded", "true");
            panel.hidden = false;
            icon.textContent = "−";
        }
    });
});
