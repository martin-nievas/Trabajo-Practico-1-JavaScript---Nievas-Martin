const inputTarea = document.querySelector('#inputTarea');
const botonAgregar = document.querySelector('#botonAgregar');
const listadoTareas = document.querySelector('#listadoTareas');
const botonCargarAPI = document.querySelector('#botonCargarAPI');
const listadoUsuarios = document.querySelector('#listadoUsuarios');

document.addEventListener('DOMContentLoaded', cargarListaTareas);
botonAgregar.addEventListener('click', agregarTarea);
botonCargarAPI.addEventListener('click', cargarUsuarios);
botonBuscar.addEventListener('click', buscarUsuario);

// --- PARTE 1: Lista de Tareas y LocalStorage ---

// Array de tareas compuestas de nombre: string y completada: boolean
let tareas = JSON.parse(localStorage.getItem('listadoTareas')) || [];

function cargarListaTareas() {
    listadoTareas.innerHTML = ''; 
    
    tareas.forEach((tarea, indice) => {
        const itemLista = document.createElement('div');
        itemLista.className = 'itemLista';
        grisearTareaCompleta(tarea, itemLista);
        itemLista.innerHTML = `
            <input type="checkbox" ${tarea.completada ? 'checked' : ''} onclick="toggleTarea(${indice})">
            <span style="${tarea.completada ? 'font-style: italic;' : ''}">
                ${tarea.nombre}
            </span>
            <button class="botonBorrar" onclick="eliminarTarea(${indice})">Eliminar</button>
        `;
        listadoTareas.appendChild(itemLista);
    });
}

function grisearTareaCompleta(tarea, itemLista) {
    if (tarea.completada) {
        itemLista.style.backgroundColor = '#f2f2f2';
    }
}

function toggleTarea(indice) {
    tareas[indice].completada = !tareas[indice].completada; // Invierto el valor (true/false)
    guardarLocalStorage();
    cargarListaTareas();
}

function agregarTarea() {
    const tareaAAgregar = inputTarea.value.trim();
    if (tareaAAgregar === "") {
        alert("No se puede agregar una tarea vacía.");
        return;
    } else if (yaExisteTarea(tareaAAgregar)) {
        alert(`La tarea "${tareaAAgregar}" ya existe en la lista.`);
        return;
    }
    tareas.push({ nombre: tareaAAgregar, completada: false });
    
    guardarLocalStorage();
    cargarListaTareas();
    inputTarea.value = '';
}

function yaExisteTarea(tarea) {
    tarea = tarea.trim().toLowerCase();
    for (let tarea of tareas) {
        if (tarea.nombre.trim().toLowerCase() === tarea) {
            return true;
        }
    }
    return false;
}

function eliminarTarea(indice) {
    tareas.splice(indice, 1);
    guardarLocalStorage();
    cargarListaTareas();
}

function guardarLocalStorage() {
    localStorage.setItem('listadoTareas', JSON.stringify(tareas));
}



// --- PARTE 2: Consumo de API ---
async function cargarUsuarios() {
    try {
        const respuestaAPI = await fetch('https://jsonplaceholder.typicode.com/users');
        const listadoUsuariosJSON = await respuestaAPI.json();
        listadoUsuarios.innerHTML = ''; 
        listadoUsuariosJSON.forEach(usuario => {
            const itemUsuario = document.createElement('div');
            itemUsuario.className = 'itemLista usuario';
            itemUsuario.innerHTML = `
                <div>
                    <strong>${usuario.name}</strong>
                    <p style="margin:0; font-size: 0.9em; color: #666;">${usuario.email}</p>
                </div>
            `;
            listadoUsuarios.appendChild(itemUsuario);
        });
    } catch (error) {
        console.error("Error:", error);
        alert("Hubo un error al cargar los usuarios. Por favor, intenta nuevamente.");
    }
}

function buscarUsuario() {
    const personaBuscada = inputUsuario.value.toLowerCase();
    
    const usuarios = document.querySelectorAll('.usuario'); 

    usuarios.forEach(usuario => {
        const nombre = usuario.querySelector('strong').textContent.toLowerCase();
    
        if (nombre.includes(personaBuscada)) {
            usuario.style.display = 'flex';
        } else {
            usuario.style.display = 'none';
        }
    });
}