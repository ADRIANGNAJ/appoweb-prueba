// 1. Obtener referencias a los elementos del HTML
const botonAgregar = document.getElementById('agregarBtn');
const inputTarea = document.getElementById('nuevaTarea');
const lista = document.getElementById('listaTareas');

// 2. Definir la función que se ejecuta al hacer clic
botonAgregar.addEventListener('click', function() {
    // Obtener el texto del input y eliminar espacios innecesarios
    const tareaTexto = inputTarea.value.trim();

    // Verificar si el input no está vacío
    if (tareaTexto !== "") {
        // Crear un nuevo elemento de lista (<li>)
        const nuevaLi = document.createElement('li');
        
        // Asignar el texto de la tarea al elemento <li>
        nuevaLi.textContent = tareaTexto;
        
        // Añadir el nuevo elemento <li> a la lista <ul>
        lista.appendChild(nuevaLi);
        
        // Limpiar el campo de texto del input
        inputTarea.value = ""; 
    }
});