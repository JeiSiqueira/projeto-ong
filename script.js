// Navegação entre páginas
let currentPage = 'home';

function navigateTo(pageName) {
    // Ocultar todas as páginas
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => {
        page.classList.remove('active');
    });

    // Mostrar a página selecionada
    const selectedPage = document.getElementById(pageName + 'Page');
    if (selectedPage) {
        selectedPage.classList.add('active');
    }

    // Mostrar/ocultar botão voltar
    const backButtonContainer = document.getElementById('backButtonContainer');
    if (pageName === 'home') {
        backButtonContainer.style.display = 'none';
    } else {
        backButtonContainer.style.display = 'block';
    }

    // Atualizar página atual
    currentPage = pageName;

    // Scroll para o topo
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Função de saída rápida
function quickExit() {
    window.location.href = 'https://www.google.com';
}

// Inicializar a página
document.addEventListener('DOMContentLoaded', function() {
    // Garantir que a página inicial está ativa
    navigateTo('home');
});

// Atalho de teclado para saída rápida (ESC)
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        const confirmExit = confirm('Deseja sair rapidamente desta página?');
        if (confirmExit) {
            quickExit();
        }
    }
});
