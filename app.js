/**
 * NexusJobs Portal Application Core Logic
 * Handles state, filters, job dataset, application submission, recruiter posting, and localStorage persistence.
 */

// --- INITIAL JOB DATASET ---
const INITIAL_JOBS = [
    {
        id: "job-101",
        title: "Senior AI Research & LLM Engineer",
        company: "NeuralScale AI Labs",
        specialization: "AI & Machine Learning",
        location: "San Francisco, CA",
        workMode: "Hybrid",
        jobType: "Full-Time",
        vacancies: 4,
        salaryMin: 180000,
        salaryMax: 240000,
        postedDate: "2026-07-20",
        tags: ["PyTorch", "LLMs", "Distributed Training", "CUDA", "Python"],
        description: `NeuralScale AI Labs is pioneering next-generation multimodal foundation models. We are seeking a Senior AI Research & LLM Engineer to lead the architecture, pre-training, and alignment of frontier artificial intelligence models.

Key Responsibilities:
• Design and scale distributed GPU training pipelines across thousands of accelerators.
• Implement RLHF, DPO, and preference optimization techniques for model reasoning.
• Collaborate with cross-functional research teams to optimize inference latency and memory footprints.

Requirements:
• M.S. or Ph.D. in Computer Science, Machine Learning, or related field.
• 4+ years experience training deep learning models at scale with PyTorch / JAX.
• Deep understanding of Transformer architectures, attention variants, and quantization.`,
        perks: ["$240k Base + Equity", "Unlimited PTO", "Custom Workstation Budget", "Health/Dental/Vision"]
    },
    {
        id: "job-102",
        title: "Staff Frontend Architect (React & WebGL)",
        company: "Vivid UI Technologies",
        specialization: "Frontend Engineering",
        location: "Remote",
        workMode: "Remote",
        jobType: "Full-Time",
        vacancies: 2,
        salaryMin: 160000,
        salaryMax: 210000,
        postedDate: "2026-07-21",
        tags: ["React", "TypeScript", "WebGL", "Next.js", "CSS Architecture"],
        description: `Vivid UI builds real-time high-performance web analytics interfaces. We are looking for a Staff Frontend Architect to drive our core dashboard engine, micro-frontend architecture, and web render performance.

Key Responsibilities:
• Architect resilient, zero-lag web interfaces handling millions of real-time event streams.
• Establish design system standards, component lifecycle standards, and modern build tooling.
• Mentor senior frontend developers and establish best practices for web accessibility (WCAG 2.1 AA).

Requirements:
• 7+ years of experience with TypeScript, React, and modern browser rendering pipelines.
• Proven track record optimizing web performance (Core Web Vitals, canvas/WebGL optimization).
• Deep mastery of CSS custom properties, responsive design, and state management.`,
        perks: ["100% Remote Global", "Flex Working Hours", "$3,000 Annual Learning Stipend"]
    },
    {
        id: "job-103",
        title: "Lead Cloud Infrastructure & DevOps Specialist",
        company: "Apex Cloud Solutions",
        specialization: "Cloud & DevOps",
        location: "New York, NY",
        workMode: "Hybrid",
        jobType: "Full-Time",
        vacancies: 5,
        salaryMin: 150000,
        salaryMax: 195000,
        postedDate: "2026-07-18",
        tags: ["Kubernetes", "AWS", "Terraform", "CI/CD", "Prometheus"],
        description: `Apex Cloud Solutions empowers enterprise financial institutions with automated cloud infrastructure. We have 5 open vacancies for Cloud Infrastructure & DevOps Engineers to expand our zero-trust Kubernetes clusters.

Key Responsibilities:
• Provision and manage multi-region AWS and GCP Kubernetes (EKS/GKE) clusters using Terraform.
• Build automated CI/CD deployment pipelines with automated security policy scanning.
• Implement observability suites using Prometheus, Grafana, and Datadog.

Requirements:
• CKA / AWS Certified Solutions Architect is strongly preferred.
• 5+ years experience in cloud infrastructure, container orchestration, and Infrastructure as Code.
• Strong shell scripting, Python, or Go automation skills.`,
        perks: ["Matching 401(k) 6%", "Hybrid 2 days in NYC office", "Annual Team Retreats"]
    },
    {
        id: "job-104",
        title: "Lead Data Scientist (Predictive Analytics)",
        company: "QuantEdge Analytics",
        specialization: "Data Science",
        location: "London, UK",
        workMode: "Hybrid",
        jobType: "Full-Time",
        vacancies: 3,
        salaryMin: 130000,
        salaryMax: 175000,
        postedDate: "2026-07-19",
        tags: ["Python", "SQL", "Scikit-Learn", "Snowflake", "dbt"],
        description: `QuantEdge is seeking a Lead Data Scientist to build predictive analytics models for algorithmic risk assessment.

Key Responsibilities:
• Develop predictive time-series forecasting models using machine learning algorithms.
• Pipeline high-throughput data using Snowflake, dbt, and Apache Airflow.
• Present data insights and machine learning validation directly to executive stakeholders.

Requirements:
• B.S./M.S. in Statistics, Mathematics, Data Science, or quantitative discipline.
• Advanced mastery of SQL, Python (pandas, numpy, scikit-learn, XGBoost).`,
        perks: ["Competitive GBP Salary", "Private Medical Insurance", "Central London Office"]
    },
    {
        id: "job-105",
        title: "Principal Product Designer (Design Systems)",
        company: "Luminary UX Lab",
        specialization: "Product Design",
        location: "Tokyo, Japan",
        workMode: "On-Site",
        jobType: "Full-Time",
        vacancies: 1,
        salaryMin: 140000,
        salaryMax: 180000,
        postedDate: "2026-07-22",
        tags: ["Figma", "Design Systems", "Prototyping", "UX Research", "Motion"],
        description: `Luminary UX Lab creates sleek consumer application interfaces. We are recruiting 1 Principal Product Designer to spearhead our unified cross-platform design system.

Key Responsibilities:
• Craft component token libraries in Figma used by over 50 product teams worldwide.
• Conduct user research, usability testing, and create high-fidelity animated prototypes.
• Define design principles prioritizing accessibility, elegance, and micro-interactions.

Requirements:
• Outstanding portfolio demonstrating component libraries, mobile UI, and user journeys.
• 6+ years of UX/UI design experience in fast-paced software organizations.`,
        perks: ["Relocation Assistance to Tokyo", "Language Learning Allowance", "Top-tier Equipment"]
    },
    {
        id: "job-106",
        title: "Cybersecurity Incident Response Lead",
        company: "Fortress Defense Systems",
        specialization: "Cybersecurity",
        location: "Austin, TX",
        workMode: "Remote",
        jobType: "Full-Time",
        vacancies: 2,
        salaryMin: 165000,
        salaryMax: 215000,
        postedDate: "2026-07-17",
        tags: ["SIEM", "Threat Hunting", "Penetration Testing", "Zero Trust", "Python"],
        description: `Fortress Defense Systems safeguards critical cloud environments. We have 2 vacancies for Cybersecurity Leads to manage threat detection, SOC monitoring, and zero-trust policy architecture.

Key Responsibilities:
• Monitor SIEM alerts, perform threat hunting, and spearhead incident response protocols.
• Execute red team penetration testing against cloud networks and microservices.
• Enforce zero-trust access policies across corporate and production environments.

Requirements:
• CISSP, CEH, or OSCP certification preferred.
• 5+ years experience in SecOps, threat detection, and incident response.`,
        perks: ["Remote Work Flexibility", "Security Certification Coverage", "Comprehensive Wellness Package"]
    },
    {
        id: "job-107",
        title: "Senior iOS & Android Mobile Developer",
        company: "SwiftPulse Mobile",
        specialization: "Mobile Development",
        location: "Berlin, Germany",
        workMode: "Hybrid",
        jobType: "Full-Time",
        vacancies: 3,
        salaryMin: 110000,
        salaryMax: 145000,
        postedDate: "2026-07-20",
        tags: ["SwiftUI", "Kotlin", "Flutter", "Mobile Architecture", "REST APIs"],
        description: `SwiftPulse crafts consumer fintech mobile applications. We are hiring 3 Senior Mobile Developers proficient in native iOS (Swift) or Android (Kotlin) / Flutter.

Key Responsibilities:
• Build responsive, secure mobile screens connected to real-time WebSocket banking feeds.
• Maintain high app stability with 99.9% crash-free rate targets across iOS and Android.
• Collaborate with product managers and designers to implement intuitive user flows.

Requirements:
• 4+ years experience launching consumer iOS or Android applications to App Store / Play Store.
• Deep understanding of mobile security, offline storage, and clean architecture (MVVM/VIPER).`,
        perks: ["30 Days Paid Vacation", "Berlin Transportation Pass", "Fitness Subsidies"]
    },
    {
        id: "job-108",
        title: "Blockchain & Fintech Quantitative Developer",
        company: "BlockYield Capital",
        specialization: "Fintech & Finance",
        location: "New York, NY",
        workMode: "On-Site",
        jobType: "Contract",
        vacancies: 2,
        salaryMin: 190000,
        salaryMax: 250000,
        postedDate: "2026-07-22",
        tags: ["Solidity", "Rust", "C++", "Algorithmic Trading", "Financial Engineering"],
        description: `BlockYield Capital is a high-frequency digital asset trading firm in Wall Street. We are looking for 2 Quantitative Developers to build low-latency order execution systems.

Key Responsibilities:
• Develop high-frequency trading algorithms and smart contract interaction protocols.
• Optimize microsecond network order execution and risk engine calculations.
• Backtest quantitative strategies using historical market orderbook data.

Requirements:
• 4+ years experience in C++, Rust, or Solidity in quantitative finance or HFT domains.
• Strong mathematical foundation in stochastic calculus, probability, and optimization.`,
        perks: ["High Performance Bonus Pool", "Wall Street Office", "Catered Lunches Daily"]
    }
];

// --- APP STATE ---
let state = {
    jobs: [],
    savedJobIds: [],
    applications: [],
    currentTheme: 'dark',
    filters: {
        keyword: '',
        location: 'all',
        specialization: 'all',
        workModes: ['Remote', 'Hybrid', 'On-Site'],
        jobTypes: ['Full-Time', 'Part-Time', 'Contract'],
        urgency: 'all',
        minSalary: 60000,
        sortBy: 'newest'
    }
};

// --- DOM ELEMENTS ---
const elements = {
    jobsContainer: document.getElementById('jobs-grid-container'),
    emptyState: document.getElementById('empty-state'),
    resultsCountText: document.getElementById('results-count-text'),
    totalVacanciesStat: document.getElementById('total-vacancies-stat'),
    statActiveVacancies: document.getElementById('stat-active-vacancies'),
    statLocationsCount: document.getElementById('stat-locations-count'),
    statSpecializationsCount: document.getElementById('stat-specializations-count'),
    statAvgSalary: document.getElementById('stat-avg-salary'),
    
    // Nav Badges
    appsCountBadge: document.getElementById('apps-count-badge'),
    savedCountBadge: document.getElementById('saved-count-badge'),

    // Search Controls
    searchKeyword: document.getElementById('search-keyword'),
    searchLocation: document.getElementById('search-location-select'),
    searchSpecialization: document.getElementById('search-specialization-select'),
    btnSearchTrigger: document.getElementById('btn-search-trigger'),
    specializationPills: document.getElementById('specialization-pills'),

    // Sidebar Controls
    salaryRange: document.getElementById('salary-range'),
    salaryRangeVal: document.getElementById('salary-range-val'),
    urgencyFilter: document.getElementById('urgency-filter'),
    sortSelect: document.getElementById('sort-select'),
    resetFiltersBtn: document.getElementById('reset-filters-btn'),
    clearSearchBtn: document.getElementById('clear-search-btn'),

    // Modals
    jobDetailModal: document.getElementById('job-detail-modal'),
    detailModalBody: document.getElementById('detail-modal-body'),
    closeDetailModalBtn: document.getElementById('close-detail-modal'),

    applicationModal: document.getElementById('application-modal'),
    applicationForm: document.getElementById('application-form'),
    appJobIdInput: document.getElementById('app-job-id'),
    appJobTargetTitle: document.getElementById('app-job-target-title'),
    closeAppModalBtn: document.getElementById('close-app-modal'),
    cancelAppBtn: document.getElementById('cancel-app-btn'),
    fileInput: document.getElementById('applicant-resume'),
    fileChosenText: document.getElementById('file-chosen-text'),

    postJobModal: document.getElementById('post-job-modal'),
    postJobForm: document.getElementById('post-job-form'),
    postJobNavBtn: document.getElementById('post-job-nav-btn'),
    closePostModalBtn: document.getElementById('close-post-modal'),
    cancelPostBtn: document.getElementById('cancel-post-btn'),

    myAppsModal: document.getElementById('my-apps-modal'),
    myAppsContainer: document.getElementById('my-apps-container'),
    openMyAppsBtn: document.getElementById('open-my-apps-btn'),
    openSavedJobsBtn: document.getElementById('open-saved-jobs-btn'),
    closeMyAppsModalBtn: document.getElementById('close-my-apps-modal'),

    themeToggle: document.getElementById('theme-toggle'),
    toastContainer: document.getElementById('toast-container')
};

// --- INITIALIZATION ---
function initApp() {
    loadLocalStorageData();
    setupEventListeners();
    updateThemeUI();
    renderAll();
}

function loadLocalStorageData() {
    // Load Theme
    const savedTheme = localStorage.getItem('nexusjobs_theme');
    if (savedTheme) {
        state.currentTheme = savedTheme;
    }

    // Load Jobs
    const storedJobs = localStorage.getItem('nexusjobs_dataset');
    if (storedJobs) {
        try {
            state.jobs = JSON.parse(storedJobs);
        } catch (e) {
            state.jobs = [...INITIAL_JOBS];
        }
    } else {
        state.jobs = [...INITIAL_JOBS];
        saveJobsToStorage();
    }

    // Load Saved Jobs
    const storedSaved = localStorage.getItem('nexusjobs_saved_ids');
    if (storedSaved) {
        try {
            state.savedJobIds = JSON.parse(storedSaved);
        } catch (e) {
            state.savedJobIds = [];
        }
    }

    // Load Applications
    const storedApps = localStorage.getItem('nexusjobs_applications');
    if (storedApps) {
        try {
            state.applications = JSON.parse(storedApps);
        } catch (e) {
            state.applications = [];
        }
    }
}

function saveJobsToStorage() {
    localStorage.setItem('nexusjobs_dataset', JSON.stringify(state.jobs));
}

function saveSavedJobsToStorage() {
    localStorage.setItem('nexusjobs_saved_ids', JSON.stringify(state.savedJobIds));
}

function saveApplicationsToStorage() {
    localStorage.setItem('nexusjobs_applications', JSON.stringify(state.applications));
}

// --- RENDERING FUNCTIONS ---
function renderAll() {
    renderStats();
    renderFilteredJobs();
    updateBadges();
}

function renderStats() {
    const totalVacancies = state.jobs.reduce((acc, job) => acc + (job.vacancies || 0), 0);
    const uniqueLocations = new Set(state.jobs.map(j => j.location)).size;
    const uniqueSpecs = new Set(state.jobs.map(j => j.specialization)).size;
    
    const avgSalary = Math.round(
        state.jobs.reduce((acc, j) => acc + ((j.salaryMin + j.salaryMax) / 2), 0) / (state.jobs.length || 1)
    );

    elements.totalVacanciesStat.textContent = totalVacancies;
    elements.statActiveVacancies.textContent = totalVacancies;
    elements.statLocationsCount.textContent = uniqueLocations;
    elements.statSpecializationsCount.textContent = uniqueSpecs;
    elements.statAvgSalary.textContent = `$${Math.round(avgSalary / 1000)}k`;
}

function getFilteredJobs() {
    return state.jobs.filter(job => {
        // Keyword Search
        if (state.filters.keyword.trim()) {
            const query = state.filters.keyword.toLowerCase();
            const titleMatch = job.title.toLowerCase().includes(query);
            const companyMatch = job.company.toLowerCase().includes(query);
            const specMatch = job.specialization.toLowerCase().includes(query);
            const tagMatch = job.tags && job.tags.some(t => t.toLowerCase().includes(query));
            const descMatch = job.description.toLowerCase().includes(query);
            if (!titleMatch && !companyMatch && !specMatch && !tagMatch && !descMatch) {
                return false;
            }
        }

        // Location Filter
        if (state.filters.location !== 'all') {
            if (state.filters.location === 'Remote') {
                if (job.workMode !== 'Remote' && !job.location.includes('Remote')) return false;
            } else if (job.location !== state.filters.location) {
                return false;
            }
        }

        // Specialization Filter
        if (state.filters.specialization !== 'all' && job.specialization !== state.filters.specialization) {
            return false;
        }

        // Work Mode Filter
        if (state.filters.workModes.length > 0 && !state.filters.workModes.includes(job.workMode)) {
            return false;
        }

        // Job Type Filter
        if (state.filters.jobTypes.length > 0 && !state.filters.jobTypes.includes(job.jobType)) {
            return false;
        }

        // Urgency Filter
        if (state.filters.urgency === 'urgent' && job.vacancies > 2) return false;
        if (state.filters.urgency === 'multiple' && job.vacancies < 3) return false;

        // Min Salary Filter
        if (job.salaryMax < state.filters.minSalary) return false;

        return true;
    }).sort((a, b) => {
        if (state.filters.sortBy === 'vacancies-desc') {
            return b.vacancies - a.vacancies;
        }
        if (state.filters.sortBy === 'salary-desc') {
            return b.salaryMax - a.salaryMax;
        }
        // default newest
        return new Date(b.postedDate) - new Date(a.postedDate);
    });
}

function renderFilteredJobs() {
    const filteredJobs = getFilteredJobs();
    elements.resultsCountText.textContent = `Showing ${filteredJobs.length} matching vacancy listing${filteredJobs.length === 1 ? '' : 's'}`;

    if (filteredJobs.length === 0) {
        elements.jobsContainer.innerHTML = '';
        elements.emptyState.classList.remove('hidden');
        return;
    }

    elements.emptyState.classList.add('hidden');
    elements.jobsContainer.innerHTML = filteredJobs.map(job => createJobCardHTML(job)).join('');
}

function createJobCardHTML(job) {
    const isSaved = state.savedJobIds.includes(job.id);
    const hasApplied = state.applications.some(app => app.jobId === job.id);
    const isUrgent = job.vacancies <= 2;

    const formattedSalary = `$${(job.salaryMin / 1000).toFixed(0)}k - $${(job.salaryMax / 1000).toFixed(0)}k / yr`;

    return `
        <div class="job-card" data-job-id="${job.id}">
            <div class="card-top">
                <div class="company-badge">${job.company.charAt(0)}</div>
                <div class="job-header-info">
                    <div class="job-header-title-row">
                        <a href="#" class="job-title view-detail-btn" data-id="${job.id}">${escapeHTML(job.title)}</a>
                        <span class="vacancies-badge">
                            <i class="fa-solid ${isUrgent ? 'fa-fire' : 'fa-user-group'}"></i>
                            ${job.vacancies} Open Vacancy${job.vacancies > 1 ? 'ies' : ''}
                        </span>
                    </div>
                    <div class="company-name">
                        <i class="fa-solid fa-building"></i> ${escapeHTML(job.company)} &bull; 
                        <span class="spec-text">${escapeHTML(job.specialization)}</span>
                    </div>
                </div>
                <button class="bookmark-btn ${isSaved ? 'saved' : ''}" data-id="${job.id}" title="${isSaved ? 'Remove Bookmark' : 'Save Job'}">
                    <i class="fa-${isSaved ? 'solid' : 'regular'} fa-bookmark"></i>
                </button>
            </div>

            <div class="job-meta-row">
                <div class="meta-item"><i class="fa-solid fa-location-dot"></i> ${escapeHTML(job.location)}</div>
                <div class="meta-item"><i class="fa-solid fa-briefcase"></i> ${escapeHTML(job.workMode)} (${escapeHTML(job.jobType)})</div>
                <div class="meta-item salary"><i class="fa-solid fa-dollar-sign"></i> ${formattedSalary}</div>
            </div>

            <div class="job-snippet">
                ${escapeHTML(job.description.split('\n')[0])}
            </div>

            <div class="card-bottom">
                <div class="tags-list">
                    ${(job.tags || []).slice(0, 4).map(tag => `<span class="tag">${escapeHTML(tag)}</span>`).join('')}
                </div>
                <div class="card-actions">
                    <button class="btn btn-secondary view-detail-btn" data-id="${job.id}">
                        <i class="fa-solid fa-circle-info"></i> View Details
                    </button>
                    ${hasApplied ? `
                        <button class="btn btn-outline" disabled style="opacity: 0.7; cursor: default;">
                            <i class="fa-solid fa-check"></i> Applied
                        </button>
                    ` : `
                        <button class="btn btn-primary open-apply-modal-btn" data-id="${job.id}">
                            <i class="fa-solid fa-paper-plane"></i> Apply Now
                        </button>
                    `}
                </div>
            </div>
        </div>
    `;
}

function updateBadges() {
    elements.appsCountBadge.textContent = state.applications.length;
    elements.savedCountBadge.textContent = state.savedJobIds.length;
}

// --- EVENT LISTENERS & HANDLERS ---
function setupEventListeners() {
    // Search Button & Text Input
    elements.btnSearchTrigger.addEventListener('click', handleSearch);
    elements.searchKeyword.addEventListener('keyup', (e) => {
        if (e.key === 'Enter') handleSearch();
    });

    elements.searchLocation.addEventListener('change', () => {
        state.filters.location = elements.searchLocation.value;
        renderFilteredJobs();
    });

    elements.searchSpecialization.addEventListener('change', () => {
        state.filters.specialization = elements.searchSpecialization.value;
        updateActivePillUI(elements.searchSpecialization.value);
        renderFilteredJobs();
    });

    // Specialization Pills Click
    elements.specializationPills.addEventListener('click', (e) => {
        const pill = e.target.closest('.pill');
        if (!pill) return;

        const spec = pill.dataset.spec;
        state.filters.specialization = spec;
        elements.searchSpecialization.value = spec;
        updateActivePillUI(spec);
        renderFilteredJobs();
    });

    // Sidebar Work Mode Checkboxes
    document.querySelectorAll('input[name="workMode"]').forEach(cb => {
        cb.addEventListener('change', () => {
            const checked = Array.from(document.querySelectorAll('input[name="workMode"]:checked')).map(c => c.value);
            state.filters.workModes = checked;
            renderFilteredJobs();
        });
    });

    // Sidebar Job Type Checkboxes
    document.querySelectorAll('input[name="jobType"]').forEach(cb => {
        cb.addEventListener('change', () => {
            const checked = Array.from(document.querySelectorAll('input[name="jobType"]:checked')).map(c => c.value);
            state.filters.jobTypes = checked;
            renderFilteredJobs();
        });
    });

    // Urgency Filter
    elements.urgencyFilter.addEventListener('change', () => {
        state.filters.urgency = elements.urgencyFilter.value;
        renderFilteredJobs();
    });

    // Salary Slider
    elements.salaryRange.addEventListener('input', () => {
        state.filters.minSalary = parseInt(elements.salaryRange.value, 10);
        elements.salaryRangeVal.textContent = `$${state.filters.minSalary.toLocaleString()}`;
        renderFilteredJobs();
    });

    // Sort Select
    elements.sortSelect.addEventListener('change', () => {
        state.filters.sortBy = elements.sortSelect.value;
        renderFilteredJobs();
    });

    // Reset & Clear Filters
    elements.resetFiltersBtn.addEventListener('click', resetAllFilters);
    elements.clearSearchBtn.addEventListener('click', resetAllFilters);

    // Grid Container Delegated Clicks (View Details, Apply, Bookmark)
    elements.jobsContainer.addEventListener('click', (e) => {
        const detailBtn = e.target.closest('.view-detail-btn');
        if (detailBtn) {
            e.preventDefault();
            openJobDetailModal(detailBtn.dataset.id);
            return;
        }

        const applyBtn = e.target.closest('.open-apply-modal-btn');
        if (applyBtn) {
            openApplicationModal(applyBtn.dataset.id);
            return;
        }

        const bookmarkBtn = e.target.closest('.bookmark-btn');
        if (bookmarkBtn) {
            toggleBookmark(bookmarkBtn.dataset.id);
            return;
        }
    });

    // Modals Close Events
    elements.closeDetailModalBtn.addEventListener('click', () => closeModal(elements.jobDetailModal));
    elements.closeAppModalBtn.addEventListener('click', () => closeModal(elements.applicationModal));
    elements.cancelAppBtn.addEventListener('click', () => closeModal(elements.applicationModal));
    elements.closePostModalBtn.addEventListener('click', () => closeModal(elements.postJobModal));
    elements.cancelPostBtn.addEventListener('click', () => closeModal(elements.postJobModal));
    elements.closeMyAppsModalBtn.addEventListener('click', () => closeModal(elements.myAppsModal));

    // File Input Display
    elements.fileInput.addEventListener('change', () => {
        if (elements.fileInput.files.length > 0) {
            elements.fileChosenText.textContent = `Attached: ${elements.fileInput.files[0].name}`;
        } else {
            elements.fileChosenText.textContent = 'Click to upload or drop resume here';
        }
    });

    // Nav Modal Triggers
    elements.postJobNavBtn.addEventListener('click', () => openModal(elements.postJobModal));
    elements.openMyAppsBtn.addEventListener('click', (e) => {
        e.preventDefault();
        openMyApplicationsModal();
    });
    elements.openSavedJobsBtn.addEventListener('click', (e) => {
        e.preventDefault();
        filterToSavedJobs();
    });

    // Application Form Submit
    elements.applicationForm.addEventListener('submit', handleApplicationSubmit);

    // Recruiter Post Job Submit
    elements.postJobForm.addEventListener('submit', handlePostJobSubmit);

    // Theme Toggle
    elements.themeToggle.addEventListener('click', toggleTheme);

    // Overlay backdrop clicks
    document.querySelectorAll('.modal-overlay').forEach(overlay => {
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) closeModal(overlay);
        });
    });
}

function handleSearch() {
    state.filters.keyword = elements.searchKeyword.value;
    renderFilteredJobs();
}

function updateActivePillUI(spec) {
    document.querySelectorAll('.pill').forEach(pill => {
        if (pill.dataset.spec === spec) {
            pill.classList.add('active');
        } else {
            pill.classList.remove('active');
        }
    });
}

function resetAllFilters() {
    state.filters = {
        keyword: '',
        location: 'all',
        specialization: 'all',
        workModes: ['Remote', 'Hybrid', 'On-Site'],
        jobTypes: ['Full-Time', 'Part-Time', 'Contract'],
        urgency: 'all',
        minSalary: 60000,
        sortBy: 'newest'
    };

    elements.searchKeyword.value = '';
    elements.searchLocation.value = 'all';
    elements.searchSpecialization.value = 'all';
    elements.urgencyFilter.value = 'all';
    elements.salaryRange.value = 60000;
    elements.salaryRangeVal.textContent = '$60,000';
    elements.sortSelect.value = 'newest';

    document.querySelectorAll('input[name="workMode"]').forEach(cb => cb.checked = true);
    document.querySelectorAll('input[name="jobType"]').forEach(cb => cb.checked = true);
    updateActivePillUI('all');

    renderFilteredJobs();
    showToast('Filters have been reset', 'info');
}

function toggleBookmark(jobId) {
    const idx = state.savedJobIds.indexOf(jobId);
    if (idx > -1) {
        state.savedJobIds.splice(idx, 1);
        showToast('Removed job from bookmarks', 'info');
    } else {
        state.savedJobIds.push(jobId);
        showToast('Saved vacancy to your bookmarks', 'success');
    }
    saveSavedJobsToStorage();
    renderFilteredJobs();
    updateBadges();
}

function filterToSavedJobs() {
    if (state.savedJobIds.length === 0) {
        showToast('You have no saved jobs yet!', 'info');
        return;
    }
    elements.searchKeyword.value = '';
    state.filters.keyword = '';
    state.filters.specialization = 'all';
    renderFilteredJobs();
    showToast(`Viewing your ${state.savedJobIds.length} saved jobs`, 'info');
}

// --- MODAL CONTROLLERS ---
function openModal(modal) {
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

function closeModal(modal) {
    modal.classList.add('hidden');
    document.body.style.overflow = '';
}

function openJobDetailModal(jobId) {
    const job = state.jobs.find(j => j.id === jobId);
    if (!job) return;

    const isSaved = state.savedJobIds.includes(job.id);
    const hasApplied = state.applications.some(app => app.jobId === job.id);
    const formattedSalary = `$${(job.salaryMin / 1000).toFixed(0)}k - $${(job.salaryMax / 1000).toFixed(0)}k / year`;

    elements.detailModalBody.innerHTML = `
        <div class="detail-header-card">
            <div>
                <h2 class="detail-title">${escapeHTML(job.title)}</h2>
                <div class="detail-company"><i class="fa-solid fa-building"></i> ${escapeHTML(job.company)}</div>
            </div>
            <div class="vacancies-badge" style="font-size: 0.9rem; padding: 0.4rem 0.85rem;">
                <i class="fa-solid fa-fire"></i> ${job.vacancies} Open Vacanc${job.vacancies > 1 ? 'ies' : 'y'}
            </div>
        </div>

        <div class="detail-grid">
            <div class="detail-main">
                <h4 class="detail-section-title"><i class="fa-solid fa-file-lines"></i> Detailed Job Description</h4>
                <div class="detail-text">${escapeHTML(job.description)}</div>

                ${job.perks ? `
                    <h4 class="detail-section-title"><i class="fa-solid fa-gift"></i> Compensation & Benefits</h4>
                    <ul style="color: var(--text-muted); padding-left: 1.2rem; font-size: 0.95rem; line-height: 1.7;">
                        ${job.perks.map(p => `<li>${escapeHTML(p)}</li>`).join('')}
                    </ul>
                ` : ''}

                <h4 class="detail-section-title"><i class="fa-solid fa-tags"></i> Key Tech Stack & Specialization</h4>
                <div class="tags-list" style="margin-top: 0.5rem;">
                    ${(job.tags || []).map(t => `<span class="tag" style="font-size: 0.85rem;">${escapeHTML(t)}</span>`).join('')}
                </div>
            </div>

            <div class="detail-sidebar-box">
                <div class="detail-stat-item">
                    <span class="detail-stat-label">Specialization</span>
                    <span class="detail-stat-value">${escapeHTML(job.specialization)}</span>
                </div>
                <div class="detail-stat-item">
                    <span class="detail-stat-label">Location & Work Mode</span>
                    <span class="detail-stat-value">${escapeHTML(job.location)} (${escapeHTML(job.workMode)})</span>
                </div>
                <div class="detail-stat-item">
                    <span class="detail-stat-label">Employment Type</span>
                    <span class="detail-stat-value">${escapeHTML(job.jobType)}</span>
                </div>
                <div class="detail-stat-item">
                    <span class="detail-stat-label">Salary Range</span>
                    <span class="detail-stat-value" style="color: var(--accent-primary);">${formattedSalary}</span>
                </div>

                <div style="margin-top: 1rem; display: flex; flex-direction: column; gap: 0.75rem;">
                    ${hasApplied ? `
                        <button class="btn btn-outline" disabled style="width: 100%;">
                            <i class="fa-solid fa-check"></i> Already Applied
                        </button>
                    ` : `
                        <button class="btn btn-primary" onclick="closeModal(elements.jobDetailModal); openApplicationModal('${job.id}');">
                            <i class="fa-solid fa-paper-plane"></i> Apply for Vacancy
                        </button>
                    `}
                    <button class="btn btn-secondary" onclick="toggleBookmark('${job.id}'); openJobDetailModal('${job.id}');">
                        <i class="fa-${isSaved ? 'solid' : 'regular'} fa-bookmark"></i> ${isSaved ? 'Remove Saved' : 'Save Vacancy'}
                    </button>
                </div>
            </div>
        </div>
    `;

    openModal(elements.jobDetailModal);
}

function openApplicationModal(jobId) {
    const job = state.jobs.find(j => j.id === jobId);
    if (!job) return;

    elements.appJobIdInput.value = job.id;
    elements.appJobTargetTitle.textContent = `${job.title} — ${job.company} (${job.vacancies} vacancies remaining)`;
    elements.fileChosenText.textContent = 'Click to upload or drop resume here';
    elements.applicationForm.reset();

    openModal(elements.applicationModal);
}

function handleApplicationSubmit(e) {
    e.preventDefault();
    const jobId = elements.appJobIdInput.value;
    const name = document.getElementById('applicant-name').value;
    const email = document.getElementById('applicant-email').value;
    const phone = document.getElementById('applicant-phone').value;
    const exp = document.getElementById('applicant-exp').value;
    const cover = document.getElementById('applicant-cover').value;
    const file = elements.fileInput.files[0] ? elements.fileInput.files[0].name : 'resume_candidate.pdf';

    const job = state.jobs.find(j => j.id === jobId);
    if (!job) return;

    const newApp = {
        id: 'app-' + Date.now(),
        jobId: job.id,
        jobTitle: job.title,
        company: job.company,
        location: job.location,
        specialization: job.specialization,
        applicantName: name,
        applicantEmail: email,
        phone: phone,
        experience: exp,
        coverNote: cover,
        resumeName: file,
        appliedDate: new Date().toISOString().split('T')[0],
        status: 'Submitted'
    };

    state.applications.unshift(newApp);
    saveApplicationsToStorage();

    closeModal(elements.applicationModal);
    renderAll();
    showToast(`Application submitted successfully for ${job.title}!`, 'success');
}

function handlePostJobSubmit(e) {
    e.preventDefault();
    const title = document.getElementById('post-title').value;
    const company = document.getElementById('post-company').value;
    const specialization = document.getElementById('post-specialization').value;
    const location = document.getElementById('post-location').value;
    const vacancies = parseInt(document.getElementById('post-vacancies').value, 10) || 1;
    const workMode = document.getElementById('post-workmode').value;
    const jobType = document.getElementById('post-jobtype').value;
    const salaryMin = parseInt(document.getElementById('post-salary-min').value, 10) || 100000;
    const salaryMax = parseInt(document.getElementById('post-salary-max').value, 10) || 150000;
    const tagsStr = document.getElementById('post-tags').value;
    const description = document.getElementById('post-description').value;

    const tags = tagsStr.split(',').map(t => t.trim()).filter(Boolean);

    const newJob = {
        id: 'job-' + Date.now(),
        title,
        company,
        specialization,
        location,
        workMode,
        jobType,
        vacancies,
        salaryMin,
        salaryMax,
        postedDate: new Date().toISOString().split('T')[0],
        tags: tags.length > 0 ? tags : [specialization],
        description,
        perks: ["Competitive Package", "Flexible Hours", "Health Coverage"]
    };

    state.jobs.unshift(newJob);
    saveJobsToStorage();

    elements.postJobForm.reset();
    closeModal(elements.postJobModal);
    renderAll();
    showToast(`Published new vacancy for ${title} with ${vacancies} open position(s)!`, 'success');
}

function openMyApplicationsModal() {
    if (state.applications.length === 0) {
        elements.myAppsContainer.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon"><i class="fa-solid fa-paper-plane"></i></div>
                <h3>No Applications Yet</h3>
                <p>You have not submitted applications to any open vacancies.</p>
            </div>
        `;
    } else {
        elements.myAppsContainer.innerHTML = state.applications.map(app => `
            <div class="app-item-card">
                <div>
                    <h4 style="font-size: 1.1rem; color: var(--text-main);">${escapeHTML(app.jobTitle)}</h4>
                    <div style="font-size: 0.85rem; color: var(--text-muted); margin-top: 0.2rem;">
                        <i class="fa-solid fa-building"></i> ${escapeHTML(app.company)} &bull; 
                        <i class="fa-solid fa-location-dot"></i> ${escapeHTML(app.location)}
                    </div>
                    <div style="font-size: 0.8rem; color: var(--text-dim); margin-top: 0.4rem;">
                        Applied on: ${app.appliedDate} | Resume: ${escapeHTML(app.resumeName)}
                    </div>
                </div>
                <div>
                    <span class="app-status-badge status-submitted"><i class="fa-solid fa-spinner"></i> ${app.status}</span>
                </div>
            </div>
        `).join('');
    }

    openModal(elements.myAppsModal);
}

// --- THEME TOGGLE ---
function toggleTheme() {
    state.currentTheme = state.currentTheme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('nexusjobs_theme', state.currentTheme);
    updateThemeUI();
}

function updateThemeUI() {
    document.documentElement.setAttribute('data-theme', state.currentTheme);
    elements.themeToggle.innerHTML = state.currentTheme === 'dark' 
        ? '<i class="fa-solid fa-sun"></i>' 
        : '<i class="fa-solid fa-moon"></i>';
}

// --- TOAST NOTIFICATIONS ---
function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `
        <i class="toast-icon fa-solid ${type === 'success' ? 'fa-circle-check' : 'fa-circle-info'}"></i>
        <span>${escapeHTML(message)}</span>
    `;
    elements.toastContainer.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(10px)';
        toast.style.transition = 'all 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

function escapeHTML(str) {
    if (!str) return '';
    return str.replace(/[&<>'"]/g, 
        tag => ({
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            "'": '&#39;',
            '"': '&quot;'
        }[tag] || tag)
    );
}

// Global scope bindings for inline HTML onclick handlers
window.closeModal = closeModal;
window.openApplicationModal = openApplicationModal;
window.toggleBookmark = toggleBookmark;
window.openJobDetailModal = openJobDetailModal;

// Run Init
document.addEventListener('DOMContentLoaded', initApp);
