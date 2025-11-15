/**
 * MODÈLE - Gestion des données
 */
class LandingModel {
    constructor() {
        this.features = [
            {
                id: 1,
                title: 'Expert Instructors',
                description: 'Learn from industry professionals with years of experience in AI, robotics, and IoT development.',
                icon: '🎓'
            },
            {
                id: 2,
                title: 'Hands-On Projects',
                description: 'Build real applications and robots while learning. Theory meets practice in every course.',
                icon: '💻'
            },
            {
                id: 3,
                title: 'Industry Recognition',
                description: 'Earn certificates recognized by leading tech companies worldwide.',
                icon: '🏆'
            }
        ];
        this.courses = this.extractCoursesFromView();
    }

    extractCoursesFromView() {
        const cards = document.querySelectorAll('.course-card');
        const courses = [];

        cards.forEach(card => {
            const id = parseInt(card.getAttribute('data-course-id'));
            const title = card.querySelector('.course-title').textContent;
            const description = card.querySelector('.course-description').textContent;

            courses.push({
                id,
                title,
                description
            });
        });

        return courses;
    }

    getFeatures() {
        return this.features;
    }

    getAllCourses() {
        return this.courses;
    }

    getCourseById(id) {
        return this.courses.find(course => course.id === id) || null;
    }
}

/**
 * VUE - Gestion de l'affichage
 */
class LandingView {
    constructor() {
        this.initEventListeners();
    }

    initEventListeners() {
        // Navigation smooth scroll
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });

        // Button actions
        const exploreBtn = document.querySelector('.btn-explore');
        const learnBtn = document.querySelector('.btn-learn');

        if (exploreBtn) {
            exploreBtn.addEventListener('click', () => {
                document.querySelector('#courses').scrollIntoView({
                    behavior: 'smooth'
                });
            });
        }

        if (learnBtn) {
            learnBtn.addEventListener('click', () => {
                alert('Welcome to TechEdu! Start your learning journey today.');
            });
        }

        // Course card clicks
        const courseCards = document.querySelectorAll('.course-card');
        courseCards.forEach(card => {
            card.addEventListener('click', () => {
                const courseId = parseInt(card.getAttribute('data-course-id'));
                console.log('Course clicked:', courseId);
            });
        });
    }

    toggleTheme(isDark) {
        document.body.setAttribute('data-theme', isDark ? 'dark' : 'light');
        const themeToggle = document.getElementById('themeToggle');
        if (themeToggle) {
            const icon = themeToggle.querySelector('.theme-icon');
            const text = themeToggle.querySelector('span:last-child');
            if (icon && text) {
                icon.textContent = isDark ? '🌙' : '☀️';
                text.textContent = isDark ? 'Dark Mode' : 'Light Mode';
            }
        }
    }
}

/**
 * CONTRÔLEUR - Logique métier
 */
class LandingController {
    constructor(model, view) {
        this.model = model;
        this.view = view;
        this.currentTheme = 'light';
        this.init();
    }

    init() {
        // Gère le toggle du thème
        const themeToggle = document.getElementById('themeToggle');
        if (themeToggle) {
            themeToggle.addEventListener('click', () => {
                this.toggleTheme();
            });
        }

        // Restaurer le thème sauvegardé
        const savedTheme = localStorage.getItem('theme') || 'light';
        if (savedTheme === 'dark') {
            this.toggleTheme();
        }

        console.log('Landing Page MVC initialisé avec succès!');
        console.log('Features disponibles:', this.model.getFeatures());
        console.log('Cours disponibles:', this.model.getAllCourses());
    }

    toggleTheme() {
        this.currentTheme = this.currentTheme === 'light' ? 'dark' : 'light';
        this.view.toggleTheme(this.currentTheme === 'dark');
        localStorage.setItem('theme', this.currentTheme);
    }
}

// Initialisation de l'application MVC
document.addEventListener('DOMContentLoaded', () => {
    const model = new LandingModel();
    const view = new LandingView();
    const controller = new LandingController(model, view);

    window.landingController = controller;
});
