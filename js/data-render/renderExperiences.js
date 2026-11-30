import { experiences } from "../data/data-experiences.js";

export function renderExperiences() {
    const container = document.getElementById("experienceList");

    if (!container) return;

    container.innerHTML = experiences
        .map(experience => {

            const title = LANG[currentLang][experience.title];
            const organization = LANG[currentLang][experience.organization];
            const period = LANG[currentLang][experience.period];
            const type = LANG[currentLang][experience.type];
            const description = LANG[currentLang][experience.description];

            return `
                <div class="experience-item">

                    <div class="experience-icon">
                        <i class="bi ${experience.icon}"></i>
                    </div>

                    <div class="card-theme experience-card">

                        <div class="experience-header">
                            <div>
                                <h4>${title}</h4>
                                <h6>${organization}</h6>
                            </div>

                            <span class="experience-date">
                                ${period}
                            </span>
                        </div>

                        <span class="experience-type">
                            ${type}
                        </span>

                        <p>
                            ${description}
                        </p>

                        <ul>
                            ${(experience.responsibilities || []).map(item => `
                                <li>
                                    ${LANG[currentLang][item]}
                                </li>
                            `).join("")}
                        </ul>

                        <div class="experience-tags">
                            ${(experience.tech || []).map(technology => `
                                <span>${technology}</span>
                            `).join("")}
                        </div>

                    </div>
                </div>
            `;
        })
        .join("");
}

window.renderExperiences = renderExperiences;