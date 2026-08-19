// ========================================
// MAIN - FUNÇÕES GLOBAIS COMPLETAS
// ========================================

document.addEventListener('DOMContentLoaded', function () {

    // ===== 1. HEADER SCROLL =====
    const header = document.getElementById('header');

    if (header) {
        window.addEventListener('scroll', function () {
            const scrollY = window.pageYOffset || window.scrollY;
            header.classList.toggle('scrolled', scrollY > 50);
        });
    }

    // ===== 2. MENU MOBILE =====
    const menuToggle = document.getElementById('menuToggle');
    const mainNav = document.getElementById('mainNav');

    if (menuToggle && mainNav) {
        menuToggle.addEventListener('click', function (e) {
            e.stopPropagation();
            this.classList.toggle('active');
            mainNav.classList.toggle('open');
            document.body.style.overflow = mainNav.classList.contains('open') ? 'hidden' : '';
        });

        // Fecha menu ao clicar fora
        document.addEventListener('click', function (e) {
            if (mainNav.classList.contains('open') &&
                !mainNav.contains(e.target) &&
                !menuToggle.contains(e.target)) {
                menuToggle.classList.remove('active');
                mainNav.classList.remove('open');
                document.body.style.overflow = '';
            }
        });

        // Fecha menu ao clicar em um link
        mainNav.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', function () {
                menuToggle.classList.remove('active');
                mainNav.classList.remove('open');
                document.body.style.overflow = '';
            });
        });
    }

    // ===== 3. BACK TO TOP =====
    const backToTop = document.getElementById('backToTop');

    if (backToTop) {
        window.addEventListener('scroll', function () {
            const scrollY = window.pageYOffset || window.scrollY;
            backToTop.classList.toggle('visible', scrollY > 600);
        });

        backToTop.addEventListener('click', function () {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // ===== 4. ANIMAÇÕES ON SCROLL =====
    const animateElements = document.querySelectorAll('.animate-on-scroll');

    if ('IntersectionObserver' in window && animateElements.length > 0) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        animateElements.forEach(el => observer.observe(el));
    } else {
        // Fallback: mostra todos os elementos
        animateElements.forEach(el => el.classList.add('visible'));
    }

    // ===== 5. NAVEGAÇÃO ATIVA =====
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.main-nav a:not(.btn)');

    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage) {
            link.classList.add('active');
        }
    });

    // ===== 6. NEWSLETTER =====
    const newsletterForms = document.querySelectorAll('.newsletter-input');

    newsletterForms.forEach(form => {
        const input = form.querySelector('input');
        const button = form.querySelector('button');

        if (input && button) {
            button.addEventListener('click', function (e) {
                e.preventDefault();
                const email = input.value.trim();

                if (!email) {
                    alert('Por favor, informe seu e-mail.');
                    return;
                }

                if (!email.includes('@') || !email.includes('.')) {
                    alert('Por favor, informe um e-mail válido.');
                    return;
                }

                // Simula envio
                const originalText = button.textContent;
                button.textContent = 'Enviando...';
                button.disabled = true;

                setTimeout(() => {
                    alert('✅ Inscrição realizada com sucesso! Você receberá nossos conteúdos.');
                    input.value = '';
                    button.textContent = originalText;
                    button.disabled = false;
                }, 1000);
            });

            // Enter key
            input.addEventListener('keypress', function (e) {
                if (e.key === 'Enter') {
                    button.click();
                }
            });
        }
    });

    // ===== 7. SCROLL SUAVE PARA ÂNCORAS =====
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');

            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                e.preventDefault();
                const headerHeight = header ? header.offsetHeight : 0;
                const targetPosition = targetElement.getBoundingClientRect().top +
                    window.pageYOffset - headerHeight - 20;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ===== 8. DETECTA SE É MOBILE PARA MELHORIAS =====
    const isMobile = window.innerWidth <= 768;

    if (isMobile) {
        // Adiciona classe para estilos mobile específicos
        document.body.classList.add('is-mobile');
    }

    // ===== 9. PREVENÇÃO DE CLIQUE DUPLO EM BOTÕES =====
    document.querySelectorAll('.btn').forEach(btn => {
        btn.addEventListener('click', function (e) {
            if (this.dataset.loading === 'true') {
                e.preventDefault();
                return;
            }
        });
    });

    console.log('✅ Site Dra. Ísis Del Corso - Carregado com sucesso!');
});