// ========================================
// SMOOTH SCROLL - COMPLETO
// ========================================

(function() {
    'use strict';
    
    document.addEventListener('DOMContentLoaded', function() {
        // Links internos com # e âncoras
        const links = document.querySelectorAll('a[href^="#"]');
        
        links.forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                const targetId = this.getAttribute('href');
                
                // Ignora links vazios ou apenas "#"
                if (targetId === '#' || !targetId) return;
                
                const targetElement = document.querySelector(targetId);
                
                if (targetElement) {
                    e.preventDefault();
                    
                    // Calcula posição considerando header fixo
                    const header = document.getElementById('header');
                    const headerHeight = header ? header.offsetHeight : 0;
                    
                    const rect = targetElement.getBoundingClientRect();
                    const targetPosition = rect.top + window.pageYOffset - headerHeight - 20;
                    
                    // Anima scroll
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                    
                    // Atualiza URL sem recarregar (para navegação)
                    if (history.pushState) {
                        history.pushState(null, null, targetId);
                    }
                }
            });
        });
        
        // Se a URL tem uma âncora, rola para ela após carregar
        if (window.location.hash) {
            const hash = window.location.hash;
            const target = document.querySelector(hash);
            
            if (target) {
                setTimeout(() => {
                    const header = document.getElementById('header');
                    const headerHeight = header ? header.offsetHeight : 0;
                    const rect = target.getBoundingClientRect();
                    const targetPosition = rect.top + window.pageYOffset - headerHeight - 20;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }, 300);
            }
        }
    });
    
})();