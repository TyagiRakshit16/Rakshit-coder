const form = document.querySelector(".form-panel form");

const nameInput = document.getElementById("f-name");
const courseInput = document.getElementById("f-course");
const companyInput = document.getElementById("f-company");
const statusInput = document.getElementById("f-status");

const searchInput = document.querySelector(".search input");
const statusFilter = document.querySelectorAll(".filters select")[0];
const companyFilter = document.querySelectorAll(".filters select")[1];
:root{
  --blue:#2563eb;
  --indigo:#4f46e5;
  --green:#16a34a;
  --amber:#d97706;
  --red:#dc2626;
  --bg:#eef1f6;
  --white:#fff;
  --dark:#111827;
  --gray:#4b5563;
  --light:#9ca3af;
  --border:#e5e7eb;
  --radius:16px;
  --shadow:0 6px 20px rgba(30,58,138,.08);
  --grad:linear-gradient(120deg,#2563eb,#4338ca);
}
*{box-sizing:border-box}
body{margin:0;font-family:Arial, sans-serif;background:var(--bg);color:var(--dark)}
a{text-decoration:none;color:inherit}

/* NAVBAR */
.navbar{background:#fff;border-bottom:1px solid var(--border);padding:14px 32px;display:flex;align-items:center;justify-content:space-between;position:sticky;top:0;z-index:50}
.brand,.nav-links,.stat-left{display:flex;align-items:center}
.brand{gap:10px;font-weight:bold}
.brand-icon,.avatar{background:linear-gradient(135deg,var(--blue),var(--indigo));color:#fff;display:flex;align-items:center;justify-content:center}
.brand-icon{width:34px;height:34px;border-radius:9px}
.nav-links{gap:8px;margin-left:32px}
.nav-links a{color:var(--gray);padding:8px 14px;border-radius:50px}
.nav-links a:hover{color:var(--blue);background:#2563eb14}
.nav-links .active{color:#fff;background:var(--grad)}
.nav-links .active:hover{color:#fff;background:var(--grad)}
.avatar{width:36px;height:36px;border-radius:50%;font-weight:bold}

/* PAGE */
.page{max-width:1200px;margin:auto;padding:24px 24px 60px}

/* HERO */
.hero{position:relative;overflow:hidden;background:var(--grad);color:#fff;border-radius:22px;padding:44px 48px;margin-bottom:24px;box-shadow:0 18px 40px #4338ca40}
.hero::before{content:"";position:absolute;right:-80px;top:-120px;width:340px;height:340px;border-radius:50%;border:48px solid #ffffff14}
.hero-content{position:relative;z-index:2;max-width:640px}
.badge{display:inline-flex;align-items:center;gap:8px;background:#ffffff26;padding:6px 14px;border-radius:50px;font-size:.8rem;font-weight:bold;margin-bottom:18px}
.dot{width:7px;height:7px;border-radius:50%;background:#4ade80}
.hero h1{font-size:2.4rem;margin:0 0 14px}
.hero p{max-width:560px;line-height:1.55;margin-bottom:26px;color:#ffffffeb}
.hero-actions,.form-actions,.filters{display:flex;gap:12px;flex-wrap:wrap}
.grad-cap{position:absolute;right:60px;bottom:24px;font-size:7rem;opacity:.22}

/* BUTTONS */
.btn{border:0;border-radius:10px;padding:12px 22px;font-weight:bold;cursor:pointer}
.btn:hover{filter:brightness(1.08)}
.btn-white{background:#fff;color:#1d4ed8}
.btn-outline{color:#fff;background:transparent;border:1px solid #ffffffb3}
.btn-primary{color:#fff;background:linear-gradient(135deg,var(--blue),var(--indigo))}
.btn-secondary,.reset-btn{background:#fff;border:1px solid var(--border);color:var(--dark)}

/* CARDS */
.stats-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:20px;margin-bottom:24px}
.stat-card,.panel{background:var(--white);border-radius:var(--radius);box-shadow:var(--shadow)}
.stat-card{padding:22px;display:flex;align-items:center;justify-content:space-between}
.stat-left{gap:16px}
.stat-icon{width:52px;height:52px;border-radius:12px;display:flex;align-items:center;justify-content:center;font-size:1.4rem}
.stat-icon.blue{background:#e0e7ff}
.stat-icon.green{background:#dcfce7}
.stat-icon.amber{background:#fef3c7}
.stat-icon.red{background:#fee2e2}
.stat-num{font-size:2.1rem;font-weight:bold}
.stat-label{color:var(--gray);font-size:.92rem}
.stat-bar{width:5px;height:48px;border-radius:5px}
.stat-bar.blue{background:var(--blue)}
.stat-bar.green{background:var(--green)}
.stat-bar.amber{background:var(--amber)}
.stat-bar.red{background:var(--red)}

/* TWO COLUMNS */
.cols{display:grid;grid-template-columns:1fr 1fr;gap:20px;margin-bottom:24px}
.panel{padding:26px 28px}
.panel h2{margin:0 0 4px;font-size:1.15rem}
.sub{color:var(--light);font-size:.88rem;margin-bottom:22px}

/* OVERVIEW */
.overview-row{margin-bottom:18px}
.overview-top{display:flex;justify-content:space-between;margin-bottom:8px}
.overview-top span:first-child{font-weight:bold}
.pct{font-weight:bold}
.green{color:var(--green)}
.amber{color:var(--amber)}
.red{color:var(--red)}
.track{height:10px;background:var(--bg);border-radius:6px;overflow:hidden}
.fill{height:100%;border-radius:6px;transition:width .5s}
.fill.green{background:var(--green)}
.fill.amber{background:var(--amber)}
.fill.red{background:var(--red)}
.empty-state{min-height:150px;display:flex;align-items:center;justify-content:center;color:var(--light)}

/* FORM */
.form-panel{margin-bottom:24px}
.form-grid{display:grid;grid-template-columns:1fr 1fr;gap:20px 24px;margin-bottom:20px}
.field label{display:block;font-size:.88rem;font-weight:bold;margin-bottom:8px}
.field input,.field select,.filters select,.search input{width:100%;padding:12px 14px;border:1px solid var(--border);border-radius:10px;font-size:.92rem;outline:0;background:#fff}
.field input:focus,.field select:focus,.search input:focus{border-color:var(--blue)}

/* RECORDS */
.records-header{display:flex;justify-content:space-between;align-items:end;flex-wrap:wrap;margin-bottom:18px}
.records-header h2{margin:0}
.records-count{color:var(--light);font-size:.88rem}
.filters{margin-bottom:20px}
.search{flex:1;min-width:220px;position:relative}
.search input{padding-left:40px}
.search .icon{position:absolute;left:14px;top:50%;transform:translateY(-50%);color:var(--light)}
.reset-btn{padding:12px 18px;border-radius:10px;font-weight:bold;cursor:pointer}

/* TABLE */
table{width:100%;border-collapse:collapse}
th{text-align:left;font-size:.75rem;color:var(--blue);background:#2563eb0f;padding:12px;border-bottom:1px solid var(--border)}
td{padding:16px 12px;border-bottom:1px solid #f1f3f6}
tbody tr:hover{background:#2563eb0a}
.table-empty{text-align:center;padding:40px 20px;border-top:1px solid #f1f3f6}
.empty-icon{font-size:2.2rem}
.table-empty h3{margin:8px 0 6px}
.table-empty p{margin:0;color:var(--light)}

/* ABOUT */
.about-text{color:var(--gray);line-height:1.6}

/* HELP */
.help-fab{position:fixed;right:24px;bottom:24px;width:44px;height:44px;border-radius:50%;background:#fff;box-shadow:0 4px 14px #0002;display:flex;align-items:center;justify-content:center;font-weight:bold}

/* RESPONSIVE */
@media(max-width:900px){
  .stats-grid{grid-template-columns:repeat(2,1fr)}
  .cols,.form-grid{grid-template-columns:1fr}
  .nav-links{display:none}
  table{display:block;overflow-x:auto;white-space:nowrap}
}
@media(max-width:600px){
  .navbar{padding:14px 18px}
  .page{padding:18px 14px 50px}
  .hero{padding:32px 26px}
  .hero h1{font-size:1.9rem}
  .stats-grid{grid-template-columns:1fr}
  .panel{padding:22px 20px}
  .hero-actions{flex-direction:column}
  .btn{text-align:center}
}

/* ADD STUDENT POPUP */
.modal{width:min(560px,calc(100% - 28px));max-height:calc(100dvh - 28px);padding:0;border:0;border-radius:22px;overflow:auto;color:var(--dark);box-shadow:0 30px 80px #0f172a66}
.modal[open]{animation:pop .22s ease-out}
.modal::backdrop{background:#0f172a99;backdrop-filter:blur(6px)}
body:has(.modal[open]){overflow:hidden}
@keyframes pop{from{opacity:0;transform:translateY(16px) scale(.96)}}
.modal-head{display:flex;align-items:center;gap:14px;padding:22px 26px;color:#fff;background:linear-gradient(120deg,var(--blue),#6d28d9)}
.modal-head h2{margin:0 0 4px;font-size:1.25rem}
.modal-head p{margin:0;font-size:.86rem;opacity:.85}
.modal-icon{width:48px;height:48px;flex:none;display:grid;place-items:center;font-size:1.5rem;border-radius:14px;background:#ffffff2b}
.modal-close{margin-left:auto;width:34px;height:34px;flex:none;border:0;border-radius:50%;background:#ffffff26;color:#fff;cursor:pointer}
.modal-close:hover{background:#ffffff4d}
.modal-body{padding:24px 26px}
.modal .full{grid-column:1/-1}
.modal .form-grid{gap:14px 16px;margin-bottom:8px}
.modal .field{min-width:0}
.input-wrap{position:relative}
.input-wrap span{position:absolute;left:13px;top:50%;transform:translateY(-50%)}
.modal .input-wrap input{padding-left:42px;background:#f8fafc;border:1.5px solid var(--border)}
.modal .input-wrap input:focus{background:#fff;border-color:var(--blue);box-shadow:0 0 0 4px #2563eb22}
.chips{border:0;padding:0;margin:0}
.chips legend{padding:0;margin-bottom:8px;font-size:.88rem;font-weight:bold}
.chip-row{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
.chip{position:relative;cursor:pointer}
.modal .chip input{position:absolute;opacity:0;width:1px;height:1px}
.chip span{display:block;text-align:center;padding:12px 4px;border:1.5px solid var(--border);border-radius:12px;font-size:.88rem;font-weight:bold}
.is-green input:checked+span{border-color:var(--green);background:#dcfce7}
.is-amber input:checked+span{border-color:var(--amber);background:#fef3c7}
.is-red input:checked+span{border-color:var(--red);background:#fee2e2}
.chip input:focus-visible+span{outline:3px solid var(--blue);outline-offset:2px}
.form-error{min-height:1.2em;margin:6px 0 10px;color:var(--red);font-size:.86rem}
.modal .form-actions{justify-content:flex-end}
.modal .btn-primary{padding:12px 28px;box-shadow:0 8px 18px #4f46e555}
.toast{position:fixed;left:50%;bottom:28px;z-index:60;transform:translate(-50%,20px);padding:13px 20px;border-radius:12px;background:var(--dark);color:#fff;white-space:nowrap;opacity:0;visibility:hidden;transition:.25s}
.toast.show{opacity:1;visibility:visible;transform:translate(-50%,0)}
@media(max-width:600px){
  .modal .form-grid{grid-template-columns:1fr}
  .chip-row{gap:6px}
}
@media(prefers-reduced-motion:reduce){.modal[open]{animation:none}.toast{transition:none}}

/* EXTRA FEATURES */
html{scroll-behavior:smooth}
section{scroll-margin-top:80px}
.help-fab{cursor:pointer}
.theme-btn{margin-left:auto;margin-right:12px;border:1px solid var(--border);background:transparent;border-radius:50%;width:36px;height:36px;cursor:pointer}
.stat-card{transition:transform .2s,box-shadow .2s}
.stat-card:hover{transform:translateY(-4px);box-shadow:0 12px 26px #2563eb26}
.insights{margin-bottom:24px}
.bar-row{display:grid;grid-template-columns:110px 1fr 30px;align-items:center;gap:12px;margin-bottom:12px;overflow-wrap:anywhere}
.bar{height:100%;background:linear-gradient(90deg,var(--blue),#7c3aed);transition:width .4s}
.pill{padding:5px 12px;border-radius:20px;font-size:.82rem;font-weight:bold;background:#8881}
.edit-btn,.delete-btn{border:1px solid var(--border);background:transparent;color:inherit;border-radius:8px;padding:6px 10px;margin:2px;cursor:pointer;white-space:nowrap}
.edit-btn:hover{border-color:var(--blue)}
.delete-btn:hover{border-color:var(--red)}
#sample{margin-top:14px}
#sample[hidden]{display:none}
body.dark{--bg:#0f172a;--white:#1e293b;--dark:#f1f5f9;--gray:#cbd5e1;--border:#334155;color-scheme:dark}
.dark .navbar,.dark .help-fab,.dark .modal,.dark .btn-secondary,.dark .reset-btn,.dark .filters select,.dark .search input,.dark .field input{background:#1e293b;color:var(--dark)}
.dark .toast{background:#f1f5f9;color:#111827}
.dark .chip input:checked+span{color:#111827}
.dark td{border-color:var(--border)}

/* PACKAGE RANKING + REPORT */
.podium{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:14px}
.winner{display:grid;gap:5px;text-align:center;padding:18px;border-radius:14px;border:1px solid var(--border);overflow-wrap:anywhere}
.winner:first-child{border:2px solid #f59e0b;background:#f59e0b1a}
.winner span{font-size:2rem}
.winner strong{font-size:1.6rem;color:var(--blue)}
.winner small{color:var(--gray)}
.modal.wide{width:min(820px,calc(100% - 28px))}
.sheet{overflow:auto;max-height:50vh;margin-bottom:18px}
.sheet th{background:#2563eb;color:#fff;padding:10px;white-space:nowrap}
.sheet td{padding:9px 10px;border:1px solid var(--border);font-size:.88rem}
.btn-excel{background:#15803d;color:#fff}

/* NAV BUTTONS + LOCK */
body.locked .navbar,body.locked .page,body.locked .help-fab{visibility:hidden}
.nav-btn{border:1px solid var(--border);background:transparent;color:inherit;border-radius:8px;padding:8px 12px;margin-right:10px;cursor:pointer;white-space:nowrap}
@media(max-width:600px){.navbar .brand span{display:none}.nav-btn{padding:7px 8px;margin-right:6px}}

/* FULL PAGE LOGIN (dashboard jaisa blue theme) */
#auth.login-screen{width:100%;max-width:none;height:100dvh;max-height:none;margin:0;padding:0;border:0;overflow:auto;background:#eef1f6;color:#0f172a;color-scheme:light;font-family:Arial,sans-serif}
#auth[open]{display:flex}
.login-wrap{width:min(1120px,100%);margin:auto;padding:32px 20px;display:grid;grid-template-columns:1fr 460px;gap:32px;align-items:stretch}
.login-info{position:relative;overflow:hidden;padding:44px;border-radius:22px;background:var(--grad);color:#fff;box-shadow:0 18px 40px #4338ca40}
.login-info::after{content:"🎓";position:absolute;right:20px;bottom:-20px;font-size:9rem;opacity:.16}
.login-brand{display:flex;align-items:center;gap:12px;margin-bottom:36px}
.login-brand b{display:block;font-size:1.35rem}
.login-brand span{color:#dbeafe}
.login-logo{width:48px;height:48px;flex:none;display:grid;place-items:center;border-radius:12px;background:var(--grad);color:#fff;font-size:1.3rem;font-weight:bold}
.login-brand .login-logo{background:#ffffff2b;color:#fff}
.login-info h1{font-size:2.25rem;line-height:1.25;margin:0 0 20px}
.login-info p{font-size:1.05rem;line-height:1.6;color:#ffffffe6}
.login-info ul{list-style:none;padding:0;margin:24px 0 0;font-size:.92rem}
.login-info li{margin-bottom:10px;padding:11px 14px;border-radius:10px;background:#ffffff1a}
.login-info li::before{content:"✓";color:#4ade80;font-weight:bold;margin-right:12px}
.login-card{display:flex;flex-direction:column;justify-content:center;background:#fff;border-radius:22px;border-top:6px solid var(--blue);padding:36px 34px;box-shadow:0 18px 40px #1e3a8a1f}
.login-card h2{margin:0 0 4px;font-size:1.6rem}
.login-sub{margin:0 0 24px;color:#64748b}
.login-card label{display:block;margin-bottom:6px;font-size:.87rem;font-weight:600;color:#334155}
.login-card input{width:100%;margin-bottom:16px;padding:12px 14px;border:1px solid #cbd5e1;border-radius:10px;font:inherit;font-size:.92rem;background:#f8fafc;color:#0f172a}
.login-card input:focus{outline:0;border-color:var(--blue);background:#fff;box-shadow:0 0 0 4px #2563eb22}
.login-card [hidden]{display:none}
.login-error{min-height:1.2em;margin:0 0 8px;color:#dc2626;font-size:.85rem}
.login-btn{width:100%;padding:13px;border:0;border-radius:10px;background:var(--grad);color:#fff;font:inherit;font-weight:bold;cursor:pointer;box-shadow:0 8px 18px #4f46e555}
.login-btn:hover{filter:brightness(1.1)}
#a-demo{margin-top:24px}
#a-demo small{display:block;margin-bottom:8px;color:#64748b}
.demo-chip{margin-right:8px;padding:8px 16px;border:0;border-radius:8px;background:#e0e7ff;color:#3730a3;font-weight:bold;cursor:pointer}
.demo-chip + .demo-chip{display:none} /* TPO button hide */
.login-switch{margin:24px 0 0;font-size:.9rem;color:#475569}
#a-switch{border:0;padding:0;background:none;color:var(--blue);font:inherit;font-weight:bold;cursor:pointer}
body.locked #auth::backdrop{background:#eef1f6}
@media(max-width:900px){
  .login-wrap{grid-template-columns:minmax(0,480px);justify-content:center;gap:18px}
  .login-info{padding:24px}
  .login-brand{margin-bottom:16px}
  .login-info h1{font-size:1.5rem;margin:0}
  .login-info p,.login-info ul{display:none}
  .login-card{padding:26px 22px}
}

/* SIGN IN + CREATE ACCOUNT CARD */
.login-card::before{content:"🎓";align-self:flex-start;display:grid;place-items:center;width:52px;height:52px;margin-bottom:16px;border-radius:14px;background:var(--grad);font-size:1.5rem;box-shadow:0 8px 18px #4f46e540}
.login-card select{width:100%;margin-bottom:16px;padding:12px 14px;border:1px solid #cbd5e1;border-radius:10px;font:inherit;font-size:.92rem;background:#f8fafc;color:#0f172a}
.login-card select:focus{outline:0;border-color:var(--blue);box-shadow:0 0 0 4px #2563eb22}
.login-card select[hidden]{display:none}
.login-card input:hover,.login-card select:hover{border-color:#93a5f5}
.login-switch{padding-top:18px;border-top:1px solid #e2e8f0;text-align:center}
@media(max-height:760px){
  .login-card{padding-top:22px;padding-bottom:22px}
  .login-card::before{display:none}
  .login-card input,.login-card select{margin-bottom:10px;padding-top:9px;padding-bottom:9px}
  .login-sub{margin-bottom:14px}
}

const tableBody = document.querySelector("tbody");
const tableEmpty = document.querySelector(".table-empty");
const recordsCount = document.querySelector(".records-count");

// Local Storage
let students = JSON.parse(localStorage.getItem("placementStudents")) || [];

function saveData() {
    localStorage.setItem(
        "placementStudents",
        JSON.stringify(students)
    );
}


form.addEventListener("submit", function(e) {

    e.preventDefault();

    const name = nameInput.value.trim();
    const course = courseInput.value.trim();
    const company = companyInput.value.trim();
    const status = statusInput.value;

    if (!name || !course || !company) {
        alert("Please fill all student details!");
        return;
    }

    const student = {
        id: Date.now(),
        name: name,
        course: course,
        company: company,
        status: status,
        date: new Date().toLocaleString()
    };

    students.push(student);

    saveData();

    form.reset();

    renderStudents();

    alert("Student record added successfully!");

});

function renderStudents() {

    const searchValue = searchInput.value.toLowerCase();
    const selectedStatus = statusFilter.value;
    const selectedCompany = companyFilter.value;

    tableBody.innerHTML = "";

    const filteredStudents = students.filter(student => {

        const matchSearch =
            student.name.toLowerCase().includes(searchValue) ||
            student.company.toLowerCase().includes(searchValue);

        const matchStatus =
            selectedStatus === "All Statuses" ||
            student.status === selectedStatus;

        const matchCompany =
            selectedCompany === "All Companies" ||
            student.company === selectedCompany;

        return matchSearch && matchStatus && matchCompany;

    });


    // Empty Message
    tableEmpty.style.display =
        filteredStudents.length === 0 ? "block" : "none";

    recordsCount.textContent =
        `${filteredStudents.length} records shown`;


    // Create Table Rows
    filteredStudents.forEach((student, index) => {

        const row = document.createElement("tr");

        let statusClass = "";

        if (student.status === "Selected") {
            statusClass = "green";
        } 
        else if (student.status === "Pending") {
            statusClass = "amber";
        } 
        else {
            statusClass = "red";
        }

        row.innerHTML = `
            <td>${index + 1}</td>

            <td>${escapeHTML(student.name)}</td>

            <td>${escapeHTML(student.course)}</td>

            <td>${escapeHTML(student.company)}</td>

            <td>
                <span class="${statusClass}">
                    ${student.status}
                </span>
            </td>

            <td>
                <button
                    class="delete-btn"
                    data-id="${student.id}"
                    type="button">
                    🗑️ Delete
                </button>
            </td>
        `;

        tableBody.appendChild(row);

    });

    updateDashboard();

    updateCompanyFilter();

}

function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);

}

tableBody.addEventListener("click", function(e) {

    if (e.target.classList.contains("delete-btn")) {

        const id = Number(e.target.dataset.id);

        const confirmDelete = confirm(
            "Are you sure you want to delete this record?"
        );

        if (confirmDelete) {

            students = students.filter(
                student => student.id !== id
            );

            saveData();

            renderStudents();

        }

    }

});

function updateDashboard() {

    const total = students.length;

    const selected = students.filter(
        s => s.status === "Selected"
    ).length;

    const pending = students.filter(
        s => s.status === "Pending"
    ).length;

    const rejected = students.filter(
        s => s.status === "Rejected"
    ).length;


    const statNumbers = document.querySelectorAll(".stat-num");

    statNumbers[0].textContent = total;
    statNumbers[1].textContent = selected;
    statNumbers[2].textContent = pending;
    statNumbers[3].textContent = rejected;


    // Calculate Percentage
    const selectedPercent = total ? (selected / total) * 100 : 0;
    const pendingPercent = total ? (pending / total) * 100 : 0;
    const rejectedPercent = total ? (rejected / total) * 100 : 0;


    // Update Progress Bars
    const percentages = [
        selectedPercent,
        pendingPercent,
        rejectedPercent
    ];

    const fills = document.querySelectorAll(".overview-row .fill");
    const pctLabels = document.querySelectorAll(".overview-row .pct");

    percentages.forEach((percent, index) => {

        fills[index].style.width = percent + "%";

        pctLabels[index].textContent =
            Math.round(percent) + "%";

    });


    // Update Recent Activity
    updateActivity();

}

function updateActivity() {

    const activityPanel = document.querySelectorAll(".cols .panel")[1];

    activityPanel.querySelector(".empty-state")?.remove();

    let oldActivity = activityPanel.querySelector(".activity-list");

    if (oldActivity) {
        oldActivity.remove();
    }

    const activityList = document.createElement("div");

    activityList.className = "activity-list";

    const recentStudents = [...students].slice(-5).reverse();

    if (recentStudents.length === 0) {

        const empty = document.createElement("div");

        empty.className = "empty-state";
        empty.textContent = "No placement activity available yet.";

        activityPanel.appendChild(empty);

        return;
    }

    recentStudents.forEach(student => {

        const item = document.createElement("div");

        item.style.padding = "12px 0";
        item.style.borderBottom = "1px solid #eee";

        item.textContent =
            `${student.name} - ${student.company} (${student.status})`;

        activityList.appendChild(item);

    });

    activityPanel.appendChild(activityList);

}

function updateCompanyFilter() {

    const currentValue = companyFilter.value;

    const companies = [...new Set(
        students.map(student => student.company)
    )];

    companyFilter.innerHTML =
        '<option value="All Companies">All Companies</option>';

    companies.forEach(company => {

        const option = document.createElement("option");

        option.value = company;
        option.textContent = company;

        companyFilter.appendChild(option);

    });

    companyFilter.value = companies.includes(currentValue)
        ? currentValue
        : "All Companies";

}

searchInput.addEventListener("input", renderStudents);

statusFilter.addEventListener("change", renderStudents);

companyFilter.addEventListener("change", renderStudents);

document.querySelector(".reset-btn").addEventListener("click", function() {

    searchInput.value = "";

    statusFilter.value = "All Statuses";

    companyFilter.value = "All Companies";

    renderStudents();

});

renderStudents();
