// 1. Obtenemos la referencia de la pantalla para poder escribir en ella
const pantalla = document.getElementById('pantalla');

// 2. Función para mostrar los números al hacer clic
function agregarNumero(valor) {
    // Tomamos lo que ya hay en pantalla y le sumamos el nuevo número
    pantalla.value += valor;
}

// 3. Función para mostrar el operador en pantalla
function agregarOperador(operador) {
    // Agregamos el operador (+, -, *, /) al texto de la pantalla
    pantalla.value += operador;
}

// 4. Función para limpiar (Botón C)
function limpiar() {
    // Borramos todo el contenido dejando un texto vacío
    pantalla.value = '';
}

// 5. Función para calcular el resultado final (Botón =)
function calcular() {
    try {
        // eval() toma el texto de la pantalla (ej: "5+5") y lo resuelve matemáticamente
        pantalla.value = eval(pantalla.value);
    } catch (error) {
        // Si se escribe algo mal (ej: "++5"), muestra "Error"
        pantalla.value = 'Error';
        setTimeout(limpiar, 1500); // Limpia el error después de 1.5 segundos
    }
}