// ==========================================================
// user.js — LMS Interactivo + Videos Locales + Global Functions
// ==========================================================

let courses = {};                   // { slug: {...curso} }
let completedModules = new Set();   // ids de módulos completados
let currentUser = null;
let studentProfile = { nombre: "", email: "" };
let currentCourseId = null;
let currentModuleIndex = 0;

// ==========================================================
// 1. AQUÍ PONES TUS CURSOS Y LA RUTA DE TUS VIDEOS LOCALES
// ==========================================================
const mallaLocal = {
    "html-y-css": {
        id: 1,
        slug: "html-y-css",
        title: "HTML y CSS",
        category: "DISEÑO WEB",
        fillClass: "",
        payment: { status: "paid", price: "S/.5 PEN", date: new Date().toLocaleDateString("es-PE"), receiptCode: "COMP-001-HTML" },
        modules: [
            { id: 101, orden: 1, titulo: "Introducción a HTML", descripcion: "Fundamentos de estructura web.", video_url: "img/jersonvideo.mp4", es_local: true },
            { id: 102, orden: 2, titulo: "Textos, títulos y enlaces", descripcion: "Etiquetas de texto y navegación.", video_url: "img/jersonvideo2.mp4", es_local: true },
            { id: 103, orden: 3, titulo: "Imágenes y listas", descripcion: "Multimedia y listas ordenadas.", video_url: "img/jersonvideo3.mp4", es_local: true },
            { id: 104, orden: 4, titulo: "Introducción a CSS", descripcion: "Estilos básicos y selectores.", video_url: "videos/html-4.mp4", es_local: true },
            { id: 105, orden: 5, titulo: "Diseño con CSS", descripcion: "Cajas, colores y posicionamiento.", video_url: "videos/html-5.mp4", es_local: true },
            { id: 106, orden: 6, titulo: "Creación de una página completa", descripcion: "Proyecto práctico final.", video_url: "videos/html-6.mp4", es_local: true }
        ]
    },
    "diseno-grafico": {
        id: 2,
        slug: "diseno-grafico",
        title: "Diseño gráfico desde 0",
        category: "PROGRAMACIÓN",
        fillClass: "",
        payment: { status: "paid", price: "S/.5 PEN", date: new Date().toLocaleDateString("es-PE"), receiptCode: "COMP-002-DIS" },
        modules: [
            { id: 201, orden: 1, titulo: "Introducción al diseño gráfico", descripcion: "Conceptos iniciales.", video_url: "img/thifanyvideo.mp4", es_local: true },
            { id: 202, orden: 2, titulo: "Color y teoría del color", descripcion: "Paletas y psicología del color.", video_url: "img/thifanyvideo2.mp4", es_local: true },
            { id: 203, orden: 3, titulo: "Tipografía", descripcion: "Jerarquía y elección de fuentes.", video_url: "videos/diseno-3.mp4", es_local: true },
            { id: 204, orden: 4, titulo: "Composición y distribución", descripcion: "Equilibrio visual.", video_url: "videos/diseno-4.mp4", es_local: true },
            { id: 205, orden: 5, titulo: "Creación de un diseño", descripcion: "Práctica guiada.", video_url: "videos/diseno-5.mp4", es_local: true },
            { id: 206, orden: 6, titulo: "Proyecto final", descripcion: "Pieza gráfica completa.", video_url: "videos/diseno-6.mp4", es_local: true }
        ]
    },
    "animacion": {
        id: 3,
        slug: "animacion",
        title: "Animación desde 0",
        category: "ANIMACIÓN",
        fillClass: "",
        payment: { status: "paid", price: "S/.5 PEN", date: new Date().toLocaleDateString("es-PE"), receiptCode: "COMP-003-ANI" },
        modules: [
            { id: 301, orden: 1, titulo: "Introducción a la animación y sus conceptos básicos", descripcion: "Principios básicos.", video_url: "img/angelavideo1.mp4", es_local: true },
            { id: 302, orden: 2, titulo: "Tiempo, velocidad y movimiento", descripcion: "Fotogramas y ritmo.", video_url: "img/angelavideo2.mp4", es_local: true },
            { id: 303, orden: 3, titulo: "Creación y movimiento de personajes", descripcion: "Articulación y poses.", video_url: "videos/animacion-3.mp4", es_local: true },
            { id: 304, orden: 4, titulo: "Animación de objetos y elementos", descripcion: "Física y rebotes.", video_url: "videos/animacion-4.mp4", es_local: true },
            { id: 305, orden: 5, titulo: "Creación de una pequeña escena animada", descripcion: "Integración de elementos.", video_url: "videos/animacion-5.mp4", es_local: true },
            { id: 306, orden: 6, titulo: "Proyecto final: crear una animación completa", descripcion: "Entrega final.", video_url: "videos/animacion-6.mp4", es_local: true }
        ]
    },
    "redes": {
        id: 4,
        slug: "redes",
        title: "Redes desde 0",
        category: "REDES",
        fillClass: "",
        payment: { status: "paid", price: "S/.5 PEN", date: new Date().toLocaleDateString("es-PE"), receiptCode: "COMP-004-RED" },
        modules: [
            { id: 401, orden: 1, titulo: "Introducción a las redes y conceptos básicos", descripcion: "Cómo viajan los datos.", video_url: "img/ivanavideo.mp4", es_local: true },
            { id: 402, orden: 2, titulo: "Tipos de redes: LAN, WAN e Internet", descripcion: "Alcance y topologías.", video_url: "img/ivanavideo2.mp4", es_local: true },
            { id: 403, orden: 3, titulo: "Dispositivos de red: router, switch y módem", descripcion: "Hardware esencial.", video_url: "videos/redes-3.mp4", es_local: true },
            { id: 404, orden: 4, titulo: "Direcciones IP y conexión entre dispositivos", descripcion: "IPv4 y subredes.", video_url: "videos/redes-4.mp4", es_local: true },
            { id: 405, orden: 5, titulo: "Seguridad básica en redes", descripcion: "Protección y contraseñas.", video_url: "videos/redes-5.mp4", es_local: true },
            { id: 406, orden: 6, titulo: "Proyecto final: crear y configurar una red básica", descripcion: "Simulación completa.", video_url: "videos/redes-6.mp4", es_local: true }
        ]
    }
};

function parseYouTubeId(input) {
    if (!input) return "";
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    const match = input.trim().match(regExp);
    return (match && match[2].length === 11) ? match[2] : input.trim();
}

function paymentLabel(status) {
    return status === "paid" ? "Pagado" : "Pago pendiente";
}

function courseProgress(course) {
    if (!course || !course.modules || !course.modules.length) return 0;
    const done = course.modules.filter(m => completedModules.has(m.id)).length;
    return Math.round((done / course.modules.length) * 100);
}

async function loadStudentProfile() {
    if (!currentUser) return;
    try {
        const { data, error } = await db
            .from("profiles")
            .select("nombre, email")
            .eq("id", currentUser.id)
            .maybeSingle();

        if (!error && data) {
            studentProfile = {
                nombre: data.nombre || currentUser.user_metadata?.nombre || "Alumno",
                email: data.email || currentUser.email || ""
            };
            return;
        }
    } catch (_) {}

    studentProfile = {
        nombre: currentUser.user_metadata?.nombre || "Alumno",
        email: currentUser.email || ""
    };
}

async function syncEnrollmentsFromSupabase() {
    if (!currentUser) return;
    try {
        const { data: enrollments, error } = await db
            .from("enrollments")
            .select("id, course_id, estado_pago, created_at, pagado_en, courses(slug, titulo, precio)")
            .eq("user_id", currentUser.id);

        if (error || !Array.isArray(enrollments)) return;

        enrollments.forEach((enr) => {
            const slug = enr.courses?.slug;
            const target = slug ? courses[slug] : null;
            if (!target) return;

            const isPaid = ["paid", "pagado", "completed", "aprobado"].includes(
                String(enr.estado_pago || "").toLowerCase()
            );

            const rawDate = enr.pagado_en || enr.created_at;
            const formattedDate = rawDate
                ? new Date(rawDate).toLocaleDateString("es-PE")
                : target.payment.date;

            const priceText = enr.courses?.precio != null
                ? `S/.${enr.courses.precio} PEN`
                : target.payment.price;

            target.payment = {
                status: isPaid ? "paid" : "pending",
                price: priceText,
                date: isPaid ? formattedDate : "Pendiente",
                receiptCode: `COMP-${String(enr.id).slice(0, 8).toUpperCase()}`
            };
        });
    } catch (_) {}
}

async function loadData() {
    const { data: { session } } = await db.auth.getSession();
    if (!session) return false;
    currentUser = session.user;

    courses = JSON.parse(JSON.stringify(mallaLocal));

    await loadStudentProfile();
    await syncEnrollmentsFromSupabase();

    const savedProg = JSON.parse(localStorage.getItem(`progress_${currentUser.id}`) || "[]");
    completedModules = new Set(savedProg);

    renderStats(0);
    return true;
}

function renderStats(certCount) {
    const nums = document.querySelectorAll(".stat-number");
    if (nums.length < 4) return;

    const list = Object.values(courses);
    const total = list.length;
    const avg = total
        ? Math.round(list.reduce((s, c) => s + courseProgress(c), 0) / total)
        : 0;
    const paid = list.filter(c => c.payment.status === "paid").length;

    nums[0].textContent = total;
    nums[1].textContent = `${avg}%`;
    nums[2].textContent = certCount;
    nums[3].textContent = `${paid}/${total}`;
}

function renderEnrolledCourses() {
    const grid = document.getElementById("enrolled-courses-grid");
    if (!grid) return;

    if (!Object.keys(courses).length) {
        grid.innerHTML = `<p>Aún no tienes cursos. <a href="cursos.html">Explora el catálogo</a>.</p>`;
        return;
    }

    grid.innerHTML = Object.entries(courses).map(([id, c]) => {
        const progress = courseProgress(c);
        return `
        <div class="enrolled-card">
            <div class="enrolled-card-body">
                <div class="enrolled-card-top">
                    <span class="category">${c.category}</span>
                    <span class="status-pill ${c.payment.status === 'paid' ? 'paid' : 'pending'}">
                        ${paymentLabel(c.payment.status)}
                    </span>
                </div>
                <h3>${c.title}</h3>
                <div class="progress-info">
                    <span class="course-name">Progreso</span>
                    <span class="progress-percentage">${progress}%</span>
                </div>
                <div class="progress-bar">
                    <div class="progress-fill ${c.fillClass || ''}" style="width: ${progress}%;"></div>
                </div>
                <button class="btn-continue" onclick="openCourse('${id}')">Continuar curso</button>
            </div>
        </div>`;
    }).join("");
}

function renderPayments() {
    const table = document.getElementById("payments-table");
    if (!table) return;

    const rows = Object.entries(courses).map(([slug, c]) => `
        <div class="payment-row">
            <span class="payment-course">${c.title}</span>
            <span>${c.payment.price}</span>
            <span class="status-pill ${c.payment.status === 'paid' ? 'paid' : 'pending'}">
                ${paymentLabel(c.payment.status)}
            </span>
            <span>${c.payment.date}</span>
            ${c.payment.status === 'paid'
                ? `<button type="button" class="payment-action receipt-link-btn" data-receipt-slug="${slug}">Ver comprobante</button>`
                : `<a class="payment-action" href="pagos.html">Completar pago</a>`}
        </div>
    `).join("");

    table.innerHTML = `
        <div class="payment-row head">
            <span>Curso</span><span>Precio</span><span>Estado</span><span>Fecha</span><span></span>
        </div>
        ${rows}
    `;
}

// Delegación segura del clic en "Ver comprobante"
document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-receipt-slug]");
    if (btn) {
        e.preventDefault();
        openReceipt(btn.getAttribute("data-receipt-slug"));
    }
});

// ---------- Comprobante tipo PDF ----------
function openReceipt(courseKey) {
    // Asegura que courses exista aunque se llame antes de tiempo
    if (!courses || !Object.keys(courses).length) {
        courses = JSON.parse(JSON.stringify(mallaLocal));
    }

    const course = courses[courseKey] || Object.values(courses).find(c => c.slug === courseKey);
    if (!course) return;

    const modal = document.getElementById("receipt-modal");
    if (!modal) {
        alert(`Comprobante ${course.payment?.receiptCode || course.title} — ${course.title} (${course.payment?.price || "S/.5 PEN"})`);
        return;
    }

    const receiptNumber = course.payment?.receiptCode || `COMP-${String(course.id || courseKey).toUpperCase()}`;
    const paidDate = course.payment?.date && course.payment.date !== "Pagado"
        ? course.payment.date
        : new Date().toLocaleDateString("es-PE");

    const domName = document.getElementById("user-fullname")?.textContent?.trim();
    const domEmail = document.getElementById("user-email")?.textContent?.trim();

    const finalName = (studentProfile.nombre && studentProfile.nombre !== "Alumno")
        ? studentProfile.nombre
        : (domName && domName !== "Cargando..." ? domName : (currentUser?.email || "Alumno"));

    const finalEmail = studentProfile.email
        || (domEmail && domEmail !== "..." ? domEmail : (currentUser?.email || "—"));

    document.getElementById("receipt-code").textContent = `N° ${receiptNumber}`;
    document.getElementById("receipt-student").textContent = finalName;
    document.getElementById("receipt-email").textContent = finalEmail;
    document.getElementById("receipt-course").textContent = course.title;
    document.getElementById("receipt-date").textContent = paidDate;
    document.getElementById("receipt-status").textContent = "Pagado";
    document.getElementById("receipt-amount").textContent = course.payment?.price || "S/.5 PEN";

    modal.style.setProperty("display", "flex", "important");
}

function closeReceipt() {
    const modal = document.getElementById("receipt-modal");
    if (modal) {
        modal.style.setProperty("display", "none", "important");
    }
}

function printReceiptPDF() {
    window.print();
}

function updateProgressUI() {
    const course = courses[currentCourseId];
    if (!course) return;

    const progress = courseProgress(course);
    const completedCount = course.modules.filter(m => completedModules.has(m.id)).length;
    const totalCount = course.modules.length;

    const percentEl = document.getElementById("study-progress-percent");
    const fillEl = document.getElementById("study-progress-fill");
    const countText = document.getElementById("lessons-count-text");

    if (percentEl) percentEl.textContent = `${progress}%`;
    if (fillEl) fillEl.style.width = `${progress}%`;
    if (countText) countText.textContent = `${completedCount} de ${totalCount} lecciones completadas`;

    const certBtn = document.getElementById("btn-certificate");
    if (certBtn) {
        if (progress === 100 && totalCount > 0) {
            certBtn.disabled = false;
            certBtn.classList.remove("disabled");
        } else {
            certBtn.disabled = true;
            certBtn.classList.add("disabled");
        }
    }

    renderEnrolledCourses();
    renderStats(Number(document.querySelectorAll(".stat-number")[2].textContent) || 0);
}

function openCourse(id) {
    const course = courses[id];
    if (!course) return;

    if (course.payment.status !== "paid") {
        alert("Este curso tiene el pago pendiente. Completa tu pago para acceder.");
        return;
    }

    currentCourseId = id;
    currentModuleIndex = 0;

    const subEl = document.getElementById("study-path-subtitle");
    const titleEl = document.getElementById("study-course-title");

    if (subEl) subEl.textContent = `Ruta de estudio de "${course.title}"`;
    if (titleEl) titleEl.textContent = course.title;

    updateProgressUI();
    renderModuleList();
    renderModule();

    document.getElementById("study-path").scrollIntoView({ behavior: "smooth" });
}

function renderModuleList() {
    const list = document.getElementById("module-list");
    const course = courses[currentCourseId];
    if (!course || !list) return;

    list.innerHTML = course.modules.map((m, i) => {
        const isDone = completedModules.has(m.id);
        const isActive = i === currentModuleIndex;
        return `
        <li class="module-item ${isActive ? 'active' : ''} ${isDone ? 'done' : ''}"
            onclick="selectModule(${i})">
            <span class="module-index">${isDone ? "✓" : i + 1}</span>
            <span>${m.titulo}</span>
        </li>`;
    }).join("");
}

function selectModule(index) {
    currentModuleIndex = index;
    renderModuleList();
    renderModule();
}

function renderModule() {
    const course = courses[currentCourseId];
    if (!course || !course.modules.length) return;

    const mod = course.modules[currentModuleIndex];
    const videoContainer = document.getElementById("video-container");

    if (videoContainer) {
        if (mod.es_local) {
            videoContainer.innerHTML = `
                <video controls preload="metadata" controlsList="nodownload" key="${mod.id}" style="width: 100%; max-height: 480px; display: block; background: #000;">
                    <source src="${mod.video_url}" type="video/mp4">
                    Tu navegador no soporta el formato de video.
                </video>`;
        } else {
            const cleanVideoId = parseYouTubeId(mod.video_id || mod.video_url);
            const currentOrigin = encodeURIComponent(window.location.origin);

            videoContainer.innerHTML = `
                <iframe id="module-video" 
                        src="https://www.youtube.com/embed/${cleanVideoId}?enablejsapi=1&origin=${currentOrigin}" 
                        title="Video de la lección" 
                        frameborder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                        allowfullscreen>
                </iframe>`;
        }
    }

    const titleEl = document.getElementById("module-title");
    const descEl = document.getElementById("module-description");
    const checkEl = document.getElementById("module-complete");

    if (titleEl) titleEl.textContent = `${currentModuleIndex + 1}. ${mod.titulo}`;
    if (descEl) descEl.textContent = mod.descripcion || "Sin descripción disponible.";
    if (checkEl) checkEl.checked = completedModules.has(mod.id);

    const resourcesList = document.getElementById("resources-list");
    if (resourcesList) {
        const resources = mod.resources || [];
        if (resources.length > 0) {
            resourcesList.innerHTML = resources.map(r => `
                <li><a href="${r.url}" target="_blank" rel="noopener">📄 ${r.titulo}</a></li>
            `).join("");
        } else {
            resourcesList.innerHTML = `<li style="color: #64748b; font-size: 0.88rem;">No hay material adjunto para esta lección.</li>`;
        }
    }

    loadLessonNotes(mod.id);

    const btnPrev = document.getElementById("btn-prev-lesson");
    const btnNext = document.getElementById("btn-next-lesson");
    if (btnPrev) btnPrev.disabled = currentModuleIndex === 0;
    if (btnNext) btnNext.disabled = currentModuleIndex === course.modules.length - 1;
}

function nextModule() {
    const course = courses[currentCourseId];
    if (course && currentModuleIndex < course.modules.length - 1) {
        selectModule(currentModuleIndex + 1);
    }
}

function prevModule() {
    if (currentModuleIndex > 0) {
        selectModule(currentModuleIndex - 1);
    }
}

function switchTab(tabId) {
    document.querySelectorAll(".tab-btn").forEach(btn => btn.classList.remove("active"));
    document.querySelectorAll(".tab-content").forEach(content => content.classList.remove("active"));

    const targetContent = document.getElementById(tabId);
    if (targetContent) targetContent.classList.add("active");

    const activeBtn = Array.from(document.querySelectorAll(".tab-btn"))
        .find(b => b.getAttribute("onclick") && b.getAttribute("onclick").includes(tabId));
    if (activeBtn) activeBtn.classList.add("active");
}

function saveLessonNotes() {
    const course = courses[currentCourseId];
    if (!course) return;
    const mod = course.modules[currentModuleIndex];
    const notesInput = document.getElementById("lesson-notes-input");
    if (!notesInput) return;

    const notes = notesInput.value;
    const storageKey = `notes_${currentUser.id}_${mod.id}`;
    localStorage.setItem(storageKey, notes);

    const statusMsg = document.getElementById("notes-status-msg");
    if (statusMsg) {
        statusMsg.textContent = "✓ Notas guardadas";
        setTimeout(() => { statusMsg.textContent = ""; }, 2500);
    }
}

function loadLessonNotes(moduleId) {
    const storageKey = `notes_${currentUser.id}_${moduleId}`;
    const savedNotes = localStorage.getItem(storageKey) || "";
    const input = document.getElementById("lesson-notes-input");
    if (input) input.value = savedNotes;
}

function downloadCertificate() {
    const course = courses[currentCourseId];
    if (!course) return;
    alert(`🎉 ¡Felicitaciones! Has completado el 100% de "${course.title}". Tu certificado de ATIS-J Technology está listo.`);
}

document.addEventListener("change", (e) => {
    if (e.target.id !== "module-complete" || !currentCourseId) return;

    const mod = courses[currentCourseId].modules[currentModuleIndex];
    if (e.target.checked) completedModules.add(mod.id);
    else completedModules.delete(mod.id);

    localStorage.setItem(`progress_${currentUser.id}`, JSON.stringify([...completedModules]));

    updateProgressUI();
    renderModuleList();
});

window.openCourse = openCourse;
window.selectModule = selectModule;
window.prevModule = prevModule;
window.nextModule = nextModule;
window.switchTab = switchTab;
window.saveLessonNotes = saveLessonNotes;
window.downloadCertificate = downloadCertificate;
window.openReceipt = openReceipt;
window.closeReceipt = closeReceipt;
window.printReceiptPDF = printReceiptPDF;

document.addEventListener("DOMContentLoaded", async () => {
    const ok = await loadData();
    if (!ok) return;

    renderEnrolledCourses();
    renderPayments();

    const firstPaid = Object.keys(courses).find(id => courses[id].payment.status === "paid");
    if (firstPaid) openCourse(firstPaid);
});