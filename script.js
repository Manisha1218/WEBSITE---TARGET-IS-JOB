// Job Data
const jobsData = [
    {
        id: 1,
        title: "Senior Frontend Developer",
        company: "TechCorp Inc.",
        logo: "TC",
        category: "technology",
        type: "full-time",
        location: "San Francisco, CA",
        salary: "$120,000 - $150,000",
        posted: "2 days ago",
        description: "We are looking for an experienced Frontend Developer to join our team. You will be responsible for building and maintaining user interfaces for our web applications.",
        requirements: [
            "5+ years of experience with React, Vue, or Angular",
            "Strong proficiency in JavaScript, HTML, and CSS",
            "Experience with modern frontend build tools",
            "Knowledge of responsive design principles",
            "Excellent problem-solving skills"
        ],
        benefits: [
            "Competitive salary and equity",
            "Health, dental, and vision insurance",
            "Flexible work hours",
            "Remote work options",
            "Professional development budget"
        ]
    },
    {
        id: 2,
        title: "UX/UI Designer",
        company: "DesignHub",
        logo: "DH",
        category: "design",
        type: "full-time",
        location: "New York, NY",
        salary: "$90,000 - $120,000",
        posted: "1 day ago",
        description: "Join our creative team as a UX/UI Designer. You will create beautiful and intuitive user experiences for our digital products.",
        requirements: [
            "3+ years of UX/UI design experience",
            "Proficiency in Figma, Sketch, or Adobe XD",
            "Strong portfolio showcasing design process",
            "Understanding of user-centered design principles",
            "Experience with design systems"
        ],
        benefits: [
            "Creative work environment",
            "Latest design tools and equipment",
            "Collaborative team culture",
            "Health benefits",
            "Annual design conference attendance"
        ]
    },
    {
        id: 3,
        title: "Digital Marketing Manager",
        company: "GrowthLabs",
        logo: "GL",
        category: "marketing",
        type: "full-time",
        location: "Austin, TX",
        salary: "$85,000 - $110,000",
        posted: "3 days ago",
        description: "Lead our digital marketing efforts and drive growth through innovative campaigns and strategies.",
        requirements: [
            "4+ years of digital marketing experience",
            "Experience with SEO, SEM, and social media marketing",
            "Strong analytical skills",
            "Proficiency in marketing automation tools",
            "Excellent communication skills"
        ],
        benefits: [
            "Performance bonuses",
            "Marketing tool subscriptions",
            "Flexible PTO",
            "Remote work flexibility",
            "Career growth opportunities"
        ]
    },
    {
        id: 4,
        title: "Financial Analyst",
        company: "FinanceFirst",
        logo: "FF",
        category: "finance",
        type: "full-time",
        location: "Chicago, IL",
        salary: "$95,000 - $125,000",
        posted: "1 week ago",
        description: "Analyze financial data and provide insights to support strategic business decisions.",
        requirements: [
            "Bachelor's degree in Finance or related field",
            "3+ years of financial analysis experience",
            "Strong Excel and financial modeling skills",
            "Experience with financial software",
            "CPA or CFA certification preferred"
        ],
        benefits: [
            "Competitive compensation",
            "401(k) matching",
            "Professional certifications support",
            "Health and wellness benefits",
            "Bonus structure"
        ]
    },
    {
        id: 5,
        title: "Registered Nurse",
        company: "CareHealth",
        logo: "CH",
        category: "healthcare",
        type: "full-time",
        location: "Boston, MA",
        salary: "$70,000 - $90,000",
        posted: "4 days ago",
        description: "Provide compassionate patient care and support our healthcare team in delivering excellent medical services.",
        requirements: [
            "Active RN license",
            "BSN preferred",
            "2+ years of nursing experience",
            "BLS and ACLS certification",
            "Strong patient care skills"
        ],
        benefits: [
            "Competitive nursing salary",
            "Shift differentials",
            "Comprehensive health benefits",
            "Continuing education support",
            "Sign-on bonus"
        ]
    },
    {
        id: 6,
        title: "Online Math Tutor",
        company: "EduConnect",
        logo: "EC",
        category: "education",
        type: "part-time",
        location: "Remote",
        salary: "$30 - $50/hour",
        posted: "2 days ago",
        description: "Help students excel in mathematics through engaging online tutoring sessions.",
        requirements: [
            "Bachelor's degree in Mathematics or Education",
            "Teaching or tutoring experience",
            "Strong communication skills",
            "Reliable internet connection",
            "Patience and enthusiasm for teaching"
        ],
        benefits: [
            "Flexible scheduling",
            "Work from anywhere",
            "Competitive hourly rate",
            "Training and support provided",
            "Opportunity to make a difference"
        ]
    },
    {
        id: 7,
        title: "Backend Developer",
        company: "CloudTech",
        logo: "CT",
        category: "technology",
        type: "remote",
        location: "Remote",
        salary: "$130,000 - $160,000",
        posted: "5 days ago",
        description: "Build scalable backend systems and APIs for our cloud-based platform.",
        requirements: [
            "5+ years of backend development experience",
            "Proficiency in Python, Node.js, or Go",
            "Experience with cloud services (AWS, GCP, Azure)",
            "Database design and optimization skills",
            "Knowledge of microservices architecture"
        ],
        benefits: [
            "Fully remote work",
            "Stock options",
            "Home office stipend",
            "Unlimited PTO",
            "Learning and development budget"
        ]
    },
    {
        id: 8,
        title: "Graphic Designer",
        company: "CreativeStudio",
        logo: "CS",
        category: "design",
        type: "contract",
        location: "Los Angeles, CA",
        salary: "$60 - $80/hour",
        posted: "1 day ago",
        description: "Create stunning visual content for various marketing campaigns and brand materials.",
        requirements: [
            "3+ years of graphic design experience",
            "Proficiency in Adobe Creative Suite",
            "Strong portfolio of design work",
            "Ability to work under tight deadlines",
            "Understanding of brand guidelines"
        ],
        benefits: [
            "Flexible contract terms",
            "Creative freedom",
            "Diverse project portfolio",
            "Competitive hourly rate",
            "Potential for long-term collaboration"
        ]
    },
    {
        id: 9,
        title: "Content Marketing Specialist",
        company: "ContentKing",
        logo: "CK",
        category: "marketing",
        type: "full-time",
        location: "Seattle, WA",
        salary: "$65,000 - $85,000",
        posted: "3 days ago",
        description: "Create compelling content that engages our audience and drives brand awareness.",
        requirements: [
            "2+ years of content marketing experience",
            "Excellent writing and editing skills",
            "SEO knowledge",
            "Experience with content management systems",
            "Creative mindset"
        ],
        benefits: [
            "Creative work environment",
            "Content creation tools",
            "Professional development",
            "Health benefits",
            "Flexible work schedule"
        ]
    },
    {
        id: 10,
        title: "Investment Banker",
        company: "CapitalPartners",
        logo: "CP",
        category: "finance",
        type: "full-time",
        location: "New York, NY",
        salary: "$150,000 - $250,000",
        posted: "1 week ago",
        description: "Advise clients on financial transactions and help them achieve their strategic goals.",
        requirements: [
            "MBA or equivalent experience",
            "3+ years of investment banking experience",
            "Strong financial modeling skills",
            "Excellent analytical abilities",
            "Client management experience"
        ],
        benefits: [
            "High earning potential",
            "Performance bonuses",
            "Prestigious work environment",
            "Networking opportunities",
            "Career advancement"
        ]
    },
    {
        id: 11,
        title: "Physical Therapist",
        company: "RehabPlus",
        logo: "RP",
        category: "healthcare",
        type: "full-time",
        location: "Miami, FL",
        salary: "$75,000 - $95,000",
        posted: "6 days ago",
        description: "Help patients recover and improve their physical function through personalized therapy programs.",
        requirements: [
            "Doctor of Physical Therapy degree",
            "State PT license",
            "2+ years of clinical experience",
            "Strong patient communication skills",
            "Knowledge of rehabilitation techniques"
        ],
        benefits: [
            "Competitive salary",
            "Sign-on bonus",
            "Continuing education allowance",
            "Comprehensive benefits",
            "Work-life balance"
        ]
    },
    {
        id: 12,
        title: "English Teacher",
        company: "GlobalEnglish",
        logo: "GE",
        category: "education",
        type: "remote",
        location: "Remote",
        salary: "$40,000 - $55,000",
        posted: "4 days ago",
        description: "Teach English to students worldwide through interactive online lessons.",
        requirements: [
            "TEFL/TESOL certification",
            "Bachelor's degree",
            "Native or near-native English proficiency",
            "Teaching experience preferred",
            "Reliable technology setup"
        ],
        benefits: [
            "Work from home",
            "Flexible hours",
            "International student base",
            "Training provided",
            "Cultural exchange opportunity"
        ]
    }
];

// Cart State
let cart = [];

// DOM Elements
const jobsGrid = document.getElementById('jobsGrid');
const cartBtn = document.getElementById('cartBtn');
const cartModal = document.getElementById('cartModal');
const closeCartBtn = document.getElementById('closeCartBtn');
const cartItems = document.getElementById('cartItems');
const cartEmpty = document.getElementById('cartEmpty');
const cartTotal = document.getElementById('cartTotal');
const checkoutBtn = document.getElementById('checkoutBtn');
const jobModal = document.getElementById('jobModal');
const closeJobModalBtn = document.getElementById('closeJobModalBtn');
const loginModal = document.getElementById('loginModal');
const closeLoginBtn = document.getElementById('closeLoginBtn');
const signupModal = document.getElementById('signupModal');
const closeSignupBtn = document.getElementById('closeSignupBtn');
const loginBtn = document.getElementById('loginBtn');
const signupBtn = document.getElementById('signupBtn');
const switchToSignup = document.getElementById('switchToSignup');
const switchToLogin = document.getElementById('switchToLogin');
const searchBtn = document.getElementById('searchBtn');
const searchInput = document.getElementById('searchInput');
const locationInput = document.getElementById('locationInput');
const categoryFilter = document.getElementById('categoryFilter');
const typeFilter = document.getElementById('typeFilter');
const sortFilter = document.getElementById('sortFilter');
const loadMoreBtn = document.getElementById('loadMoreBtn');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderJobs(jobsData);
    setupEventListeners();
});

// Render Jobs
function renderJobs(jobs) {
    jobsGrid.innerHTML = '';
    
    jobs.forEach(job => {
        const jobCard = document.createElement('div');
        jobCard.className = 'job-card';
        jobCard.innerHTML = `
            <div class="job-header">
                <div class="job-logo">${job.logo}</div>
                <span class="job-type">${job.type}</span>
            </div>
            <h3 class="job-title">${job.title}</h3>
            <p class="job-company">${job.company}</p>
            <div class="job-details">
                <div class="job-detail">
                    <i class="fas fa-map-marker-alt"></i>
                    <span>${job.location}</span>
                </div>
                <div class="job-detail">
                    <i class="fas fa-clock"></i>
                    <span>${job.posted}</span>
                </div>
            </div>
            <div class="job-salary">${job.salary}</div>
            <div class="job-footer">
                <span class="job-posted">${job.posted}</span>
                <button class="apply-btn" onclick="addToCart(${job.id})">
                    <i class="fas fa-plus"></i> Apply
                </button>
            </div>
        `;
        
        jobCard.addEventListener('click', (e) => {
            if (!e.target.closest('.apply-btn')) {
                showJobDetails(job);
            }
        });
        
        jobsGrid.appendChild(jobCard);
    });
}

// Show Job Details
function showJobDetails(job) {
    const modalBody = document.getElementById('jobModalBody');
    document.getElementById('jobModalTitle').textContent = job.title;
    
    modalBody.innerHTML = `
        <div class="job-meta">
            <div class="job-meta-item">
                <label>Company</label>
                <span>${job.company}</span>
            </div>
            <div class="job-meta-item">
                <label>Location</label>
                <span>${job.location}</span>
            </div>
            <div class="job-meta-item">
                <label>Type</label>
                <span>${job.type}</span>
            </div>
            <div class="job-meta-item">
                <label>Salary</label>
                <span>${job.salary}</span>
            </div>
        </div>
        
        <div class="job-detail-section">
            <h3>Description</h3>
            <p>${job.description}</p>
        </div>
        
        <div class="job-detail-section">
            <h3>Requirements</h3>
            <ul>
                ${job.requirements.map(req => `<li>${req}</li>`).join('')}
            </ul>
        </div>
        
        <div class="job-detail-section">
            <h3>Benefits</h3>
            <ul>
                ${job.benefits.map(benefit => `<li>${benefit}</li>`).join('')}
            </ul>
        </div>
        
        <button class="btn btn-primary btn-block" onclick="addToCart(${job.id}); closeJobModal();">
            <i class="fas fa-plus"></i> Add to Applications
        </button>
    `;
    
    jobModal.classList.add('active');
}

// Close Job Modal
function closeJobModal() {
    jobModal.classList.remove('active');
}

// Add to Cart
function addToCart(jobId) {
    const job = jobsData.find(j => j.id === jobId);
    if (job && !cart.find(item => item.id === jobId)) {
        cart.push(job);
        updateCartUI();
        showNotification(`${job.title} added to applications!`);
    } else if (cart.find(item => item.id === jobId)) {
        showNotification('This job is already in your applications!', 'warning');
    }
}

// Remove from Cart
function removeFromCart(jobId) {
    cart = cart.filter(item => item.id !== jobId);
    updateCartUI();
}

// Update Cart UI
function updateCartUI() {
    const cartCount = document.querySelector('.cart-count');
    cartCount.textContent = cart.length;
    
    if (cart.length === 0) {
        cartItems.style.display = 'none';
        cartEmpty.style.display = 'block';
        checkoutBtn.disabled = true;
    } else {
        cartItems.style.display = 'block';
        cartEmpty.style.display = 'none';
        checkoutBtn.disabled = false;
        
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-info">
                    <h4>${item.title}</h4>
                    <p>${item.company} - ${item.location}</p>
                </div>
                <button class="remove-btn" onclick="removeFromCart(${item.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `).join('');
    }
    
    cartTotal.textContent = cart.length;
}

// Show Notification
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
        <span>${message}</span>
    `;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#10b981' : '#f59e0b'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        z-index: 3000;
        animation: slideInRight 0.3s ease;
        display: flex;
        align-items: center;
        gap: 0.5rem;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Filter Jobs
function filterJobs() {
    const category = categoryFilter.value;
    const type = typeFilter.value;
    const sort = sortFilter.value;
    
    let filteredJobs = [...jobsData];
    
    if (category !== 'all') {
        filteredJobs = filteredJobs.filter(job => job.category === category);
    }
    
    if (type !== 'all') {
        filteredJobs = filteredJobs.filter(job => job.type === type);
    }
    
    // Sort
    switch (sort) {
        case 'salary-high':
            filteredJobs.sort((a, b) => {
                const salaryA = parseInt(a.salary.match(/\d+/g)[1]);
                const salaryB = parseInt(b.salary.match(/\d+/g)[1]);
                return salaryB - salaryA;
            });
            break;
        case 'salary-low':
            filteredJobs.sort((a, b) => {
                const salaryA = parseInt(a.salary.match(/\d+/g)[0]);
                const salaryB = parseInt(b.salary.match(/\d+/g)[0]);
                return salaryA - salaryB;
            });
            break;
        default:
            // Keep original order (newest first)
            break;
    }
    
    renderJobs(filteredJobs);
}

// Search Jobs
function searchJobs() {
    const searchTerm = searchInput.value.toLowerCase();
    const locationTerm = locationInput.value.toLowerCase();
    
    let filteredJobs = jobsData.filter(job => {
        const matchesSearch = job.title.toLowerCase().includes(searchTerm) ||
                            job.company.toLowerCase().includes(searchTerm) ||
                            job.category.toLowerCase().includes(searchTerm);
        const matchesLocation = job.location.toLowerCase().includes(locationTerm);
        
        return matchesSearch && matchesLocation;
    });
    
    renderJobs(filteredJobs);
}

// Setup Event Listeners
function setupEventListeners() {
    // Cart Modal
    cartBtn.addEventListener('click', () => cartModal.classList.add('active'));
    closeCartBtn.addEventListener('click', () => cartModal.classList.remove('active'));
    
    // Job Modal
    closeJobModalBtn.addEventListener('click', closeJobModal);
    
    // Login Modal
    loginBtn.addEventListener('click', () => loginModal.classList.add('active'));
    closeLoginBtn.addEventListener('click', () => loginModal.classList.remove('active'));
    
    // Signup Modal
    signupBtn.addEventListener('click', () => signupModal.classList.add('active'));
    closeSignupBtn.addEventListener('click', () => signupModal.classList.remove('active'));
    
    // Switch between Login and Signup
    switchToSignup.addEventListener('click', (e) => {
        e.preventDefault();
        loginModal.classList.remove('active');
        signupModal.classList.add('active');
    });
    
    switchToLogin.addEventListener('click', (e) => {
        e.preventDefault();
        signupModal.classList.remove('active');
        loginModal.classList.add('active');
    });
    
    // Close modals on outside click
    window.addEventListener('click', (e) => {
        if (e.target === cartModal) cartModal.classList.remove('active');
        if (e.target === jobModal) closeJobModal();
        if (e.target === loginModal) loginModal.classList.remove('active');
        if (e.target === signupModal) signupModal.classList.remove('active');
    });
    
    // Search
    searchBtn.addEventListener('click', searchJobs);
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') searchJobs();
    });
    locationInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') searchJobs();
    });
    
    // Filters
    categoryFilter.addEventListener('change', filterJobs);
    typeFilter.addEventListener('change', filterJobs);
    sortFilter.addEventListener('change', filterJobs);
    
    // Load More
    loadMoreBtn.addEventListener('click', () => {
        showNotification('All jobs are currently displayed!', 'info');
    });
    
    // Checkout
    checkoutBtn.addEventListener('click', () => {
        if (cart.length > 0) {
            showNotification(`Successfully applied to ${cart.length} jobs!`, 'success');
            cart = [];
            updateCartUI();
            cartModal.classList.remove('active');
        }
    });
    
    // Form Submissions
    document.getElementById('loginForm').addEventListener('submit', (e) => {
        e.preventDefault();
        showNotification('Login successful! Welcome back.', 'success');
        loginModal.classList.remove('active');
    });
    
    document.getElementById('signupForm').addEventListener('submit', (e) => {
        e.preventDefault();
        showNotification('Account created successfully! Welcome to TARGET IS JOB.', 'success');
        signupModal.classList.remove('active');
    });
    
    // Category Cards
    document.querySelectorAll('.category-card').forEach(card => {
        card.addEventListener('click', () => {
            const category = card.dataset.category;
            categoryFilter.value = category;
            filterJobs();
            document.getElementById('jobs').scrollIntoView({ behavior: 'smooth' });
        });
    });
    
    // Smooth Scroll for Navigation
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
}

// Add CSS animations for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
