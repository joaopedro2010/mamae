// ========================================
// FORMULÁRIO DE CONTATO - COMPLETO
// ========================================

(function() {
    'use strict';
    
    document.addEventListener('DOMContentLoaded', function() {
        const form = document.getElementById('contactForm');
        
        if (!form) return;
        
        // Máscara para telefone
        const telefoneInput = document.getElementById('telefone');
        if (telefoneInput) {
            telefoneInput.addEventListener('input', function(e) {
                let value = this.value.replace(/\D/g, '');
                
                if (value.length <= 11) {
                    let formatted = '';
                    
                    if (value.length > 0) {
                        formatted += '(' + value.substring(0, 2);
                    }
                    if (value.length >= 3) {
                        formatted += ') ' + value.substring(2, 7);
                    }
                    if (value.length >= 7) {
                        formatted += '-' + value.substring(7, 11);
                    }
                    
                    this.value = formatted;
                } else {
                    this.value = this.value.substring(0, 15);
                }
            });
        }
        
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Coleta dados
            const nome = document.getElementById('nome');
            const email = document.getElementById('email');
            const telefone = document.getElementById('telefone');
            const assunto = document.getElementById('assunto');
            const mensagem = document.getElementById('mensagem');
            
            let hasError = false;
            
            // Limpa erros anteriores
            form.querySelectorAll('.form-error').forEach(el => el.remove());
            form.querySelectorAll('.form-group').forEach(el => {
                el.classList.remove('error');
                const input = el.querySelector('input, textarea, select');
                if (input) input.style.borderColor = '';
            });
            
            // Valida nome
            if (!nome.value.trim() || nome.value.trim().length < 3) {
                showError(nome, 'Por favor, informe seu nome completo (mínimo 3 caracteres).');
                hasError = true;
            }
            
            // Valida e-mail
            if (!email.value.trim()) {
                showError(email, 'Por favor, informe seu e-mail.');
                hasError = true;
            } else if (!isValidEmail(email.value)) {
                showError(email, 'Por favor, informe um e-mail válido (ex: nome@dominio.com).');
                hasError = true;
            }
            
            // Valida telefone
            const phoneClean = telefone.value.replace(/\D/g, '');
            if (!telefone.value.trim() || phoneClean.length < 10) {
                showError(telefone, 'Por favor, informe um telefone válido (ex: (00) 00000-0000).');
                hasError = true;
            }
            
            // Valida assunto
            if (!assunto.value || assunto.value === '') {
                showError(assunto, 'Por favor, selecione um assunto.');
                hasError = true;
            }
            
            // Valida mensagem
            if (!mensagem.value.trim() || mensagem.value.trim().length < 10) {
                showError(mensagem, 'Por favor, escreva uma mensagem com pelo menos 10 caracteres.');
                hasError = true;
            }
            
            if (hasError) {
                // Scroll para o primeiro erro
                const firstError = form.querySelector('.form-error');
                if (firstError) {
                    firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
                return;
            }
            
            // Simula envio
            const btn = form.querySelector('.btn');
            if (!btn) return;
            
            const originalText = btn.innerHTML;
            const originalDisabled = btn.disabled;
            
            btn.innerHTML = '⏳ Enviando...';
            btn.disabled = true;
            btn.dataset.loading = 'true';
            
            // Simula delay de rede
            setTimeout(() => {
                // Mensagem de sucesso
                const successMsg = document.createElement('div');
                successMsg.className = 'form-success';
                successMsg.style.cssText = `
                    background: #2d5e4b;
                    color: white;
                    padding: 16px 20px;
                    border-radius: 12px;
                    margin-top: 16px;
                    text-align: center;
                    font-weight: 500;
                    animation: fadeUp 0.5s ease;
                `;
                successMsg.innerHTML = `
                    ✅ <strong>Mensagem enviada com sucesso!</strong><br />
                    <span style="font-weight: 400; font-size: 0.9rem;">Em breve entrarei em contato com você.</span>
                `;
                
                // Remove mensagem de sucesso anterior
                const oldSuccess = form.querySelector('.form-success');
                if (oldSuccess) oldSuccess.remove();
                
                form.appendChild(successMsg);
                
                // Reseta formulário
                form.reset();
                
                // Restaura botão
                btn.innerHTML = originalText;
                btn.disabled = false;
                btn.dataset.loading = 'false';
                
                // Remove mensagem de sucesso após 6 segundos
                setTimeout(() => {
                    successMsg.style.opacity = '0';
                    successMsg.style.transition = 'opacity 0.5s ease';
                    setTimeout(() => {
                        if (successMsg.parentNode) {
                            successMsg.remove();
                        }
                    }, 500);
                }, 6000);
                
            }, 2000);
        });
        
        function showError(input, message) {
            const group = input.closest('.form-group');
            if (!group) return;
            
            group.classList.add('error');
            
            const error = document.createElement('span');
            error.className = 'form-error';
            error.style.cssText = `
                color: #dc2626;
                font-size: 0.8rem;
                font-weight: 500;
                margin-top: 4px;
                display: block;
            `;
            error.textContent = '⚠️ ' + message;
            
            // Remove erro antigo
            const oldError = group.querySelector('.form-error');
            if (oldError) oldError.remove();
            
            group.appendChild(error);
            
            // Adiciona borda vermelha no input
            input.style.borderColor = '#dc2626';
            input.setAttribute('aria-invalid', 'true');
            
            // Remove erro ao digitar ou selecionar
            const removeError = function() {
                input.style.borderColor = '';
                input.removeAttribute('aria-invalid');
                const err = input.closest('.form-group').querySelector('.form-error');
                if (err) err.remove();
                input.closest('.form-group').classList.remove('error');
                input.removeEventListener('input', removeError);
                input.removeEventListener('change', removeError);
                input.removeEventListener('blur', removeError);
            };
            
            input.addEventListener('input', removeError);
            input.addEventListener('change', removeError);
            input.addEventListener('blur', function() {
                // Só remove se o campo não estiver vazio
                if (input.value.trim()) {
                    removeError();
                }
            });
        }
        
        function isValidEmail(email) {
            return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
        }
    });
    
})();