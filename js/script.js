const form = document.getElementById('taskForm');
const lista = document.getElementById('listaTareas');

let tareas = JSON.parse(localStorage.getItem('tareas')) || [];

function render() {
    lista.innerHTML = '';
    tareas.forEach((t, i) => {
        const li = document.createElement('li');
        li.innerHTML = `<div><strong>${t.titulo}</strong> (${t.categoria})<br><small>${t.correo} | Vence: ${t.fecha}</small></div>`;

        const btn = document.createElement('button');
        btn.textContent = 'Eliminar';
        btn.className = 'btn-delete';
        btn.addEventListener('click', () => {
            tareas.splice(i, 1);
            localStorage.setItem('tareas', JSON.stringify(tareas));
            render();
        });

        li.appendChild(btn);
        lista.appendChild(li);
    });
}

render();

// Manejo de eventos: limpiar error al escribir
document.querySelectorAll('input, select').forEach(el => {
    el.addEventListener('input', () => {
        el.classList.remove('invalido');
        const idCapitalizado = el.id.charAt(0).toUpperCase() + el.id.slice(1);
        const errorElement = document.getElementById('error' + idCapitalizado);
        if(errorElement) errorElement.textContent = '';
    });
});

function mostrarError(idElemento, idError, mensaje) {
    document.getElementById(idElemento).classList.add('invalido');
    document.getElementById(idError).textContent = mensaje;
}

form.addEventListener('submit', (e) => {
    e.preventDefault();

    let ok = true;
    const titulo = document.getElementById('titulo');
    const correo = document.getElementById('correo');
    const confirmar = document.getElementById('confirmarCorreo');
    const categoria = document.getElementById('categoria');
    const fecha = document.getElementById('fecha');

    document.querySelectorAll('.error').forEach(x => x.textContent = '');
    document.querySelectorAll('.invalido').forEach(x => x.classList.remove('invalido'));

    // Regla 1: Requerido
    if (titulo.value.trim() === '') {
        mostrarError('titulo', 'errorTitulo', 'Campo requerido');
        ok = false;
    } 
    // Regla 3: Longitud
    else if (titulo.value.length < 3) {
        mostrarError('titulo', 'errorTitulo', 'Mínimo 3 caracteres');
        ok = false;
    } else { titulo.classList.add('valido'); }

    // Regla 2: Regex
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regex.test(correo.value)) {
        mostrarError('correo', 'errorCorreo', 'Correo inválido');
        ok = false;
    } else { correo.classList.add('valido'); }

    // Regla 4: Coincidencia cruzada
    if (confirmar.value === '' || confirmar.value !== correo.value) {
        mostrarError('confirmarCorreo', 'errorConfirmarCorreo', 'Los correos no coinciden');
        ok = false;
    } else { confirmar.classList.add('valido'); }

    if (categoria.value === '') {
        mostrarError('categoria', 'errorCategoria', 'Seleccione categoría');
        ok = false;
    } else { categoria.classList.add('valido'); }

    // Regla 5: Lógica propia
    const hoy = new Date().toISOString().split('T')[0];
    if (fecha.value < hoy || fecha.value === '') {
        mostrarError('fecha', 'errorFecha', 'Fecha no puede ser anterior a hoy');
        ok = false;
    } else { fecha.classList.add('valido'); }

    if (tareas.some(t => t.titulo.toLowerCase() === titulo.value.toLowerCase())) {
        mostrarError('titulo', 'errorTitulo', 'Título repetido');
        titulo.classList.remove('valido');
        ok = false;
    }

    if (!ok) return;

    tareas.push({
        titulo: titulo.value,
        correo: correo.value,
        categoria: categoria.value,
        fecha: fecha.value
    });

    localStorage.setItem('tareas', JSON.stringify(tareas));
    form.reset();
    document.querySelectorAll('.valido').forEach(x => x.classList.remove('valido'));
    render();
});