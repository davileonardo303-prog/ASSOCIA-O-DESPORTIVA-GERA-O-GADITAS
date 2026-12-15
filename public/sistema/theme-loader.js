function aplicarTema() {
    const temaSalvo = localStorage.getItem('temaGaditas');
    if (temaSalvo === 'light') {
        document.body.setAttribute('data-theme', 'light');
    } else {
        document.body.removeAttribute('data-theme');
    }
}

// Executa imediatamente para evitar o "flash" de cor errada
aplicarTema();

document.addEventListener('DOMContentLoaded', () => {
    const btnTema = document.getElementById('btn-mudar-tema');
    if (btnTema) {
        btnTema.onclick = () => {
            if (document.body.getAttribute('data-theme') === 'light') {
                document.body.removeAttribute('data-theme');
                localStorage.setItem('temaGaditas', 'dark');
            } else {
                document.body.setAttribute('data-theme', 'light');
                localStorage.setItem('temaGaditas', 'light');
            }
        };
    }
});