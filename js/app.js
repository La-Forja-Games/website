/**
 * LA FORJA - JavaScript Principal
 * Animaciones y efectos visuales espectaculares
 */

(function() {
    'use strict';

    // Datos de juegos
    const gamesData = [
        {
            id: 1,
            title: 'Forge Quest',
            description: 'Un emocionante juego de aventuras donde forjas tu propio destino. Explora mundos mágicos y crea poderosas armas en tu forja personal.',
            image: null,
            downloads: 1247,
            views: 3891,
            category: 'Aventura'
        },
        {
            id: 2,
            title: 'Spark Legends',
            description: 'Desata el poder de las chispas eléctricas en este juego de acción rápida. Combate épico con mecánicas únicas de combate.',
            image: null,
            downloads: 892,
            views: 2456,
            category: 'Acción'
        },
        {
            id: 3,
            title: 'Lava Runner',
            description: 'Corre, salta y esquiva los peligros de un volcán activo. El tiempo corre y el calor aumenta. ¿Podrás sobrevivir?',
            image: null,
            downloads: 1534,
            views: 4231,
            category: 'Arcade'
        }
    ];

    // ========================================
    // INICIALIZACIÓN
    // ========================================
    
    // Inicialización principal
    function init() {
        initNavbar();
        initParticles();
        initNavToggle();
        updateActiveNav();
        initGames(); // Cargar juegos primero
        // Las scroll animations se inicializan después en initGames
    }
    
    // Asegurar que se ejecute cuando el DOM esté listo
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        // DOM ya está listo, ejecutar inmediatamente
        init();
    }
    
    // También inicializar scroll animations para otros elementos
    window.addEventListener('load', () => {
        initScrollAnimations();
    });

    // ========================================
    // NAVBAR
    // ========================================
    
    function initNavbar() {
        const navbar = document.getElementById('navbar');
        
        window.addEventListener('scroll', () => {
            if (window.scrollY > 100) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }

    function initNavToggle() {
        const toggle = document.getElementById('navToggle');
        const menu = document.getElementById('navMenu');
        
        if (toggle) {
            toggle.addEventListener('click', () => {
                toggle.classList.toggle('active');
                menu.classList.toggle('active');
            });
            
            // Cerrar al hacer click en un link
            const links = menu.querySelectorAll('.nav-link');
            links.forEach(link => {
                link.addEventListener('click', () => {
                    toggle.classList.remove('active');
                    menu.classList.remove('active');
                });
            });
        }
    }

    function updateActiveNav() {
        const currentPage = window.location.pathname.split('/').pop() || 'index.html';
        const navLinks = document.querySelectorAll('.nav-link');
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            const href = link.getAttribute('href');
            if (href === currentPage) {
                link.classList.add('active');
            }
        });
    }

    // ========================================
    // SISTEMA DE PARTÍCULAS
    // ========================================
    
    function initParticles() {
        const particlesContainer = document.getElementById('particles');
        if (!particlesContainer) return;

        const colors = ['#FF8800', '#00FFFF', '#FFFF00'];
        const particleCount = 30;

        for (let i = 0; i < particleCount; i++) {
            createParticle(particlesContainer, colors, i);
        }
    }

    function createParticle(container, colors, index) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        // Color aleatorio
        const color = colors[Math.floor(Math.random() * colors.length)];
        particle.style.backgroundColor = color;
        particle.style.boxShadow = `0 0 10px ${color}`;
        
        // Tamaño aleatorio
        const size = 3 + Math.random() * 4;
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        
        // Posición inicial aleatoria
        particle.style.left = Math.random() * 100 + '%';
        
        // Animación con delay aleatorio
        const delay = Math.random() * 5;
        const duration = 15 + Math.random() * 10;
        particle.style.animationDelay = delay + 's';
        particle.style.animationDuration = duration + 's';
        
        // Variación en la animación
        if (index % 3 === 0) {
            particle.style.animationName = 'particleFloat';
        } else if (index % 3 === 1) {
            // Segunda variación (crear en CSS)
            particle.style.animationName = 'particleFloat';
            particle.style.animationDirection = 'reverse';
        } else {
            particle.style.animationName = 'particleFloat';
        }
        
        container.appendChild(particle);
    }

    // ========================================
    // SCROLL ANIMATIONS
    // ========================================
    
    function initScrollAnimations() {
        const reveals = document.querySelectorAll('.scroll-reveal, .game-card');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.classList.add('revealed');
                    }, index * 100);
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        reveals.forEach(element => {
            observer.observe(element);
        });
    }

    // ========================================
    // GAMES
    // ========================================
    
    function initGames() {
        const gamesGrid = document.getElementById('gamesGrid');
        if (!gamesGrid) {
            console.log('gamesGrid no encontrado');
            return;
        }

        console.log('Inicializando juegos...', gamesData.length);

        // Limpiar el grid primero
        gamesGrid.innerHTML = '';

        // Crear las cards inmediatamente
        gamesData.forEach((game, index) => {
            const card = createGameCard(game, index);
            gamesGrid.appendChild(card);
            console.log('Card creada:', game.title);
        });
        
        console.log('Total de cards creadas:', gamesGrid.children.length);
    }

    function createGameCard(game, index) {
        const card = document.createElement('div');
        card.className = 'game-card scroll-reveal';
        
        const imageHTML = game.image 
            ? `<img src="${game.image}" alt="${game.title}" class="game-image">`
            : `<div class="game-image">🎮</div>`;
        
        card.innerHTML = `
            ${imageHTML}
            <div class="game-info">
                <h3 class="game-title">${game.title}</h3>
                <p class="game-description">${game.description}</p>
                <div class="game-stats">
                    <div class="stat-item">
                        <span>👁️</span>
                        <span class="stat-number">${formatNumber(game.views)}</span>
                    </div>
                    <div class="stat-item">
                        <span>⬇️</span>
                        <span class="stat-number">${formatNumber(game.downloads)}</span>
                    </div>
                </div>
            </div>
        `;
        
        card.addEventListener('click', () => {
            window.location.href = `game.html?id=${game.id}`;
        });
        
        // Efecto 3D tilt
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 15;
            const rotateY = (centerX - x) / 15;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.03) translateY(-15px)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
        
        return card;
    }

    function formatNumber(num) {
        if (num >= 1000000) {
            return (num / 1000000).toFixed(1) + 'M';
        } else if (num >= 1000) {
            return (num / 1000).toFixed(1) + 'K';
        }
        return num.toString();
    }

    // ========================================
    // SMOOTH SCROLL
    // ========================================
    
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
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

})();

