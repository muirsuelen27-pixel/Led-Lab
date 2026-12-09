const progressBar = document.getElementById("readingProgress");
const backToTopLink = document.getElementById("backToTop");
const portraitTrigger = document.getElementById("openPortrait");
const portraitDialog = document.getElementById("portraitDialog");
const closePortraitButton = document.getElementById("closePortrait");

if (!progressBar || !backToTopLink || !portraitTrigger || !portraitDialog || !closePortraitButton) {
    throw new Error("No se encontraron los elementos necesarios para las interacciones de la página.");
}

function updateReadingProgress() {
    const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollableHeight > 0 ? (window.scrollY / scrollableHeight) * 100 : 0;

    progressBar.style.width = `${Math.min(100, Math.max(0, progress))}%`;
    backToTopLink.classList.toggle("is-visible", window.scrollY > 420);
}

window.addEventListener("scroll", updateReadingProgress, { passive: true });
window.addEventListener("resize", updateReadingProgress);
updateReadingProgress();

portraitTrigger.addEventListener("click", () => {
    if (typeof portraitDialog.showModal !== "function") {
        throw new Error("Este navegador no permite abrir la foto en un cuadro de diálogo.");
    }

    portraitDialog.showModal();
});

closePortraitButton.addEventListener("click", () => portraitDialog.close());
portraitDialog.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        portraitDialog.close();
    }
});
portraitDialog.addEventListener("click", (event) => {
    if (event.target === portraitDialog) {
        portraitDialog.close();
    }
});

portraitTrigger.addEventListener("pointermove", (event) => {
    if (event.pointerType === "touch") {
        return;
    }

    const bounds = portraitTrigger.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;

    portraitTrigger.style.setProperty("--tilt-x", `${-y * 5}deg`);
    portraitTrigger.style.setProperty("--tilt-y", `${x * 6}deg`);
});

portraitTrigger.addEventListener("pointerleave", () => {
    portraitTrigger.style.setProperty("--tilt-x", "0deg");
    portraitTrigger.style.setProperty("--tilt-y", "0deg");
});
