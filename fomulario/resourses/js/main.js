document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('registroForm');
    const paisSelect = document.getElementById('pais');
    
    // --- 1. REQUISITO PDF: Cargar países dinámicamente con JS ---
    const paises = ['México', 'Argentina', 'Colombia', 'Chile', 'España', 'Perú', 'Estados Unidos'];
    paises.forEach(pais => {
        const option = document.createElement('option');
        option.value = pais.toLowerCase();
        option.textContent = pais;
        paisSelect.appendChild(option);
    });

    // --- 2. Escuchar el evento submit ---
    form.addEventListener('submit', (e) => {
        e.preventDefault(); // Evita recarga
        
        if (validarFormulario()) {
            // Simulación de éxito
            const btn = form.querySelector('button');
            const textoOriginal = btn.innerText;
            
            btn.innerText = '¡ENVIADO CON ÉXITO!';
            btn.style.background = '#00ff88'; // Verde neón
            btn.style.boxShadow = '0 0 30px #00ff88';
            
            setTimeout(() => {
                form.reset();
                limpiarEstilos();
                btn.innerText = textoOriginal;
                btn.style.background = ''; 
                btn.style.boxShadow = '';
                alert('Formulario procesado correctamente.');
            }, 1500);
        }
    });
});

function validarFormulario() {
    let esValido = true;
    limpiarEstilos(); // Quitar errores previos

    // Elementos
    const nombre = document.getElementById('nombre');
    const email = document.getElementById('email');
    const telefono = document.getElementById('telefono');
    const fecha = document.getElementById('fecha');
    const pais = document.getElementById('pais');
    const archivo = document.getElementById('archivo');
    const entrada = document.querySelector('input[name="entrada"]:checked');
    const errorEntrada = document.getElementById('error-entrada');

    // --- VALIDACIONES SEGÚN PDF ---

    // 1. Nombre (Obligatorio)
    if (nombre.value.trim() === '') {
        mostrarError(nombre, 'El nombre es obligatorio');
        esValido = false;
    }

    // 2. Email (Obligatorio y Formato)
    if (email.value.trim() === '') {
        mostrarError(email, 'El correo es obligatorio');
        esValido = false;
    } else if (!esEmailValido(email.value)) {
        mostrarError(email, 'Formato de correo inválido');
        esValido = false;
    }

    // 3. Teléfono (Regex 10 dígitos)
    const telRegex = /^\d{10}$/;
    if (!telRegex.test(telefono.value.trim())) {
        mostrarError(telefono, 'Debe tener exactamente 10 dígitos');
        esValido = false;
    }

    // 4. Fecha (Obligatorio)
    if (fecha.value === '') {
        mostrarError(fecha, 'Selecciona tu fecha de nacimiento');
        esValido = false;
    }

    // 5. País (Obligatorio)
    if (pais.value === '') {
        mostrarError(pais, 'Selecciona un país de la lista');
        esValido = false;
    }

    // 6. Radio Button (Obligatorio)
    if (!entrada) {
        errorEntrada.textContent = 'Selecciona un tipo de entrada';
        errorEntrada.style.display = 'block';
        esValido = false;
    }

    // 7. Archivo (Obligatorio Y Tipo PDF/Imagen)
    if (archivo.files.length === 0) {
        mostrarError(archivo, 'Debes subir tu identificación');
        esValido = false;
    } else {
        const file = archivo.files[0];
        const tipo = file.type;
        // Validación técnica de tipo MIME
        if (tipo !== 'application/pdf' && !tipo.startsWith('image/')) {
            mostrarError(archivo, 'El archivo debe ser PDF o Imagen');
            esValido = false;
        }
    }

    return esValido;
}

// Funciones auxiliares visuales
function mostrarError(input, mensaje) {
    const grupo = input.closest('.input-group');
    const small = grupo.querySelector('.error-msg');
    grupo.classList.add('error');
    if (small) small.innerText = mensaje;
}

function limpiarEstilos() {
    document.querySelectorAll('.input-group').forEach(grupo => grupo.classList.remove('error'));
    const errorEntrada = document.getElementById('error-entrada');
    if (errorEntrada) errorEntrada.style.display = 'none';
}

function esEmailValido(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}