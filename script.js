// Mostrar/ocultar texto escondido
const buttons = document.querySelectorAll('.showMore');

buttons.forEach(button => {
    button.addEventListener('click', () => {
        const hiddenText = button.nextElementSibling;
        if (hiddenText.style.display === "block") {
            hiddenText.style.display = "none";
            button.textContent = "Mostrar mais";
        } else {
            hiddenText.style.display = "block";
            button.textContent = "Mostrar menos";
        }
    });
});

// Busca simples
document.getElementById('searchBtn').addEventListener('click', () => {
    const query = document.getElementById('searchBox').value.toLowerCase();
    const sections = document.querySelectorAll('section');

    sections.forEach(section => {
        if (section.textContent.toLowerCase().includes(query)) {
            section.style.display = "flex";
        } else {
            section.style.display = "none";
        }
    });
});
