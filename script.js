// script.js - Transiciones Controladas

document.addEventListener('DOMContentLoaded', () => {
    // Selecciona todos los enlaces de navegación (<a> tags con clase .nav-link)
    const navLinks = document.querySelectorAll('.nav-link');
    // Selecciona todas las secciones de contenido
    const contentSections = document.querySelectorAll('.content-section');

    const switchSection = (targetId) => {
        // 1. Desactivar todas las secciones
        contentSections.forEach(section => {
            section.classList.remove('active');
        });

        // 2. Mostrar la sección objetivo y añadir 'active'
        const targetSection = document.getElementById(targetId);
        if (targetSection) {
            // Utilizamos un pequeño timeout para asegurar que el CSS aplique la transición
            setTimeout(() => {
                targetSection.classList.add('active');
            }, 50); 
        }

        // 3. Actualizar el estado 'active' de los enlaces del menú
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('data-target') === targetId) {
                link.classList.add('active');
            }
        });
    };

    // Asignar el listener a cada enlace
    navLinks.forEach(link => {
        link.addEventListener('click', (event) => {
            event.preventDefault(); // Evita que la página salte al inicio
            const targetId = event.target.getAttribute('data-target');
            if (targetId) {
                switchSection(targetId);
            }
        });
    });

    // Inicializar la vista en la sección de Portada
    switchSection('home-section');
});