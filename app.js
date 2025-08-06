/* Creación de Array para almacenar los nombres. */
let amigos = [];

/* Función para agregar amigos. 
Con las tareas específicias realizadas. */
function agregarAmigo() {
    /* Capturar el campo de entrada sin espacios con trim(). */
    const nombreAmigo = document.getElementById('amigo').value.trim();
    /* Validar la entrada de texto si esta vacía para mandar una alerta. */
    if (nombreAmigo === '') {
        alert('Por favor, inserte un nombre');
        return;
    }
    /* EXTRA (Opcional): Evitar nombres duplicados en lista. */
    if (amigos.includes(nombreAmigo)) {
        alert('Este nombre ya está en la lista');
        return;
    }
    /* Insertar elementos a la lista y llamadas a funciones */
    amigos.push(nombreAmigo);
    actualizarLista(amigos);
    limpiarCaja('amigo');
}

/* Función para actualizar la lista de amigos, que recibe como parámetro una lista declarada (amigos[]).
Hay manera más óptimas de hacer esto, pero esto es un ejemplo básico para realizarlo. */
function actualizarLista(lista) {
    /* Obtener elemento de la lista y limpieza de lista existente. */ 
    document.getElementById('listaAmigos').innerHTML = '';
    let listaHTML = '<ul>';
    /* Iteración del arreglo para recorrer la lista de amigos y creación de elemento HTML <li>. */
    for (let i = 0; i < lista.length; i++) {
        listaHTML += `<li>${lista[i]}</li>`;
    }
    listaHTML += '</ul>';
    /* Agregar elementos a lista <ul>*/
    document.getElementById('listaAmigos').innerHTML = listaHTML;
}

function sortearAmigo(lista) {
    /* Generar índice aleatorio entre los elementos de la lista*/
    let numeroAleatorio = parseInt(Math.floor(Math.random() * lista.length));
    /* Verificar si la lista esta vacía por medio de una condición booleana.
        Si la lista es igual a 0 (true) -> Manda alerta sobre la lista vacía.
        Si la lista es diferente de 0 (false) -> Arroja el resultado del amigo sorteado. */
    if (!lista.length) {
        alert('La lista esta vacía');
    } else {
        /* Obtener el nombre sorteado por medio del índice y mostrar resultado. */
        document.getElementById('resultado').innerHTML = amigos[numeroAleatorio];
    }
}

/* Función para limpiar la caja de texto, que recibe como parámetro un elemento HTML*/
function limpiarCaja(elemento) {
    document.querySelector(`#${elemento}`).value = '';
}