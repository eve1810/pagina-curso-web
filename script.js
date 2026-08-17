// Seleccionamos el elemento del menú por su id
const menu = document.getElementById('menu');

// Agregamos un evento para detectar el clic
menu.addEventListener('click', () => {
    // Alterna una clase activa en el menú
    menu.classList.toggle('activo');
    
    // Muestra un mensaje simple para simular la interacción
    alert('¡Hiciste clic en el menú!');
});