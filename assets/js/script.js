const descripcionInput = document.querySelector('#descripcion');
const prioridadInput = document.querySelector('#prioridad');
const fechaInput = document.querySelector('#fecha');
const btnAgregar = document.querySelector('button[type="submit"]');


let tareas = [];


btnAgregar.addEventListener('click', (e) => {
    e.preventDefault();


    const descripcion = descripcionInput.value.trim();
    const prioridad = prioridadInput.value;
    const fechaSeleccionada = fechaInput.value;

    if (descripcion === "" || prioridad === "" || fechaSeleccionada === "") {
        alert("Rellena los campos antes de agregar una tarea.");
        return;
    }


    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0);
    const fechaTarea = new Date(fechaSeleccionada);
    fechaTarea.setMinutes(fechaTarea.getMinutes() + fechaTarea.getTimezoneOffset());
    fechaTarea.setHours(0, 0, 0, 0);

    if (fechaTarea < hoy) {
        alert("No puedes agregar tareas con fechas pasadas.");
        return;
    }


    const nuevaTarea = {
        id: Date.now(),
        descripcion: descripcion,
        prioridad: prioridad,
        fecha: fechaSeleccionada,
        estado: 'pendiente'
    };

    tareas.push(nuevaTarea);
    limpiarFormulario();
    renderizarTareas();
});


function limpiarFormulario() {
    descripcionInput.value = "";
    prioridadInput.value = "";
    fechaInput.value = "";
}


function renderizarTareas() {
    const contenedores = {
        pendiente: document.querySelector('#pendiente .tareas-container'),
        'en-progreso': document.querySelector('#en-progreso .tareas-container'),
        completadas: document.querySelector('#completadas .tareas-container')
    };


    Object.values(contenedores).forEach(c => c.innerHTML = "");

    tareas.forEach(tarea => {
        const tarjeta = document.createElement('div');
        tarjeta.className = 'tarjeta-tarea';
        tarjeta.style = "border: 1px solid #eee; margin-top: 15px; padding: 15px; border-radius: 8px; background: #f9f9f9; box-shadow: 0 2px 4px rgba(0,0,0,0.05); color: #333;";
        
        tarjeta.innerHTML = `
            <p style="margin: 0 0 10px 0;"><strong>${tarea.descripcion}</strong></p>
            <p style="margin: 0; font-size: 0.85em; color: #666;">
                Prioridad: <span style="text-transform: capitalize;">${tarea.prioridad}</span><br>
                Fecha: ${tarea.fecha}
            </p>
            <div style="display: flex; gap: 10px; margin-top: 12px;">
                ${tarea.estado !== 'completadas' ? 
                    `<button onclick="cambiarEstado(${tarea.id})" style="background: #10b981; padding: 5px 10px; cursor: pointer;">Avanzar</button>` : 
                    ''
                }
                <button onclick="eliminarTarea(${tarea.id})" style="background: #ef4444; padding: 5px 10px; cursor: pointer;">Eliminar</button>
            </div>
        `;
        
        contenedores[tarea.estado].appendChild(tarjeta);
    });

    actualizarContadores();
}


window.cambiarEstado = function(id) {
    const tarea = tareas.find(t => t.id === id);
    if (tarea.estado === 'pendiente') {
        tarea.estado = 'en-progreso';
    } else if (tarea.estado === 'en-progreso') {
        tarea.estado = 'completadas';
    }
    renderizarTareas();
};


window.eliminarTarea = function(id) {
    if(confirm("¿Estás seguro de eliminar esta tarea?")) {
        tareas = tareas.filter(t => t.id !== id);
        renderizarTareas();
    }
};


function actualizarContadores() {
    document.querySelector('#pendiente .contador').innerText = tareas.filter(t => t.estado === 'pendiente').length;
    document.querySelector('#en-progreso .contador').innerText = tareas.filter(t => t.estado === 'en-progreso').length;
    document.querySelector('#completadas .contador').innerText = tareas.filter(t => t.estado === 'completadas').length;
}