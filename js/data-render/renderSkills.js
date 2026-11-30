import { skills, tools } from "../data/data-skills.js";

export function renderSkills() {
    const container = document.getElementById("skills-container");

    if (!container) return;

    container.innerHTML = Object.entries(skills)
        .map(([category, items]) => `
            <div class="col-6 col-md-4 col-lg-3">
                <div class="skill-card">

                    <div class="skill-card-title">
                        ${category.replace(/([A-Z])/g, " $1")}
                    </div>

                    <div class="d-flex flex-wrap gap-2">
                        ${items.map(skill => `
                            <span class="badge">${skill}</span>
                        `).join("")}
                    </div>

                </div>
            </div>
        `)
        .join("");
}

export function renderTools() {
    const container = document.getElementById("tools-container");

    if (!container) return;

    container.innerHTML = Object.entries(tools)
        .map(([category, items]) => `
            <div class="col-6 col-md-4 col-lg-3">
                <div class="skill-card">

                    <div class="skill-card-title">
                        ${category.replace(/([A-Z])/g, " $1")}
                    </div>

                    <div class="d-flex flex-wrap gap-2">
                        ${items.map(tool => `
                            <span class="badge">${tool}</span>
                        `).join("")}
                    </div>

                </div>
            </div>
        `)
        .join("");
}

window.renderSkills = renderSkills;
window.renderTools = renderTools;