// 1. Função para mostrar/esconder informação (o conteúdo escondido)
function toggleInfo(id) {
    const elemento = document.getElementById(id);
    
    if (elemento.style.display === "block") {
        elemento.style.display = "none";
    } else {
        elemento.style.display = "block";
    }
}

// 2. Efeito de animação ao rolar a página (Scroll)
// Isso faz os elementos "entrarem" na tela conforme você desce
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.card').forEach(card => {
    observer.observe(card);
});

// 3. Função simples para o botão de pesquisa
function buscar() {
    const termo = document.getElementById('inputBusca').value;
    if(termo !== "") {
        alert("Você pesquisou por: " + termo + ". Em breve teremos resultados reais!");
    } else {
        alert("Digite algo para pesquisar!");
    }
}