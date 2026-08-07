// ================ ПОРТФОЛИО ДАННЫЕ ================

const portfolioItems = [
    { title: 'TechBrand Pro', type: 'Реклама', duration: '30 сек' },
    { title: 'KidVerse Мультфильм', type: 'Мультфильм', duration: '5 мин' },
    { title: 'LuxBeauty Ролики', type: 'Социальное', duration: '15 сек' },
    { title: 'CloudFlow Pitch', type: 'Презентация', duration: '2 мин' },
    { title: 'FreshLife Launch', type: 'Реклама', duration: '30 сек' },
    { title: 'DataMastery Курс', type: 'Обучающее', duration: '3-5 мин' },
    { title: 'Fashion Week Video', type: 'Реклама', duration: '60 сек' },
    { title: 'AI Character Animation', type: 'Мультфильм', duration: '4 мин' },
];

// ================ ИНИЦИАЛИЗАЦИЯ ================

document.addEventListener('DOMContentLoaded', () => {
    initCarousel();
    initCursorFollower();
    initParticles();
    initFormSubmit();
    setupScrollAnimations();
});

// ================ CAROUSEL ПОРТФОЛИО ================

function initCarousel() {
    const carousel = document.getElementById('carousel');
    
    // Клонируем элементы для бесконечного скролла
    portfolioItems.forEach((item, index) => {
        const itemEl = createPortfolioItem(item);
        carousel.appendChild(itemEl);
    });

    // Добавляем клоны в начало для плавного цикла
    portfolioItems.forEach((item, index) => {
        const itemEl = createPortfolioItem(item);
        carousel.appendChild(itemEl.cloneNode(true));
    });
}

function createPortfolioItem(item) {
    const div = document.createElement('div');
    div.className = 'portfolio-item';
    div.innerHTML = `
        <div class="portfolio-item-title">${item.title}</div>
        <div class="portfolio-item-type">${item.type} • ${item.duration}</div>
    `;
    return div;
}

function moveCarousel(direction) {
    const carousel = document.getElementById('carousel');
    const itemWidth = 200 + 24; // width + gap
    carousel.style.animation = 'none';
    carousel.offsetHeight; // trigger reflow
    
    const currentTransform = getComputedStyle(carousel).transform;
    const currentValue = currentTransform === 'none' ? 0 : parseInt(currentTransform.split('(')[1]);
    
    carousel.style.transform = `translateX(${currentValue + direction * itemWidth}px)`;
}

// ================ CURSOR FOLLOWER ================

function initCursorFollower() {
    const follower = document.querySelector('.cursor-follower');
    let mouseX = 0;
    let mouseY = 0;
    let followerX = 0;
    let followerY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        follower.classList.add('active');
    });

    function animate() {
        followerX += (mouseX - followerX) * 0.2;
        followerY += (mouseY - followerY) * 0.2;

        follower.style.left = followerX - 10 + 'px';
        follower.style.top = followerY - 10 + 'px';

        requestAnimationFrame(animate);
    }

    animate();
}

// ================ ЧАСТИЦЫ ================

function initParticles() {
    const particlesContainer = document.querySelector('.particles');
    const particleCount = 50;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        const size = Math.random() * 2 + 1;
        const x = Math.random() * window.innerWidth;
        const y = Math.random() * window.innerHeight;
        const duration = Math.random() * 3 + 2;
        const delay = Math.random() * 2;

        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        particle.style.left = x + 'px';
        particle.style.top = y + 'px';
        particle.style.animation = `float ${duration}s infinite ease-in-out`;
        particle.style.animationDelay = delay + 's';

        particlesContainer.appendChild(particle);
    }

    // Добавляем keyframes для анимации частиц
    const style = document.createElement('style');
    style.textContent = `
        @keyframes float {
            0%, 100% {
                transform: translateY(0px) translateX(0px);
                opacity: 0.5;
            }
            50% {
                transform: translateY(-20px) translateX(20px);
                opacity: 1;
            }
        }
    `;
    document.head.appendChild(style);
}

// ================ ФОРМА ================

function initFormSubmit() {
    const form = document.getElementById('contactForm');
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Получаем данные
        const formData = new FormData(form);
        const name = form.querySelector('input[type="text"]').value;
        const email = form.querySelector('input[type="email"]').value;
        const message = form.querySelector('textarea').value;

        // Показываем успешное сообщение
        const btn = form.querySelector('button');
        const originalText = btn.textContent;
        btn.textContent = '✓ Отправлено!';
        btn.style.background = 'rgba(0, 217, 255, 0.3)';

        // Очищаем форму
        form.reset();

        // Возвращаем исходное состояние кнопки через 3 секунды
        setTimeout(() => {
            btn.textContent = originalText;
            btn.style.background = '';
        }, 3000);

        // Здесь можно добавить отправку на сервер
        console.log('Form submitted:', { name, email, message });
    });
}

// ================ SCROLL ANIMATIONS ================

function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fade-in-up 0.8s ease forwards';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Наблюдаем за элементами которые должны загружаться при скролле
    document.querySelectorAll('.service-card, .case-card, .process-step, .offer-item').forEach(el => {
        observer.observe(el);
    });
}

// ================ SMOOTH SCROLL ================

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

// ================ ПАРЛЛАКС ЭФФЕКТ ================

window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const starsBg = document.querySelector('.stars-bg');
    
    if (starsBg) {
        starsBg.style.backgroundPosition = `${scrolled * 0.5}px ${scrolled * 0.5}px`;
    }
});

// ================ АДАПТИВНОСТЬ NAVBAR ================

const navbar = document.querySelector('.navbar');
let lastScrollTop = 0;

window.addEventListener('scroll', () => {
    let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (scrollTop > 100) {
        navbar.style.boxShadow = '0 0 20px rgba(0, 217, 255, 0.2)';
    } else {
        navbar.style.boxShadow = 'none';
    }
    
    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
});

// ================ ОПТИМИЗАЦИЯ ПРОИЗВОДИТЕЛЬНОСТИ ================

// Используем requestAnimationFrame для плавных анимаций
let ticking = false;

function updateOnScroll() {
    ticking = false;
}

window.addEventListener('scroll', () => {
    if (!ticking) {
        window.requestAnimationFrame(updateOnScroll);
        ticking = true;
    }
}, { passive: true });

// Кэширование DOM элементов
const domCache = {
    carousel: document.getElementById('carousel'),
    contactForm: document.getElementById('contactForm'),
    cursorFollower: document.querySelector('.cursor-follower'),
};

// ================ ДОПОЛНИТЕЛЬНЫЕ АНИМАЦИИ ================

// Добавляем класс при наведении на интерактивные элементы
document.querySelectorAll('.btn, .service-card, .case-card').forEach(el => {
    el.addEventListener('mouseenter', function() {
        this.style.cursor = 'pointer';
    });
});

// Плавная загрузка страницы
window.addEventListener('load', () => {
    document.body.style.opacity = '1';
});

document.body.style.opacity = '0';
document.body.style.transition = 'opacity 0.5s ease';
document.addEventListener('DOMContentLoaded', () => {
    document.body.style.opacity = '1';
});

// ================ COUNTER ANIMATION ДЛЯ ЧИСЕЛ ================

function animateCounter(element, target, duration = 2000) {
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;

    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target.toLocaleString();
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current).toLocaleString();
        }
    }, 16);
}

// ================ ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ ================

// Функция для получения случайного цвета из палитры
function getRandomNeonColor() {
    const colors = [
        'rgba(0, 217, 255, 0.5)',
        'rgba(255, 0, 110, 0.5)',
        'rgba(131, 56, 236, 0.5)',
        'rgba(255, 190, 11, 0.5)'
    ];
    return colors[Math.floor(Math.random() * colors.length)];
}

// Функция для проверки мобильного устройства
function isMobile() {
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
}

// Отключаем тяжёлые анимации на мобилке для производительности
if (isMobile()) {
    document.documentElement.style.setProperty('--animation-duration', '0.1s');
}

// ================ ЗАГРУЗКА ШРИФТОВ ================

// Оптимизируем загрузку шрифтов
const fontLinks = document.createElement('link');
fontLinks.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;900&family=Space+Mono:wght@400;700&display=swap';
fontLinks.rel = 'stylesheet';
document.head.appendChild(fontLinks);
