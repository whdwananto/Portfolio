import { updateVisitorName } from "./visitor.js";
import { renderCertificates } from "./data-render/renderCertificates.js";
import { initImagePreview } from "./imagePreview.js";
import { renderSkills, renderTools } from "./data-render/renderSkills.js";
import { renderProjects } from "./data-render/renderProjects.js";
import { renderExperiences } from "./data-render/renderExperiences.js";

async function loadSections() {
    const sections = document.querySelectorAll("[data-section]");

    for (const el of sections) {
        const section = el.dataset.section;

        try {
            const response = await fetch(`sections/${section}.html`);

            if (!response.ok) {
                throw new Error(`File ${section}.html tidak ditemukan`);
            }

            el.innerHTML = await response.text();
        } catch (error) {
            console.error(error);
        }
    }

    if (window.applyLang) {
        window.applyLang(
            localStorage.getItem("lang") || "id"
        );
    }

    updateVisitorName();
    renderCertificates();
    renderSkills();
    renderTools();
    renderProjects();
    renderExperiences();
    initImagePreview();
}

document.addEventListener("DOMContentLoaded", loadSections);