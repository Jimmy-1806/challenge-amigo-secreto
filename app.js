// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
// 1️⃣ Hacemos el arrays
let amigos = [];

// 2️⃣ Agregamos amigos
function agregarAmigo() {
    const input = document.getElementById("amigo"); // Capturar input
    const nombre = input.value.trim(); // Quitar espacios al inicio/final

    // Validación con condicional
    if(nombre === "") {
        alert("Por favor, inserte un nombre.");
        return;
    }

    // Añadir al array con push
    amigos.push(nombre);

    // Limpiar campo de texto
    input.value = "";

    // Actualizar la lista visual
    actualizarLista();
}

// 3️⃣ Actualizamos la lista de amigos

function actualizarLista() {
    const lista = document.getElementById("listaAmigos");
    lista.innerHTML = ""; // Limpiar lista antes de mostrar los nombres

 
    for(let i = 0; i < amigos.length; i++) {
        
        const li = document.createElement("li");
        li.textContent = amigos[i]; // Asignar nombre
        lista.appendChild(li); // Añadir a la lista HTML
    }
}

// 4️⃣ Sorteamos a los amigos
function sortearAmigo() {
    const resultado = document.getElementById("resultado");

    
    if(amigos.length === 0) {
        alert("No hay amigos para sortear.");
        return;
    }

    
    const indice = Math.floor(Math.random() * amigos.length);
    const amigoSorteado = amigos[indice];

    
    resultado.innerHTML = `<li>El amigo secreto es: <strong>${amigoSorteado}</strong></li>`;
}
