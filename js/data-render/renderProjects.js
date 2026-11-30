import { projects } from "../data/data-projects.js";

export function renderProjects() {
    const container = document.getElementById("projectList");

    if (!container) return;

    container.innerHTML = projects
        .map(project => {
            const title = LANG[currentLang][project.title];
            const summary = LANG[currentLang][project.summary];

            return `
                <div class="col-md-6 col-xl-4">
                    <article class="project-card">

                        <div class="project-thumb d-flex align-items-center justify-content-center">
                            <img
                                src="${project.image}"
                                alt="${project.alt}"
                                class="img-fluid"
                            >
                        </div>

                        <div class="card-body">
                            <h5 class="fw-bold">${title}</h5>

                            <p>${summary}</p>

                            <div class="project-tags">
                                ${(project.tech || []).map(technology => `
                                    <span class="badge">${technology}</span>
                                `).join("")}
                            </div>

                            ${project.disabled
                    ? `
                                <button
                                    class="btn btn-outline-secondary"
                                    disabled
                                >
                                    ${LANG[currentLang][project.status]}
                                </button>
                            `
                    : `
                                <a
                                    href="${project.link}"
                                    class="btn btn-info text-decoration-none"
                                >
                                    ${LANG[currentLang].see_details}
                                </a>
                            `
                }

                        </div>
                    </article>
                </div>
            `;
        })
        .join("");
}

window.renderProjects = renderProjects;