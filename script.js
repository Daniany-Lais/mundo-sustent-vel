// Aguarda o carregamento completo da página
document.addEventListener('DOMContentLoaded', function() {
    
    // ========== EFEITO 1: BOTÕES "SAIBA MAIS" ==========
    // Seleciona todos os botões com a classe "btn-saiba-mais"
    const botoesSaibaMais = document.querySelectorAll('.btn-saiba-mais');
    
    // Para cada botão, adiciona um "ouvinte" de clique
    botoesSaibaMais.forEach(botao => {
        botao.addEventListener('click', function() {
            // Pega o valor do atributo data-target (ex: "intro-extra")
            const targetId = this.getAttribute('data-target');
            // Encontra o elemento que tem esse ID
            const extraElement = document.getElementById(targetId);
            
            // Alterna a classe "hidden" (se tiver, tira; se não tiver, coloca)
            extraElement.classList.toggle('hidden');
            
            // Muda o texto do botão dependendo do estado
            if (extraElement.classList.contains('hidden')) {
                this.textContent = 'Saiba mais'; // ou '+'
            } else {
                this.textContent = 'Mostrar menos'; // ou '-'
            }
        });
    });

    // ========== EFEITO 2: BOTÃO DE FRASE INSPIRADORA ==========
    const btnFrase = document.getElementById('btn-frase');
    const fraseElement = document.getElementById('frase-inspiradora');
    
    if (btnFrase) {
        btnFrase.addEventListener('click', function() {
            fraseElement.classList.toggle('hidden');
            
            // Altera o texto do botão
            if (fraseElement.classList.contains('hidden')) {
                btnFrase.textContent = 'Clique para uma frase inspiradora';
            } else {
                btnFrase.textContent = 'Esconder frase';
            }
        });
    }

    // ========== EFEITO 3: MENU ATIVO CONFORME A SEÇÃO VISÍVEL (OPCIONAL) ==========
    // Isso é só um extra legal: destaca o link do menu quando a seção está na tela
    const sections = document.querySelectorAll('.section');
    const navLinks = document.querySelectorAll('nav ul li a');

    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            // Se o scroll passou do topo da seção e ainda não passou do final
            if (pageYOffset >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            // Verifica se o link corresponde à seção atual
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });

    // (Opcional) Adicionar estilo para link ativo (pode colocar no CSS)
    // Basta adicionar no CSS: nav ul li a.active { border-bottom: 2px solid rgb(132, 177, 121); }
});