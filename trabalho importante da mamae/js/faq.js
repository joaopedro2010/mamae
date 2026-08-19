// ========================================
// FAQ ACORDEON - COMPLETO
// ========================================

(function() {
    'use strict';
    
    document.addEventListener('DOMContentLoaded', function() {
        const faqItems = document.querySelectorAll('.faq-item');
        
        if (faqItems.length === 0) return;
        
        // Abre o primeiro item por padrão se houver active
        let hasActive = false;
        faqItems.forEach(item => {
            if (item.classList.contains('active')) {
                hasActive = true;
                // Garante que o conteúdo está visível
                const answer = item.querySelector('.faq-answer');
                if (answer) {
                    answer.style.maxHeight = answer.scrollHeight + 'px';
                }
            }
        });
        
        // Se nenhum estiver ativo, ativa o primeiro
        if (!hasActive && faqItems.length > 0) {
            faqItems[0].classList.add('active');
            const firstAnswer = faqItems[0].querySelector('.faq-answer');
            if (firstAnswer) {
                firstAnswer.style.maxHeight = firstAnswer.scrollHeight + 'px';
            }
        }
        
        faqItems.forEach(item => {
            const question = item.querySelector('.faq-question');
            
            if (!question) return;
            
            // Acessibilidade
            question.setAttribute('role', 'button');
            question.setAttribute('aria-expanded', item.classList.contains('active'));
            question.setAttribute('tabindex', '0');
            
            const answer = item.querySelector('.faq-answer');
            
            question.addEventListener('click', function() {
                toggleFaq(item);
            });
            
            question.addEventListener('keydown', function(e) {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    toggleFaq(item);
                }
            });
            
            function toggleFaq(element) {
                const isActive = element.classList.contains('active');
                const answerEl = element.querySelector('.faq-answer');
                
                // Fecha todos os outros itens
                faqItems.forEach(otherItem => {
                    if (otherItem !== element && otherItem.classList.contains('active')) {
                        otherItem.classList.remove('active');
                        const otherAnswer = otherItem.querySelector('.faq-answer');
                        if (otherAnswer) {
                            otherAnswer.style.maxHeight = '0';
                        }
                        otherItem.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
                    }
                });
                
                // Alterna o item clicado
                if (isActive) {
                    element.classList.remove('active');
                    if (answerEl) {
                        answerEl.style.maxHeight = '0';
                    }
                    question.setAttribute('aria-expanded', 'false');
                } else {
                    element.classList.add('active');
                    if (answerEl) {
                        // Força reflow para animação funcionar
                        answerEl.style.maxHeight = '0';
                        setTimeout(() => {
                            answerEl.style.maxHeight = answerEl.scrollHeight + 'px';
                        }, 10);
                    }
                    question.setAttribute('aria-expanded', 'true');
                }
            }
        });
        
        // Ajusta altura quando a janela é redimensionada
        window.addEventListener('resize', function() {
            document.querySelectorAll('.faq-item.active .faq-answer').forEach(answer => {
                answer.style.maxHeight = answer.scrollHeight + 'px';
            });
        });
    });
    
})();