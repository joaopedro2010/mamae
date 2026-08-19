// ========================================
// CARROSSEL DE DEPOIMENTOS - COMPLETO
// ========================================

(function() {
    'use strict';
    
    document.addEventListener('DOMContentLoaded', function() {
        const track = document.getElementById('testimonialsTrack');
        const slides = track ? track.querySelectorAll('.testimonial-slide') : [];
        const dotsContainer = document.getElementById('testimonialDots');
        const prevBtn = document.getElementById('prevTestimonial');
        const nextBtn = document.getElementById('nextTestimonial');
        
        if (!track || slides.length === 0) return;
        
        let currentIndex = 0;
        const totalSlides = slides.length;
        let autoplayInterval;
        const AUTOPLAY_DELAY = 5000;
        let isTransitioning = false;
        
        // Cria os dots
        if (dotsContainer) {
            dotsContainer.innerHTML = '';
            slides.forEach((_, i) => {
                const dot = document.createElement('span');
                dot.dataset.index = i;
                dot.setAttribute('role', 'button');
                dot.setAttribute('aria-label', `Ir para depoimento ${i + 1}`);
                dot.addEventListener('click', function() {
                    if (!isTransitioning) {
                        goToSlide(parseInt(this.dataset.index));
                    }
                });
                dotsContainer.appendChild(dot);
            });
        }
        
        const dots = dotsContainer ? dotsContainer.querySelectorAll('span') : [];
        
        function goToSlide(index) {
            if (isTransitioning) return;
            isTransitioning = true;
            
            currentIndex = (index + totalSlides) % totalSlides;
            track.style.transform = `translateX(-${currentIndex * 100}%)`;
            
            // Atualiza dots
            dots.forEach((dot, i) => {
                dot.classList.toggle('active', i === currentIndex);
            });
            
            // Atualiza atributos ARIA
            slides.forEach((slide, i) => {
                slide.setAttribute('aria-hidden', i !== currentIndex);
            });
            
            setTimeout(() => {
                isTransitioning = false;
            }, 600);
        }
        
        function nextSlide() {
            if (!isTransitioning) {
                goToSlide(currentIndex + 1);
            }
        }
        
        function prevSlide() {
            if (!isTransitioning) {
                goToSlide(currentIndex - 1);
            }
        }
        
        function startAutoplay() {
            stopAutoplay();
            autoplayInterval = setInterval(nextSlide, AUTOPLAY_DELAY);
        }
        
        function stopAutoplay() {
            if (autoplayInterval) {
                clearInterval(autoplayInterval);
                autoplayInterval = null;
            }
        }
        
        // Eventos dos botões
        if (prevBtn) {
            prevBtn.addEventListener('click', function(e) {
                e.preventDefault();
                prevSlide();
                startAutoplay();
            });
        }
        
        if (nextBtn) {
            nextBtn.addEventListener('click', function(e) {
                e.preventDefault();
                nextSlide();
                startAutoplay();
            });
        }
        
        // Pausa no hover/touch
        const carousel = document.querySelector('.testimonials-carousel');
        if (carousel) {
            carousel.addEventListener('mouseenter', stopAutoplay);
            carousel.addEventListener('mouseleave', startAutoplay);
            
            // Touch support
            let touchStartX = 0;
            let touchEndX = 0;
            let isSwiping = false;
            
            carousel.addEventListener('touchstart', function(e) {
                touchStartX = e.changedTouches[0].screenX;
                isSwiping = true;
                stopAutoplay();
            }, { passive: true });
            
            carousel.addEventListener('touchmove', function(e) {
                if (!isSwiping) return;
                touchEndX = e.changedTouches[0].screenX;
            }, { passive: true });
            
            carousel.addEventListener('touchend', function(e) {
                if (!isSwiping) return;
                isSwiping = false;
                
                const diff = touchStartX - touchEndX;
                
                if (Math.abs(diff) > 50) {
                    if (diff > 0) {
                        nextSlide();
                    } else {
                        prevSlide();
                    }
                }
                
                startAutoplay();
            }, { passive: true });
            
            // Keyboard support
            carousel.setAttribute('role', 'region');
            carousel.setAttribute('aria-label', 'Carrossel de depoimentos');
            
            carousel.addEventListener('keydown', function(e) {
                if (e.key === 'ArrowLeft') {
                    e.preventDefault();
                    prevSlide();
                    startAutoplay();
                } else if (e.key === 'ArrowRight') {
                    e.preventDefault();
                    nextSlide();
                    startAutoplay();
                }
            });
        }
        
        // Inicia o carrossel
        goToSlide(0);
        startAutoplay();
        
        // Cleanup quando a página é descarregada
        window.addEventListener('beforeunload', function() {
            stopAutoplay();
        });
    });
    
})();