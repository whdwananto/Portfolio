import { certificates } from "../data/data-certificates.js";

export function renderCertificates() {
    const container = document.getElementById("certificateList");

    if (!container) return;

    container.innerHTML = certificates
        .map(cert => {
            return `
                <div class="col-md-6 col-xl-4 d-flex">
                    <div class="card-theme h-100 w-100">

                        <img
                            src="${cert.url}"
                            class="card-img-top certificate-img"
                            alt="${cert.alt}"
                        >

                        <div class="card-body d-flex flex-column">

                            <h5 class="fw-bold">
                                ${cert.title}
                            </h5>

                            <p>
                                ${cert.issuer}
                            </p>

                            ${cert.status ? `
                                <span class="badge bg-warning text-dark mb-3">
                                    ${LANG[currentLang].certificates_status_pending}
                                </span>
                            ` : ""}

                            <button
                                class="btn btn-info mt-auto preview-image"
                                data-image="${cert.url}"
                                data-title="${cert.title}"
                                data-alt="${cert.alt}"
                                data-bs-toggle="modal"
                                data-bs-target="#imagePreviewModal"
                            >
                                Preview
                            </button>

                        </div>
                    </div>
                </div>
            `;
        })
        .join("");
}

window.renderCertificates = renderCertificates;