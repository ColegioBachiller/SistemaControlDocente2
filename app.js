// ============================================
// CONTROL DOCENTE - APLICACIÓN COMPLETA (FINAL)
// ============================================

// Datos almacenados en localStorage
let datos = {
    docente: null,
    colegios: [],
    cursos: [],
    estudiantes: [],
    horarios: [],
    diasAfectados: [],
    calificaciones: {},
    asistencia: {},
    conducta: [],
    licencias: [],
    trimestres: [],
    temas: []
};

// Definición de períodos fijos (sin cambios)
const periodosManana = [
    { id: 0, label: '1° Hora (07:45 - 08:25)', inicio: '07:45', fin: '08:25' },
    { id: 1, label: '2° Hora (08:25 - 09:05)', inicio: '08:25', fin: '09:05' },
    { id: 2, label: 'Recreo (09:05 - 09:15)', inicio: '09:05', fin: '09:15', recreo: true },
    { id: 3, label: '3° Hora (09:15 - 09:55)', inicio: '09:15', fin: '09:55' },
    { id: 4, label: '4° Hora (09:55 - 10:35)', inicio: '09:55', fin: '10:35' },
    { id: 5, label: 'Recreo (10:35 - 10:45)', inicio: '10:35', fin: '10:45', recreo: true },
    { id: 6, label: '5° Hora (10:45 - 11:25)', inicio: '10:45', fin: '11:25' },
    { id: 7, label: '6° Hora (11:25 - 12:05)', inicio: '11:25', fin: '12:05' },
    { id: 8, label: '7° Hora (12:05 - 12:45)', inicio: '12:05', fin: '12:45' },
    { id: 9, label: '8° Hora (12:45 - 13:25)', inicio: '12:45', fin: '13:25' }
];

const periodosTarde = [
    { id: 0, label: '1° Hora (14:00 - 14:40)', inicio: '14:00', fin: '14:40' },
    { id: 1, label: '2° Hora (14:40 - 15:20)', inicio: '14:40', fin: '15:20' },
    { id: 2, label: 'Recreo (15:20 - 15:30)', inicio: '15:20', fin: '15:30', recreo: true },
    { id: 3, label: '3° Hora (15:30 - 16:10)', inicio: '15:30', fin: '16:10' },
    { id: 4, label: '4° Hora (16:10 - 16:50)', inicio: '16:10', fin: '16:50' },
    { id: 5, label: 'Recreo (16:50 - 17:00)', inicio: '16:50', fin: '17:00', recreo: true },
    { id: 6, label: '5° Hora (17:00 - 17:40)', inicio: '17:00', fin: '17:40' },
    { id: 7, label: '6° Hora (17:40 - 18:20)', inicio: '17:40', fin: '18:20' },
    { id: 8, label: '7° Hora (18:20 - 19:00)', inicio: '18:20', fin: '19:00' },
    { id: 9, label: '8° Hora (19:00 - 19:40)', inicio: '19:00', fin: '19:40' }
];

const periodosNocturno = [
    { id: 0, label: '1° Hora (19:45 - 20:25)', inicio: '19:45', fin: '20:25' },
    { id: 1, label: '2° Hora (20:25 - 21:05)', inicio: '20:25', fin: '21:05' },
    { id: 2, label: 'Recreo (21:05 - 21:15)', inicio: '21:05', fin: '21:15', recreo: true },
    { id: 3, label: '3° Hora (21:15 - 21:55)', inicio: '21:15', fin: '21:55' },
    { id: 4, label: '4° Hora (21:55 - 22:35)', inicio: '21:55', fin: '22:35' },
    { id: 5, label: 'Recreo (22:35 - 22:45)', inicio: '22:35', fin: '22:45', recreo: true },
    { id: 6, label: '5° Hora (22:45 - 23:25)', inicio: '22:45', fin: '23:25' },
    { id: 7, label: '6° Hora (23:25 - 00:05)', inicio: '23:25', fin: '00:05' }
];

// Inicialización
document.addEventListener('DOMContentLoaded', function() {
    cargarDatos();
    inicializarNavegacion();
    inicializarEventos();
    actualizarEstadisticas();
    actualizarHeaderDocente();
});

// Cargar datos desde localStorage
function cargarDatos() {
    const datosGuardados = localStorage.getItem('controlDocente');
    if (datosGuardados) {
        datos = JSON.parse(datosGuardados);
        if (!datos.temas) datos.temas = [];
        if (datos.docente) mostrarBienvenidaDocente();
    }
}

// Guardar datos en localStorage
function guardarDatos() {
    localStorage.setItem('controlDocente', JSON.stringify(datos));
    console.log('Datos guardados en localStorage');
}

// Actualizar header con datos del docente
function actualizarHeaderDocente() {
    const nombre = datos.docente?.nombre || '';
    const foto = datos.docente?.foto || '';
    const headerNombre = document.getElementById('headerDocenteNombre');
    const headerFoto = document.getElementById('headerDocenteFoto');

    if (headerNombre) headerNombre.textContent = nombre;
    if (headerFoto) {
        if (foto) {
            headerFoto.src = foto;
            headerFoto.style.display = 'block';
        } else {
            headerFoto.style.display = 'none';
        }
    }
    console.log('Header actualizado con:', nombre);
}

// ============================================
// NAVEGACIÓN
// ============================================

function inicializarNavegacion() {
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', function() {
            const seccion = this.getAttribute('data-section');
            cambiarSeccion(seccion);
            navItems.forEach(nav => nav.classList.remove('active'));
            this.classList.add('active');
        });
    });
}

function cambiarSeccion(seccionId) {
    document.querySelectorAll('.section').forEach(seccion => {
        seccion.classList.remove('active');
    });
    const seccion = document.getElementById(seccionId);
    if (seccion) seccion.classList.add('active');

    // Cargar datos específicos de la sección
    switch(seccionId) {
        case 'colegios': renderizarColegios(); break;
        case 'cursos': renderizarCursos(); break;
        case 'horario': renderizarHorarioPorColegio(); break;
        case 'estudiantes': renderizarEstudiantes(); break;
        case 'asistencia': renderizarAsistencia(); break;
        case 'calificaciones': renderizarCalificaciones(); break;
        case 'conducta': renderizarConducta(); break;
        case 'licencias': renderizarLicencias(); break;
        case 'trimestres': cargarTrimestres(); break;
        case 'panel-principal': actualizarEstadisticas(); break;
        case 'temas': renderizarTemas(); break;
    }
}

// ============================================
// DOCENTE
// ============================================

function inicializarEventos() {
    // Guardar datos del docente
    const btnGuardarDocente = document.getElementById('guardarDocente');
    if (btnGuardarDocente) {
        btnGuardarDocente.addEventListener('click', guardarDatosDocente);
        console.log('Evento click asignado a guardarDocente');
    } else {
        console.error('No se encontró el botón guardarDocente');
    }

    // Preview de foto
    document.getElementById('fotoDocente')?.addEventListener('change', function(e) {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(ev) {
                document.getElementById('fotoPreview').src = ev.target.result;
                document.getElementById('fotoPreviewContainer').style.display = 'block';
            };
            reader.readAsDataURL(file);
        }
    });

    // Colegios
    document.getElementById('btnNuevoColegio')?.addEventListener('click', abrirModalColegio);
    document.getElementById('cerrarModalColegio')?.addEventListener('click', cerrarModal('modalColegio'));
    document.getElementById('cancelarColegio')?.addEventListener('click', cerrarModal('modalColegio'));
    document.getElementById('guardarColegio')?.addEventListener('click', guardarColegio);
    document.getElementById('logoColegio')?.addEventListener('change', previewLogo);

    // Cursos
    document.getElementById('btnNuevoCurso')?.addEventListener('click', abrirModalCurso);
    document.getElementById('cerrarModalCurso')?.addEventListener('click', cerrarModal('modalCurso'));
    document.getElementById('cancelarCurso')?.addEventListener('click', cerrarModal('modalCurso'));
    document.getElementById('guardarCurso')?.addEventListener('click', guardarCurso);
    document.getElementById('filtroColegiosCursos')?.addEventListener('change', renderizarCursos);
    document.getElementById('filtroTurnoCursos')?.addEventListener('change', renderizarCursos);

    // Horario (sin DDJJ)
    document.getElementById('configColegio')?.addEventListener('change', actualizarMateriasHorario);
    document.getElementById('configTurno')?.addEventListener('change', function() {
        actualizarMateriasHorario();
        actualizarPeriodosHorario();
    });
    document.getElementById('btnGuardarConfigHorario')?.addEventListener('click', guardarConfiguracionHorario);
    document.getElementById('filtroColegioHorario')?.addEventListener('change', renderizarHorarioPorColegio);
    document.getElementById('filtroTurnoHorario')?.addEventListener('change', renderizarHorarioPorColegio);
    document.getElementById('btnDescargarHorario')?.addEventListener('click', descargarHorarioPDF);

    // Día Afectado
    document.getElementById('btnDiaAfectado')?.addEventListener('click', abrirModalDiaAfectado);
    document.getElementById('cerrarModalDiaAfectado')?.addEventListener('click', cerrarModal('modalDiaAfectado'));
    document.getElementById('cancelarDiaAfectado')?.addEventListener('click', cerrarModal('modalDiaAfectado'));
    document.getElementById('guardarDiaAfectado')?.addEventListener('click', guardarDiaAfectado);

    // Editar Horario
    document.getElementById('cerrarModalEditarHorario')?.addEventListener('click', cerrarModal('modalEditarHorario'));
    document.getElementById('cancelarEditarHorario')?.addEventListener('click', cerrarModal('modalEditarHorario'));
    document.getElementById('guardarEditarHorario')?.addEventListener('click', guardarEdicionHorario);
    document.getElementById('eliminarHorario')?.addEventListener('click', eliminarHorario);

    // Estudiantes
    document.getElementById('btnNuevoEstudiante')?.addEventListener('click', abrirModalEstudiante);
    document.getElementById('btnImportarEstudiantes')?.addEventListener('click', abrirModalImportar);
    document.getElementById('cerrarModalEstudiante')?.addEventListener('click', cerrarModal('modalEstudiante'));
    document.getElementById('cancelarEstudiante')?.addEventListener('click', cerrarModal('modalEstudiante'));
    document.getElementById('guardarEstudiante')?.addEventListener('click', guardarEstudiante);
    document.getElementById('cerrarModalImportar')?.addEventListener('click', cerrarModal('modalImportarEstudiantes'));
    document.getElementById('cancelarImportar')?.addEventListener('click', cerrarModal('modalImportarEstudiantes'));
    document.getElementById('importarEstudiantes')?.addEventListener('click', importarEstudiantes);
    document.getElementById('archivoExcel')?.addEventListener('change', previewImport);
    document.getElementById('colegioImportar')?.addEventListener('change', actualizarCursosImportar);
    document.getElementById('colegioEstudiante')?.addEventListener('change', actualizarCursosEstudiante);
    document.getElementById('filtroColegioEstudiantes')?.addEventListener('change', function() {
        actualizarCursosFiltro('filtroCursoEstudiantes', this.value);
        renderizarEstudiantes();
    });
    document.getElementById('filtroCursoEstudiantes')?.addEventListener('change', renderizarEstudiantes);
    document.getElementById('buscarEstudiante')?.addEventListener('input', renderizarEstudiantes);

    // Asistencia
    document.getElementById('filtroColegioAsistencia')?.addEventListener('change', function() {
        actualizarCursosFiltro('filtroCursoAsistencia', this.value);
    });
    document.getElementById('filtroCursoAsistencia')?.addEventListener('change', renderizarAsistencia);
    document.getElementById('fechaAsistencia')?.addEventListener('change', renderizarAsistencia);
    document.getElementById('guardarAsistencia')?.addEventListener('click', guardarAsistencia);
    document.getElementById('btnDescargarAsistenciaUnDia')?.addEventListener('click', descargarAsistenciaDia);
    document.getElementById('btnDescargarAsistenciaPeriodo')?.addEventListener('click', function() {
        document.getElementById('modalDescargarAsistencia').classList.add('active');
    });
    document.getElementById('cerrarModalDescargarAsistencia')?.addEventListener('click', cerrarModal('modalDescargarAsistencia'));
    document.getElementById('cancelarDescargarAsistencia')?.addEventListener('click', cerrarModal('modalDescargarAsistencia'));
    document.getElementById('descargarAsistenciaPeriodo')?.addEventListener('click', descargarAsistenciaPeriodo);

    // Temas
    document.getElementById('guardarTema')?.addEventListener('click', guardarTema);
    document.getElementById('btnDescargarTemas')?.addEventListener('click', descargarTemasPDF);

    // Calificaciones
    document.getElementById('filtroColegioCalificaciones')?.addEventListener('change', function() {
        actualizarCursosFiltro('filtroCursoCalificaciones', this.value);
    });
    document.getElementById('filtroCursoCalificaciones')?.addEventListener('change', renderizarCalificaciones);
    document.getElementById('filtroTrimestreCalificaciones')?.addEventListener('change', renderizarCalificaciones);
    document.getElementById('tipoNotaCalificaciones')?.addEventListener('change', renderizarCalificaciones);
    document.getElementById('guardarCalificaciones')?.addEventListener('click', guardarCalificaciones);
    document.getElementById('btnNuevaColumna')?.addEventListener('click', function() {
        document.getElementById('modalColumna').classList.add('active');
    });
    document.getElementById('cerrarModalColumna')?.addEventListener('click', cerrarModal('modalColumna'));
    document.getElementById('cancelarColumna')?.addEventListener('click', cerrarModal('modalColumna'));
    document.getElementById('guardarColumna')?.addEventListener('click', guardarColumna);
    document.getElementById('btnDescargarCalificaciones')?.addEventListener('click', descargarCalificacionesPDF);

    // Conducta
    document.getElementById('filtroColegioConducta')?.addEventListener('change', function() {
        actualizarCursosFiltro('filtroCursoConducta', this.value);
    });
    document.getElementById('filtroCursoConducta')?.addEventListener('change', renderizarConducta);
    document.getElementById('btnNuevoLlamadoAtencion')?.addEventListener('click', abrirModalLlamado);
    document.getElementById('cerrarModalLlamado')?.addEventListener('click', cerrarModal('modalLlamadoAtencion'));
    document.getElementById('cancelarLlamado')?.addEventListener('click', cerrarModal('modalLlamadoAtencion'));
    document.getElementById('guardarLlamado')?.addEventListener('click', guardarLlamado);
    document.getElementById('colegioConducta')?.addEventListener('change', actualizarCursosConducta);
    document.getElementById('cursoConducta')?.addEventListener('change', actualizarEstudiantesConducta);
    document.getElementById('cerrarModalVerActa')?.addEventListener('click', cerrarModal('modalVerActa'));
    document.getElementById('cerrarVerActa')?.addEventListener('click', cerrarModal('modalVerActa'));
    document.getElementById('descargarActaPDF')?.addEventListener('click', descargarActaPDF);

    // Trimestres
    document.getElementById('guardarTrimestres')?.addEventListener('click', guardarTrimestres);

    // Licencias
    document.getElementById('btnNuevaLicencia')?.addEventListener('click', function() {
        document.getElementById('modalNuevaLicencia').classList.add('active');
    });
    document.getElementById('cerrarModalNuevaLicencia')?.addEventListener('click', cerrarModal('modalNuevaLicencia'));
    document.getElementById('cancelarNuevaLicencia')?.addEventListener('click', cerrarModal('modalNuevaLicencia'));
    document.getElementById('guardarLicencia')?.addEventListener('click', guardarLicencia);
    document.getElementById('tipoLicencia')?.addEventListener('change', function() {
        const otroGroup = document.getElementById('tipoLicenciaOtroGroup');
        otroGroup.style.display = this.value === 'Otro' ? 'block' : 'none';
    });
    document.getElementById('documentosLicencia')?.addEventListener('change', function(e) {
        const list = document.getElementById('archivosAdjuntosList');
        list.innerHTML = '';
        Array.from(e.target.files).forEach(file => {
            const div = document.createElement('div');
            div.className = 'archivo-adjunto';
            div.textContent = file.name;
            list.appendChild(div);
        });
    });
    document.getElementById('filtroColegioLicencias')?.addEventListener('change', renderizarLicencias);
    document.getElementById('btnDescargarLicencias')?.addEventListener('click', function() {
        document.getElementById('modalDescargarLicencias').classList.add('active');
    });
    document.getElementById('cerrarModalDescargarLicencias')?.addEventListener('click', cerrarModal('modalDescargarLicencias'));
    document.getElementById('cancelarDescargarLicencias')?.addEventListener('click', cerrarModal('modalDescargarLicencias'));
    document.getElementById('descargaLicenciasTipo')?.addEventListener('change', function() {
        const rango = document.getElementById('rangoFechasLicencias');
        rango.style.display = this.value === 'periodo' ? 'flex' : 'none';
    });
    document.getElementById('descargarLicencias')?.addEventListener('click', descargarLicenciasPDF);

    // Reportes
    document.getElementById('filtroColegioReportes')?.addEventListener('change', function() {
        actualizarCursosFiltro('filtroCursoReportes', this.value);
    });
    document.getElementById('filtroCursoReportes')?.addEventListener('change', actualizarEstudiantesReporte);
    document.getElementById('btnGenerarPlanillaFinal')?.addEventListener('click', generarPlanillaFinal);
    document.getElementById('btnGenerarResumenAsistencia')?.addEventListener('click', generarResumenAsistencia);
    document.getElementById('btnGenerarInformeEstudiante')?.addEventListener('click', generarInformeEstudiante);

    // Estadísticas
    document.getElementById('filtroColegioEstadisticas')?.addEventListener('change', function() {
        actualizarCursosFiltro('filtroCursoEstadisticas', this.value);
    });
    document.getElementById('filtroCursoEstadisticas')?.addEventListener('change', renderizarEstadisticas);
    document.getElementById('cerrarModalVerEstudiante')?.addEventListener('click', cerrarModal('modalVerEstudiante'));
    document.getElementById('cerrarVerEstudiante')?.addEventListener('click', cerrarModal('modalVerEstudiante'));

    cargarSelectsColegios();
}

function cerrarModal(modalId) {
    return function() {
        document.getElementById(modalId)?.classList.remove('active');
    };
}

function mostrarBienvenidaDocente() {
    const nombre = datos.docente?.nombre || 'Sin docente';
    const welcome = document.getElementById('docenteWelcome');
    if (welcome) welcome.textContent = `Bienvenido, ${nombre}`;
    const setup = document.getElementById('docenteSetup');
    if (setup) setup.style.display = 'block';
    actualizarHeaderDocente();

    if (datos.docente) {
        document.getElementById('nombreDocente').value = datos.docente.nombre || '';
        document.getElementById('tituloDocente').value = datos.docente.titulo || '';
        document.getElementById('dniDocente').value = datos.docente.dni || '';
        document.getElementById('cuilDocente').value = datos.docente.cuil || '';
        document.getElementById('emailDocente').value = datos.docente.email || '';
        document.getElementById('celularDocente').value = datos.docente.celular || '';
        document.getElementById('domicilioDocente').value = datos.docente.domicilio || '';
        document.getElementById('ciudadDocente').value = datos.docente.ciudad || '';
        document.getElementById('telefonoFijoDocente').value = datos.docente.telefonoFijo || '';
        if (datos.docente.foto) {
            document.getElementById('fotoPreview').src = datos.docente.foto;
            document.getElementById('fotoPreviewContainer').style.display = 'block';
        }
    }
    const btnGuardar = document.getElementById('guardarDocente');
    if (btnGuardar) btnGuardar.textContent = datos.docente ? 'Actualizar datos' : 'Guardar datos del docente';
}

function guardarDatosDocente() {
    try {
        console.log('Guardando datos del docente...');
        datos.docente = {
            nombre: document.getElementById('nombreDocente')?.value || '',
            titulo: document.getElementById('tituloDocente')?.value || '',
            dni: document.getElementById('dniDocente')?.value || '',
            cuil: document.getElementById('cuilDocente')?.value || '',
            email: document.getElementById('emailDocente')?.value || '',
            celular: document.getElementById('celularDocente')?.value || '',
            domicilio: document.getElementById('domicilioDocente')?.value || '',
            ciudad: document.getElementById('ciudadDocente')?.value || '',
            telefonoFijo: document.getElementById('telefonoFijoDocente')?.value || '',
            foto: document.getElementById('fotoPreview')?.src || null
        };
        guardarDatos();
        mostrarBienvenidaDocente(); // actualiza el formulario y el header
        actualizarEstadisticas();
        mostrarToast('Datos del docente guardados correctamente', 'success');
        console.log('Docente guardado:', datos.docente);
    } catch (error) {
        console.error('Error al guardar docente:', error);
        mostrarToast('Error al guardar los datos', 'error');
    }
}

function actualizarEstadisticas() {
    document.getElementById('totalColegios').textContent = datos.colegios?.length || 0;
    document.getElementById('totalCursos').textContent = datos.cursos?.length || 0;
    document.getElementById('totalEstudiantes').textContent = datos.estudiantes?.length || 0;
    const materias = [...new Set(datos.cursos?.map(c => c.materia) || [])];
    document.getElementById('totalMaterias').textContent = materias.length;
}

function cargarSelectsColegios() {
    const selects = [
        'filtroColegiosCursos', 'colegioCurso', 'configColegio',
        'filtroColegioEstudiantes', 'colegioEstudiante', 'colegioImportar',
        'filtroColegioAsistencia', 'filtroColegioCalificaciones', 'filtroColegioConducta',
        'filtroColegioReportes', 'filtroColegioEstadisticas', 'filtroColegioHorario',
        'filtroColegioLicencias', 'colegioLicencia'
    ];
    selects.forEach(selectId => {
        const select = document.getElementById(selectId);
        if (select) {
            const options = '<option value="">Seleccione un Colegio</option>' +
                (datos.colegios || []).map(c => `<option value="${c.id}">${c.nombre}</option>`).join('');
            select.innerHTML = options;
        }
    });
    const filtroColegioHorario = document.getElementById('filtroColegioHorario');
    if (filtroColegioHorario) {
        filtroColegioHorario.innerHTML = '<option value="">Seleccione un colegio</option>' +
            (datos.colegios || []).map(c => `<option value="${c.id}">${c.nombre}</option>`).join('');
    }
}

function actualizarCursosFiltro(selectId, colegioId) {
    const select = document.getElementById(selectId);
    if (!select) return;
    if (!colegioId) {
        select.innerHTML = '<option value="">Seleccione un Curso</option>';
        return;
    }
    const cursos = (datos.cursos || []).filter(c => c.colegioId === parseInt(colegioId));
    select.innerHTML = '<option value="">Seleccione un Curso</option>' +
        cursos.map(c => `<option value="${c.id}">${c.anio}° "${c.division}" - ${c.materia}</option>`).join('');
}

// ============================================
// COLEGIOS
// ============================================

function renderizarColegios() {
    const grid = document.getElementById('colegiosGrid');
    if (!grid) return;
    if (datos.colegios.length === 0) {
        grid.innerHTML = '<div class="empty-state"><p>No hay colegios agregados. Haga clic en "Nuevo Colegio" para comenzar.</p></div>';
        return;
    }
    grid.innerHTML = datos.colegios.map(colegio => `
        <div class="colegio-card">
            ${colegio.logo ? `<img src="${colegio.logo}" alt="${colegio.nombre}" style="max-width: 100px; margin-bottom: 12px; border-radius: 8px;">` : ''}
            <h3>${colegio.nombre}</h3>
            <p>📍 ${colegio.direccion || 'Sin dirección'}</p>
            <p>📞 ${colegio.telefono || 'Sin teléfono'}</p>
            <div class="card-actions">
                <button class="btn btn-small btn-secondary" onclick="editarColegio(${colegio.id})">Editar</button>
                <button class="btn btn-small btn-danger" onclick="eliminarColegio(${colegio.id})">Eliminar</button>
            </div>
        </div>
    `).join('');
}

function abrirModalColegio() {
    document.getElementById('nombreColegio').value = '';
    document.getElementById('direccionColegio').value = '';
    document.getElementById('telefonoColegio').value = '';
    document.getElementById('logoPreview').src = '';
    document.getElementById('logoPreviewContainer').style.display = 'none';
    document.getElementById('modalColegio').classList.add('active');
}

function previewLogo(e) {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            document.getElementById('logoPreview').src = e.target.result;
            document.getElementById('logoPreviewContainer').style.display = 'block';
        };
        reader.readAsDataURL(file);
    }
}

function guardarColegio() {
    const nuevoColegio = {
        id: Date.now(),
        nombre: document.getElementById('nombreColegio').value,
        direccion: document.getElementById('direccionColegio').value,
        telefono: document.getElementById('telefonoColegio').value,
        logo: document.getElementById('logoPreview')?.src || null
    };
    if (!nuevoColegio.nombre) {
        mostrarToast('Por favor ingrese el nombre del colegio', 'error');
        return;
    }
    datos.colegios.push(nuevoColegio);
    guardarDatos();
    cerrarModal('modalColegio')();
    renderizarColegios();
    cargarSelectsColegios();
    actualizarEstadisticas();
    mostrarToast('Colegio guardado correctamente', 'success');
}

function editarColegio(id) {
    const colegio = datos.colegios.find(c => c.id === id);
    if (!colegio) return;
    document.getElementById('nombreColegio').value = colegio.nombre;
    document.getElementById('direccionColegio').value = colegio.direccion || '';
    document.getElementById('telefonoColegio').value = colegio.telefono || '';
    if (colegio.logo) {
        document.getElementById('logoPreview').src = colegio.logo;
        document.getElementById('logoPreviewContainer').style.display = 'block';
    }
    document.getElementById('guardarColegio').onclick = function() {
        guardarDatosColegio(id);
    };
    document.getElementById('modalColegio').classList.add('active');
}

function guardarDatosColegio(id) {
    const index = datos.colegios.findIndex(c => c.id === id);
    if (index === -1) return;
    datos.colegios[index] = {
        ...datos.colegios[index],
        nombre: document.getElementById('nombreColegio').value,
        direccion: document.getElementById('direccionColegio').value,
        telefono: document.getElementById('telefonoColegio').value,
        logo: document.getElementById('logoPreview')?.src || null
    };
    guardarDatos();
    cerrarModal('modalColegio')();
    renderizarColegios();
    cargarSelectsColegios();
    mostrarToast('Colegio actualizado correctamente', 'success');
    document.getElementById('guardarColegio').onclick = guardarColegio;
}

function eliminarColegio(id) {
    if (!confirm('¿Está seguro de eliminar este colegio? Se eliminarán todos los cursos y estudiantes asociados.')) return;
    datos.colegios = datos.colegios.filter(c => c.id !== id);
    datos.cursos = datos.cursos.filter(c => c.colegioId !== id);
    datos.estudiantes = datos.estudiantes.filter(e => e.colegioId !== id);
    guardarDatos();
    renderizarColegios();
    cargarSelectsColegios();
    actualizarEstadisticas();
    mostrarToast('Colegio eliminado correctamente', 'success');
}

// ============================================
// CURSOS (con prevención de duplicados)
// ============================================

function renderizarCursos() {
    const grid = document.getElementById('cursosGrid');
    const filtroColegio = document.getElementById('filtroColegiosCursos')?.value;
    const filtroTurno = document.getElementById('filtroTurnoCursos')?.value;
    if (!grid) return;
    let cursos = [...(datos.cursos || [])];
    if (filtroColegio) cursos = cursos.filter(c => c.colegioId === parseInt(filtroColegio));
    if (filtroTurno) cursos = cursos.filter(c => c.turno === filtroTurno);
    if (cursos.length === 0) {
        grid.innerHTML = '<div class="empty-state"><p>No hay cursos agregados. Haga clic en "Nuevo Curso" para comenzar.</p></div>';
        return;
    }
    grid.innerHTML = cursos.map(curso => {
        const colegio = datos.colegios.find(c => c.id === curso.colegioId);
        return `
            <div class="curso-card">
                <h3>${curso.anio}° "${curso.division}" - ${curso.materia}</h3>
                <p>🏫 ${colegio?.nombre || 'Sin colegio'}</p>
                <p>⏰ Turno: <span class="turno-badge turno-${curso.turno.toLowerCase()}">${curso.turno}</span></p>
                <p>👤 Preceptor/a: ${curso.preceptor || 'Sin asignar'}</p>
                <div class="card-actions">
                    <button class="btn btn-small btn-secondary" onclick="editarCurso(${curso.id})">Editar</button>
                    <button class="btn btn-small btn-danger" onclick="eliminarCurso(${curso.id})">Eliminar</button>
                </div>
            </div>
        `;
    }).join('');
}

function abrirModalCurso() {
    document.getElementById('tituloModalCurso').textContent = 'Agregar Curso';
    document.getElementById('cursoIdEdit').value = '';
    document.getElementById('colegioCurso').innerHTML = '<option value="">Seleccione un colegio</option>' +
        (datos.colegios || []).map(c => `<option value="${c.id}">${c.nombre}</option>`).join('');
    document.getElementById('anioCurso').value = '1';
    document.getElementById('divisionCurso').value = '1';
    document.getElementById('divisionLetras').value = 'A';
    document.getElementById('divisionTipo').value = 'numerica';
    document.getElementById('divisionNumericaGroup').style.display = 'block';
    document.getElementById('divisionLetrasGroup').style.display = 'none';
    document.getElementById('turnoCurso').value = 'Mañana';
    document.getElementById('materiaCurso').value = '';
    document.getElementById('preceptorCurso').value = '';
    document.getElementById('modalCurso').classList.add('active');
}

function guardarCurso() {
    const divisionTipo = document.getElementById('divisionTipo')?.value || 'numerica';
    let division = '';
    if (divisionTipo === 'numerica') {
        division = document.getElementById('divisionCurso').value + '°';
    } else {
        division = document.getElementById('divisionLetras').value;
    }
    const nuevoCurso = {
        id: Date.now(),
        colegioId: parseInt(document.getElementById('colegioCurso').value),
        anio: document.getElementById('anioCurso').value,
        division: division,
        divisionTipo: divisionTipo,
        turno: document.getElementById('turnoCurso').value,
        materia: document.getElementById('materiaCurso').value,
        preceptor: document.getElementById('preceptorCurso').value
    };
    if (!nuevoCurso.colegioId || !nuevoCurso.materia) {
        mostrarToast('Por favor complete los campos obligatorios', 'error');
        return;
    }
    const existe = datos.cursos.some(c =>
        c.colegioId === nuevoCurso.colegioId &&
        c.anio === nuevoCurso.anio &&
        c.division === nuevoCurso.division &&
        c.materia === nuevoCurso.materia &&
        c.turno === nuevoCurso.turno
    );
    if (existe) {
        mostrarToast('Este curso ya está registrado', 'error');
        return;
    }
    datos.cursos.push(nuevoCurso);
    guardarDatos();
    cerrarModal('modalCurso')();
    renderizarCursos();
    actualizarEstadisticas();
    mostrarToast('Curso guardado correctamente', 'success');
}

function editarCurso(id) {
    const curso = datos.cursos.find(c => c.id === id);
    if (!curso) return;
    document.getElementById('tituloModalCurso').textContent = 'Editar Curso';
    document.getElementById('cursoIdEdit').value = id;
    document.getElementById('colegioCurso').innerHTML = '<option value="">Seleccione un colegio</option>' +
        (datos.colegios || []).map(c => `<option value="${c.id}" ${c.id === curso.colegioId ? 'selected' : ''}>${c.nombre}</option>`).join('');
    document.getElementById('anioCurso').value = curso.anio;
    if (curso.divisionTipo === 'numerica') {
        document.getElementById('divisionTipo').value = 'numerica';
        document.getElementById('divisionNumericaGroup').style.display = 'block';
        document.getElementById('divisionLetrasGroup').style.display = 'none';
        const divNum = curso.division.replace('°', '');
        document.getElementById('divisionCurso').value = divNum;
    } else {
        document.getElementById('divisionTipo').value = 'letras';
        document.getElementById('divisionNumericaGroup').style.display = 'none';
        document.getElementById('divisionLetrasGroup').style.display = 'block';
        document.getElementById('divisionLetras').value = curso.division;
    }
    document.getElementById('turnoCurso').value = curso.turno;
    document.getElementById('materiaCurso').value = curso.materia;
    document.getElementById('preceptorCurso').value = curso.preceptor || '';
    document.getElementById('guardarCurso').onclick = function() {
        guardarDatosCurso(id);
    };
    document.getElementById('modalCurso').classList.add('active');
}

function guardarDatosCurso(id) {
    const index = datos.cursos.findIndex(c => c.id === id);
    if (index === -1) return;
    const divisionTipo = document.getElementById('divisionTipo')?.value || 'numerica';
    let division = '';
    if (divisionTipo === 'numerica') {
        division = document.getElementById('divisionCurso').value + '°';
    } else {
        division = document.getElementById('divisionLetras').value;
    }
    datos.cursos[index] = {
        ...datos.cursos[index],
        colegioId: parseInt(document.getElementById('colegioCurso').value),
        anio: document.getElementById('anioCurso').value,
        division: division,
        divisionTipo: divisionTipo,
        turno: document.getElementById('turnoCurso').value,
        materia: document.getElementById('materiaCurso').value,
        preceptor: document.getElementById('preceptorCurso').value
    };
    guardarDatos();
    cerrarModal('modalCurso')();
    renderizarCursos();
    mostrarToast('Curso actualizado correctamente', 'success');
    document.getElementById('guardarCurso').onclick = guardarCurso;
}

function eliminarCurso(id) {
    if (!confirm('¿Está seguro de eliminar este curso? Se eliminarán todos los estudiantes asociados.')) return;
    datos.cursos = datos.cursos.filter(c => c.id !== id);
    datos.estudiantes = datos.estudiantes.filter(e => e.cursoId !== id);
    guardarDatos();
    renderizarCursos();
    actualizarEstadisticas();
    mostrarToast('Curso eliminado correctamente', 'success');
}

// ============================================
// HORARIO (configuración y visualización) - CORREGIDO
// ============================================

function actualizarPeriodosHorario() {
    const turno = document.getElementById('configTurno')?.value;
    const container = document.getElementById('periodosContainer');
    if (!container) return;
    let periodos = [];
    if (turno === 'Mañana') periodos = periodosManana;
    else if (turno === 'Tarde') periodos = periodosTarde;
    else if (turno === 'Nocturno') periodos = periodosNocturno;
    else return;
    container.innerHTML = periodos.map(p => `
        <label>
            <input type="checkbox" class="periodo-checkbox" value="${p.id}" ${p.recreo ? 'disabled' : ''}>
            ${p.label} ${p.recreo ? '(recreo)' : ''}
        </label>
    `).join('');
}

function actualizarMateriasHorario() {
    const colegioId = document.getElementById('configColegio')?.value;
    const turno = document.getElementById('configTurno')?.value;
    const materiaSelect = document.getElementById('configMateria');
    if (!materiaSelect) return;
    if (!colegioId || !turno) {
        materiaSelect.innerHTML = '<option value="">Seleccione un curso</option>';
        return;
    }
    const cursos = (datos.cursos || []).filter(c => c.colegioId === parseInt(colegioId) && c.turno === turno);
    materiaSelect.innerHTML = '<option value="">Seleccione un curso</option>' +
        cursos.map(c => `<option value="${c.id}">${c.anio}° "${c.division}" - ${c.materia}</option>`).join('');
}

function guardarConfiguracionHorario() {
    const colegioId = document.getElementById('configColegio')?.value;
    const turno = document.getElementById('configTurno')?.value;
    const cursoId = document.getElementById('configMateria')?.value;
    const cargo = document.getElementById('configCargo')?.value;
    if (!colegioId || !turno || !cursoId) {
        mostrarToast('Por favor seleccione colegio, turno y materia', 'error');
        return;
    }
    const diasSeleccionados = [];
    document.querySelectorAll('.dia-checkbox:checked').forEach(checkbox => {
        diasSeleccionados.push(parseInt(checkbox.value));
    });
    const periodosSeleccionados = [];
    document.querySelectorAll('.periodo-checkbox:checked').forEach(checkbox => {
        periodosSeleccionados.push(parseInt(checkbox.value));
    });
    if (diasSeleccionados.length === 0 || periodosSeleccionados.length === 0) {
        mostrarToast('Debe seleccionar al menos un día y un período', 'error');
        return;
    }
    const curso = datos.cursos.find(c => c.id === parseInt(cursoId));
    const colegio = datos.colegios.find(c => c.id === parseInt(colegioId));
    let periodos = [];
    if (turno === 'Mañana') periodos = periodosManana;
    else if (turno === 'Tarde') periodos = periodosTarde;
    else if (turno === 'Nocturno') periodos = periodosNocturno;
    diasSeleccionados.forEach(dia => {
        periodosSeleccionados.forEach(periodoId => {
            const periodo = periodos.find(p => p.id === periodoId);
            if (!periodo || periodo.recreo) return;
            const nuevoHorario = {
                id: Date.now() + Math.random(),
                colegioId: parseInt(colegioId),
                cursoId: parseInt(cursoId),
                dia: dia,
                periodo: periodoId,
                horaInicio: periodo.inicio,
                horaFin: periodo.fin,
                cargo: cargo,
                cargaHoraria: 40 / 60,
                materia: curso?.materia,
                curso: `${curso?.anio}° "${curso?.division}"`,
                colegio: colegio?.nombre,
                turno: turno
            };
            datos.horarios.push(nuevoHorario);
        });
    });
    guardarDatos();
    renderizarHorarioPorColegio();
    mostrarToast('Horario guardado correctamente', 'success');
}

function renderizarHorarioPorColegio() {
    const colegioId = document.getElementById('filtroColegioHorario')?.value;
    const turno = document.getElementById('filtroTurnoHorario')?.value;
    const container = document.getElementById('horarioContainer');
    if (!container) return;
    if (!colegioId) {
        container.innerHTML = '<div class="empty-state"><p>Seleccione un colegio para ver el horario.</p></div>';
        return;
    }
    const colegio = datos.colegios.find(c => c.id === parseInt(colegioId));
    if (!colegio) return;
    const dias = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes'];
    let periodos = [];
    if (turno === 'Mañana') periodos = periodosManana;
    else if (turno === 'Tarde') periodos = periodosTarde;
    else if (turno === 'Nocturno') periodos = periodosNocturno;
    const horariosFiltrados = (datos.horarios || []).filter(h =>
        h.colegioId === parseInt(colegioId) && h.turno === turno
    );
    // Construir tabla correctamente
    let html = `<h3 class="turno-titulo">${colegio.nombre} - Turno ${turno}</h3>`;
    html += '<table class="horario-table"><thead><tr><th>Hora</th>';
    dias.forEach(dia => html += `<th>${dia}</th>`);
    html += '</tr></thead><tbody>';
    periodos.forEach(periodo => {
        if (periodo.recreo) {
            html += `<tr><td class="hora-cell" style="background:#F4F1DE;"><em>${periodo.label}</em></td>`;
            dias.forEach(() => html += '<td></td>');
            html += '</tr>';
            return;
        }
        html += `<tr><td class="hora-cell">${periodo.label}</td>`;
        dias.forEach((_, diaIndex) => {
            const horariosEnCelda = horariosFiltrados.filter(h =>
                h.dia === diaIndex && h.periodo === periodo.id
            );
            if (horariosEnCelda.length > 0) {
                const turnoClass = turno.toLowerCase();
                html += '<td>';
                horariosEnCelda.forEach(h => {
                    const curso = datos.cursos.find(c => c.id === h.cursoId);
                    html += `
                        <div class="horario-cell ${turnoClass}" data-id="${h.id}" onclick="abrirEditarHorario('${h.id}')">
                            <div class="curso-info">
                                <strong>${h.materia}</strong>
                                <span>${curso?.anio}° "${curso?.division}"</span>
                                <span>${h.cargo}</span>
                            </div>
                        </div>
                    `;
                });
                html += '</td>';
            } else {
                html += '<td></td>';
            }
        });
        html += '</tr>';
    });
    html += '</tbody></table>';
    container.innerHTML = html;
}

function abrirEditarHorario(id) {
    const horario = datos.horarios.find(h => h.id == id);
    if (!horario) return;
    document.getElementById('editarHorarioId').value = id;
    document.getElementById('editarCargo').value = horario.cargo || 'Titular';
    document.getElementById('editarDia').value = horario.dia;
    document.getElementById('editarPeriodo').value = horario.periodo;
    document.getElementById('modalEditarHorario').classList.add('active');
}

function guardarEdicionHorario() {
    const id = document.getElementById('editarHorarioId').value;
    const index = datos.horarios.findIndex(h => h.id == id);
    if (index === -1) return;
    datos.horarios[index].cargo = document.getElementById('editarCargo').value;
    datos.horarios[index].dia = parseInt(document.getElementById('editarDia').value);
    datos.horarios[index].periodo = parseInt(document.getElementById('editarPeriodo').value);
    guardarDatos();
    cerrarModal('modalEditarHorario')();
    renderizarHorarioPorColegio();
    mostrarToast('Horario actualizado correctamente', 'success');
}

function eliminarHorario() {
    const id = document.getElementById('editarHorarioId').value;
    if (!confirm('¿Está seguro de eliminar este horario?')) return;
    datos.horarios = datos.horarios.filter(h => h.id != id);
    guardarDatos();
    cerrarModal('modalEditarHorario')();
    renderizarHorarioPorColegio();
    mostrarToast('Horario eliminado correctamente', 'success');
}

// ============================================
// DESCARGA DE HORARIO EN PDF
// ============================================

function descargarHorarioPDF() {
    const colegioId = document.getElementById('filtroColegioHorario')?.value;
    const turno = document.getElementById('filtroTurnoHorario')?.value;
    if (!colegioId || !turno) {
        mostrarToast('Seleccione colegio y turno', 'error');
        return;
    }
    const colegio = datos.colegios.find(c => c.id == colegioId);
    if (!colegio) return;

    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({
        orientation: 'landscape',
        unit: 'mm',
        format: 'a4'
    });

    const pageWidth = 297;
    const margin = 5;
    let y = 10;

    doc.setFontSize(16);
    doc.setFont(undefined, 'bold');
    doc.text('HORARIOS', pageWidth / 2, y, { align: 'center' });
    y += 8;

    doc.setFontSize(12);
    doc.text(`${colegio.nombre.toUpperCase()} - Turno ${turno}`, pageWidth / 2, y, { align: 'center' });
    y += 10;

    const horarios = (datos.horarios || []).filter(h => h.colegioId == colegioId && h.turno === turno);
    if (horarios.length === 0) {
        doc.text('No hay horarios cargados para este colegio y turno.', margin, y);
        doc.save(`Horario_${colegio.nombre}_${turno}.pdf`);
        mostrarToast('No hay horarios', 'warning');
        return;
    }

    let periodos = [];
    if (turno === 'Mañana') periodos = periodosManana;
    else if (turno === 'Tarde') periodos = periodosTarde;
    else if (turno === 'Nocturno') periodos = periodosNocturno;

    const dias = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes'];
    const periodosClase = periodos.filter(p => !p.recreo);

    const header = ['Hora', ...dias];
    const body = periodosClase.map(periodo => {
        const row = [periodo.label];
        for (let dia = 0; dia < 5; dia++) {
            const enCelda = horarios.filter(h => h.dia === dia && h.periodo === periodo.id);
            if (enCelda.length > 0) {
                const textos = enCelda.map(h => {
                    const curso = datos.cursos.find(c => c.id === h.cursoId);
                    return `${h.materia} (${curso?.anio}° "${curso?.division}")`;
                });
                row.push(textos.join('\n'));
            } else {
                row.push('');
            }
        }
        return row;
    });

    doc.autoTable({
        head: [header],
        body: body,
        startY: y,
        styles: { fontSize: 8, cellPadding: 2 },
        headStyles: { fillColor: [42, 157, 143] },
        columnStyles: { 0: { cellWidth: 30 } }
    });

    doc.save(`Horario_${colegio.nombre}_${turno}.pdf`);
    mostrarToast('Horario descargado correctamente', 'success');
}

// ============================================
// DÍAS AFECTADOS
// ============================================

function renderizarDiasAfectados() {
    const container = document.getElementById('diasAfectadosList');
    if (!container) return;
    if (datos.diasAfectados.length === 0) {
        container.innerHTML = '<div class="empty-state"><p>No hay días afectados registrados.</p></div>';
        return;
    }
    const tipos = { feriado: 'Feriado', asueto: 'Asueto', 'feriado-puente': 'Feriado Puente', fumigacion: 'Fumigación', inclemencias: 'Inclemencias del Tiempo' };
    container.innerHTML = datos.diasAfectados.map(dia => `
        <div class="dia-afectado-item">
            <div>
                <strong>${tipos[dia.tipo] || dia.tipo}</strong>
                <span style="margin-left: 12px; color: var(--text-secondary);">
                    📅 ${new Date(dia.fecha).toLocaleDateString('es-AR')}
                </span>
                ${dia.descripcion ? `<p style="margin-top: 4px; font-size: 13px;">${dia.descripcion}</p>` : ''}
            </div>
            <button class="btn btn-small btn-danger" onclick="eliminarDiaAfectado(${dia.id})">Eliminar</button>
        </div>
    `).join('');
}

function abrirModalDiaAfectado() {
    document.getElementById('tipoDiaAfectado').value = 'feriado';
    document.getElementById('descripcionDiaAfectado').value = '';
    document.getElementById('fechaDiaAfectado').value = '';
    document.getElementById('modalDiaAfectado').classList.add('active');
}

function guardarDiaAfectado() {
    const nuevoDia = {
        id: Date.now(),
        tipo: document.getElementById('tipoDiaAfectado').value,
        descripcion: document.getElementById('descripcionDiaAfectado').value,
        fecha: document.getElementById('fechaDiaAfectado').value
    };
    if (!nuevoDia.fecha) {
        mostrarToast('Por favor seleccione una fecha', 'error');
        return;
    }
    datos.diasAfectados.push(nuevoDia);
    guardarDatos();
    cerrarModal('modalDiaAfectado')();
    renderizarDiasAfectados();
    mostrarToast('Día afectado guardado correctamente', 'success');
}

function eliminarDiaAfectado(id) {
    if (!confirm('¿Está seguro de eliminar este día afectado?')) return;
    datos.diasAfectados = datos.diasAfectados.filter(d => d.id !== id);
    guardarDatos();
    renderizarDiasAfectados();
    mostrarToast('Día afectado eliminado correctamente', 'success');
}

// ============================================
// ESTUDIANTES (funciones esenciales)
// ============================================

function renderizarEstudiantes() {
    const tbody = document.getElementById('estudiantesBody');
    const filtroColegio = document.getElementById('filtroColegioEstudiantes')?.value;
    const filtroCurso = document.getElementById('filtroCursoEstudiantes')?.value;
    const buscarTexto = document.getElementById('buscarEstudiante')?.value?.toLowerCase().trim() || '';

    if (!tbody) return;

    let estudiantes = [...(datos.estudiantes || [])];

    if (filtroColegio) {
        estudiantes = estudiantes.filter(e => e.colegioId === parseInt(filtroColegio));
    }
    if (filtroCurso) {
        estudiantes = estudiantes.filter(e => e.cursoId === parseInt(filtroCurso));
    }
    if (buscarTexto) {
        estudiantes = estudiantes.filter(e => {
            const nombreCompleto = `${e.apellidos || ''} ${e.nombres || ''}`.toLowerCase();
            const dni = (e.dni || '').toString().toLowerCase();
            return nombreCompleto.includes(buscarTexto) || dni.includes(buscarTexto);
        });
    }

    if (estudiantes.length === 0) {
        tbody.innerHTML = '<tr><td colspan="10" class="empty-state">No hay estudiantes encontrados</td></tr>';
        return;
    }

    tbody.innerHTML = estudiantes.map((estudiante, index) => {
        const curso = datos.cursos.find(c => c.id === estudiante.cursoId);
        return `
            <tr>
                <td>${index + 1}</td>
                <td>${estudiante.apellidos}, ${estudiante.nombres}</td>
                <td>${estudiante.dni || '-'}</td>
                <td>${estudiante.edad || '-'}</td>
                <td>${estudiante.domicilio || '-'}</td>
                <td>${estudiante.celular || '-'}</td>
                <td>${estudiante.correo || '-'}</td>
                <td>${estudiante.cud || 'No'}</td>
                <td>${estudiante.observaciones || '-'}</td>
                <td>
                    <button class="btn btn-small btn-secondary" onclick="editarEstudiante(${estudiante.id})">Editar</button>
                    <button class="btn btn-small btn-danger" onclick="eliminarEstudiante(${estudiante.id})">Eliminar</button>
                </td>
            </tr>
        `;
    }).join('');
}

function abrirModalEstudiante() {
    document.getElementById('tituloModalEstudiante').textContent = 'Agregar Estudiante';
    document.getElementById('estudianteIdEdit').value = '';
    document.getElementById('colegioEstudiante').innerHTML = '<option value="">Seleccione un colegio</option>' +
        (datos.colegios || []).map(c => `<option value="${c.id}">${c.nombre}</option>`).join('');
    document.getElementById('cursoEstudiante').innerHTML = '<option value="">Seleccione un curso</option>';
    ['apellidosEstudiante', 'nombresEstudiante', 'dniEstudiante', 'edadEstudiante',
     'domicilioEstudiante', 'celularEstudiante', 'correoEstudiante', 'observacionesEstudiante'].forEach(id => {
        document.getElementById(id).value = '';
    });
    document.getElementById('cudEstudiante').value = 'No';
    document.getElementById('modalEstudiante').classList.add('active');
}

function actualizarCursosEstudiante() {
    const colegioId = document.getElementById('colegioEstudiante')?.value;
    const select = document.getElementById('cursoEstudiante');
    if (!select) return;
    if (!colegioId) {
        select.innerHTML = '<option value="">Seleccione un curso</option>';
        return;
    }
    const cursos = (datos.cursos || []).filter(c => c.colegioId === parseInt(colegioId));
    select.innerHTML = '<option value="">Seleccione un curso</option>' +
        cursos.map(c => `<option value="${c.id}">${c.anio}° "${c.division}" - ${c.materia}</option>`).join('');
}

function guardarEstudiante() {
    const nuevoEstudiante = {
        id: Date.now(),
        colegioId: parseInt(document.getElementById('colegioEstudiante').value),
        cursoId: parseInt(document.getElementById('cursoEstudiante').value),
        apellidos: document.getElementById('apellidosEstudiante').value,
        nombres: document.getElementById('nombresEstudiante').value,
        dni: document.getElementById('dniEstudiante').value,
        edad: document.getElementById('edadEstudiante').value,
        domicilio: document.getElementById('domicilioEstudiante').value,
        celular: document.getElementById('celularEstudiante').value,
        correo: document.getElementById('correoEstudiante').value,
        cud: document.getElementById('cudEstudiante').value,
        observaciones: document.getElementById('observacionesEstudiante').value
    };
    if (!nuevoEstudiante.colegioId || !nuevoEstudiante.cursoId || !nuevoEstudiante.apellidos || !nuevoEstudiante.nombres) {
        mostrarToast('Por favor complete los campos obligatorios', 'error');
        return;
    }
    const nombreCompleto = `${nuevoEstudiante.apellidos.toLowerCase().trim()} ${nuevoEstudiante.nombres.toLowerCase().trim()}`;
    const duplicado = datos.estudiantes.find(e => {
        const existingName = `${e.apellidos || ''} ${e.nombres || ''}`.toLowerCase().trim();
        return existingName === nombreCompleto && e.cursoId === nuevoEstudiante.cursoId;
    });
    if (duplicado) {
        mostrarToast('Ya existe un estudiante con ese nombre en este curso', 'error');
        return;
    }
    datos.estudiantes.push(nuevoEstudiante);
    guardarDatos();
    cerrarModal('modalEstudiante')();
    renderizarEstudiantes();
    actualizarEstadisticas();
    mostrarToast('Estudiante guardado correctamente', 'success');
}

function editarEstudiante(id) {
    const estudiante = datos.estudiantes.find(e => e.id === id);
    if (!estudiante) return;
    document.getElementById('tituloModalEstudiante').textContent = 'Editar Estudiante';
    document.getElementById('estudianteIdEdit').value = id;
    document.getElementById('colegioEstudiante').innerHTML = '<option value="">Seleccione un colegio</option>' +
        (datos.colegios || []).map(c => `<option value="${c.id}" ${c.id === estudiante.colegioId ? 'selected' : ''}>${c.nombre}</option>`).join('');
    const cursos = (datos.cursos || []).filter(c => c.colegioId === estudiante.colegioId);
    document.getElementById('cursoEstudiante').innerHTML = '<option value="">Seleccione un curso</option>' +
        cursos.map(c => `<option value="${c.id}" ${c.id === estudiante.cursoId ? 'selected' : ''}>${c.anio}° "${c.division}" - ${c.materia}</option>`).join('');
    document.getElementById('apellidosEstudiante').value = estudiante.apellidos;
    document.getElementById('nombresEstudiante').value = estudiante.nombres;
    document.getElementById('dniEstudiante').value = estudiante.dni || '';
    document.getElementById('edadEstudiante').value = estudiante.edad || '';
    document.getElementById('domicilioEstudiante').value = estudiante.domicilio || '';
    document.getElementById('celularEstudiante').value = estudiante.celular || '';
    document.getElementById('correoEstudiante').value = estudiante.correo || '';
    document.getElementById('cudEstudiante').value = estudiante.cud || 'No';
    document.getElementById('observacionesEstudiante').value = estudiante.observaciones || '';
    document.getElementById('guardarEstudiante').onclick = function() {
        guardarDatosEstudiante(id);
    };
    document.getElementById('modalEstudiante').classList.add('active');
}

function guardarDatosEstudiante(id) {
    const index = datos.estudiantes.findIndex(e => e.id === id);
    if (index === -1) return;
    datos.estudiantes[index] = {
        ...datos.estudiantes[index],
        colegioId: parseInt(document.getElementById('colegioEstudiante').value),
        cursoId: parseInt(document.getElementById('cursoEstudiante').value),
        apellidos: document.getElementById('apellidosEstudiante').value,
        nombres: document.getElementById('nombresEstudiante').value,
        dni: document.getElementById('dniEstudiante').value,
        edad: document.getElementById('edadEstudiante').value,
        domicilio: document.getElementById('domicilioEstudiante').value,
        celular: document.getElementById('celularEstudiante').value,
        correo: document.getElementById('correoEstudiante').value,
        cud: document.getElementById('cudEstudiante').value,
        observaciones: document.getElementById('observacionesEstudiante').value
    };
    guardarDatos();
    cerrarModal('modalEstudiante')();
    renderizarEstudiantes();
    mostrarToast('Estudiante actualizado correctamente', 'success');
    document.getElementById('guardarEstudiante').onclick = guardarEstudiante;
}

function eliminarEstudiante(id) {
    if (!confirm('¿Está seguro de eliminar este estudiante?')) return;
    datos.estudiantes = datos.estudiantes.filter(e => e.id !== id);
    guardarDatos();
    renderizarEstudiantes();
    actualizarEstadisticas();
    mostrarToast('Estudiante eliminado correctamente', 'success');
}

// ============================================
// IMPORTAR DESDE EXCEL (sin cambios)
// ============================================

function abrirModalImportar() {
    document.getElementById('colegioImportar').innerHTML = '<option value="">Seleccione un colegio</option>' +
        (datos.colegios || []).map(c => `<option value="${c.id}">${c.nombre}</option>`).join('');
    document.getElementById('cursoImportar').innerHTML = '<option value="">Seleccione un curso</option>';
    document.getElementById('archivoExcel').value = '';
    document.getElementById('previewImport').style.display = 'none';
    document.getElementById('modalImportarEstudiantes').classList.add('active');
}

function actualizarCursosImportar() {
    const colegioId = document.getElementById('colegioImportar')?.value;
    const select = document.getElementById('cursoImportar');
    if (!select) return;
    if (!colegioId) {
        select.innerHTML = '<option value="">Seleccione un curso</option>';
        return;
    }
    const cursos = (datos.cursos || []).filter(c => c.colegioId === parseInt(colegioId));
    select.innerHTML = '<option value="">Seleccione un curso</option>' +
        cursos.map(c => `<option value="${c.id}">${c.anio}° "${c.division}" - ${c.materia}</option>`).join('');
}

let datosImportar = [];

function previewImport(e) {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function(e) {
        const data = new Uint8Array(e.target.result);
        const workbook = XLSX.read(data, { type: 'array' });
        const firstSheet = workbook.Sheets[workbook.SheetNames[0]];
        datosImportar = XLSX.utils.sheet_to_json(firstSheet, { header: 1 });
        const container = document.getElementById('previewTableContainer');
        let html = '<table class="data-table"><thead><tr>';
        if (datosImportar.length > 0) {
            datosImportar[0].forEach(header => {
                html += `<th>${header}</th>`;
            });
            html += '</tr></thead><tbody>';
            for (let i = 1; i < Math.min(6, datosImportar.length); i++) {
                html += '<tr>';
                datosImportar[i].forEach(cell => {
                    html += `<td>${cell || ''}</td>`;
                });
                html += '</tr>';
            }
        }
        html += '</tbody></table>';
        container.innerHTML = html;
        document.getElementById('previewImport').style.display = 'block';
    };
    reader.readAsArrayBuffer(file);
}

function importarEstudiantes() {
    const colegioId = document.getElementById('colegioImportar')?.value;
    const cursoId = document.getElementById('cursoImportar')?.value;
    if (!colegioId || !cursoId) {
        mostrarToast('Por favor seleccione un colegio y curso', 'error');
        return;
    }
    if (datosImportar.length < 2) {
        mostrarToast('El archivo no contiene datos', 'error');
        return;
    }
    const headers = datosImportar[0].map(h => h.toLowerCase().trim());
    const mapeo = {
        apellidos: headers.findIndex(h => h.includes('apellido')),
        nombres: headers.findIndex(h => h.includes('nombre')),
        dni: headers.findIndex(h => h.includes('dni')),
        edad: headers.findIndex(h => h.includes('edad')),
        domicilio: headers.findIndex(h => h.includes('domicilio') || h.includes('direccion')),
        celular: headers.findIndex(h => h.includes('celular') || h.includes('telefono')),
        correo: headers.findIndex(h => h.includes('correo') || h.includes('email') || h.includes('mail')),
        cud: headers.findIndex(h => h.includes('cud')),
        observaciones: headers.findIndex(h => h.includes('observacion') || h.includes('nota'))
    };
    let importados = 0, duplicados = 0;
    for (let i = 1; i < datosImportar.length; i++) {
        const fila = datosImportar[i];
        if (!fila || fila.length === 0) continue;
        const estudiante = {
            id: Date.now() + i,
            colegioId: parseInt(colegioId),
            cursoId: parseInt(cursoId),
            apellidos: mapeo.apellidos >= 0 ? fila[mapeo.apellidos] : '',
            nombres: mapeo.nombres >= 0 ? fila[mapeo.nombres] : '',
            dni: mapeo.dni >= 0 ? String(fila[mapeo.dni] || '') : '',
            edad: mapeo.edad >= 0 ? fila[mapeo.edad] : '',
            domicilio: mapeo.domicilio >= 0 ? fila[mapeo.domicilio] : '',
            celular: mapeo.celular >= 0 ? String(fila[mapeo.celular] || '') : '',
            correo: mapeo.correo >= 0 ? fila[mapeo.correo] : '',
            cud: mapeo.cud >= 0 ? (fila[mapeo.cud]?.toString().toLowerCase().startsWith('s') ? 'Sí' : 'No') : 'No',
            observaciones: mapeo.observaciones >= 0 ? fila[mapeo.observaciones] : ''
        };
        if (estudiante.apellidos && estudiante.nombres) {
            const nombreCompleto = `${estudiante.apellidos.toLowerCase().trim()} ${estudiante.nombres.toLowerCase().trim()}`;
            const duplicado = datos.estudiantes.find(e => {
                const existingName = `${e.apellidos || ''} ${e.nombres || ''}`.toLowerCase().trim();
                return existingName === nombreCompleto && e.cursoId === estudiante.cursoId;
            });
            if (duplicado) {
                duplicados++;
                continue;
            }
            datos.estudiantes.push(estudiante);
            importados++;
        }
    }
    guardarDatos();
    cerrarModal('modalImportarEstudiantes')();
    renderizarEstudiantes();
    actualizarEstadisticas();
    let mensaje = `${importados} estudiantes importados correctamente`;
    if (duplicados > 0) mensaje += `, ${duplicados} duplicados omitidos`;
    mostrarToast(mensaje, 'success');
}

// ============================================
// ASISTENCIA (funciones esenciales)
// ============================================

function renderizarAsistencia() {
    const tbody = document.getElementById('asistenciaBody');
    const cursoId = document.getElementById('filtroCursoAsistencia')?.value;
    const fecha = document.getElementById('fechaAsistencia')?.value || new Date().toISOString().split('T')[0];
    if (!tbody) return;
    if (!cursoId) {
        tbody.innerHTML = '<tr><td colspan="3" class="empty-state">Seleccione un curso para tomar asistencia</td></tr>';
        return;
    }
    const estudiantes = (datos.estudiantes || []).filter(e => e.cursoId === parseInt(cursoId));
    if (estudiantes.length === 0) {
        tbody.innerHTML = '<tr><td colspan="3" class="empty-state">No hay estudiantes en este curso</td></tr>';
        return;
    }
    const keyAsistencia = `${fecha}_${cursoId}`;
    if (!datos.asistencia[keyAsistencia]) datos.asistencia[keyAsistencia] = {};
    tbody.innerHTML = estudiantes.map((estudiante, index) => {
        const estado = datos.asistencia[keyAsistencia][estudiante.id] || 'P';
        return `
            <tr>
                <td>${index + 1}</td>
                <td>${estudiante.apellidos}, ${estudiante.nombres}</td>
                <td>
                    <select class="asistencia-select ${getAsistenciaClass(estado)}"
                            data-estudiante="${estudiante.id}"
                            onchange="cambiarAsistencia('${keyAsistencia}', ${estudiante.id}, this.value)">
                        <option value="P" ${estado === 'P' ? 'selected' : ''}>P - Presente</option>
                        <option value="AJ" ${estado === 'AJ' ? 'selected' : ''}>AJ - Ausente Justificado</option>
                        <option value="AI" ${estado === 'AI' ? 'selected' : ''}>AI - Ausente Injustificado</option>
                        <option value="T" ${estado === 'T' ? 'selected' : ''}>T - Tarde</option>
                    </select>
                </td>
            </tr>
        `;
    }).join('');
}

function getAsistenciaClass(estado) {
    switch(estado) {
        case 'P': return 'presente';
        case 'AJ': return 'ausente-j';
        case 'AI': return 'ausente-i';
        case 'T': return 'tarde';
        default: return 'presente';
    }
}

function cambiarAsistencia(keyAsistencia, estudianteId, valor) {
    datos.asistencia[keyAsistencia][estudianteId] = valor;
    const select = document.querySelector(`select[data-estudiante="${estudianteId}"]`);
    select.className = `asistencia-select ${getAsistenciaClass(valor)}`;
}

function guardarAsistencia() {
    guardarDatos();
    mostrarToast('Asistencia guardada correctamente', 'success');
}

function descargarAsistenciaDia() {
    const cursoId = document.getElementById('filtroCursoAsistencia')?.value;
    const fecha = document.getElementById('fechaAsistencia')?.value;
    if (!cursoId || !fecha) {
        mostrarToast('Por favor seleccione un curso y fecha', 'error');
        return;
    }
    generarPDFAsistencia(cursoId, fecha, fecha);
}

function descargarAsistenciaPeriodo() {
    const cursoId = document.getElementById('filtroCursoAsistencia')?.value;
    const fechaInicio = document.getElementById('fechaInicioAsistencia')?.value;
    const fechaFin = document.getElementById('fechaFinAsistencia')?.value;
    if (!cursoId || !fechaInicio || !fechaFin) {
        mostrarToast('Por favor complete todos los campos', 'error');
        return;
    }
    generarPDFAsistencia(cursoId, fechaInicio, fechaFin);
    cerrarModal('modalDescargarAsistencia')();
}

function generarPDFAsistencia(cursoId, fechaInicio, fechaFin) {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    const curso = datos.cursos.find(c => c.id === parseInt(cursoId));
    const estudiantes = (datos.estudiantes || []).filter(e => e.cursoId === parseInt(cursoId));
    const colegio = datos.colegios.find(c => c.id === curso?.colegioId);
    doc.setFontSize(16);
    doc.text('CONTROL DE ASISTENCIA', 105, 20, { align: 'center' });
    doc.setFontSize(12);
    doc.text(`${colegio?.nombre.toUpperCase() || ''}`, 105, 28, { align: 'center' });
    doc.setFontSize(10);
    doc.text(`Docente: ${datos.docente?.nombre || ''}`, 20, 38);
    doc.text(`Título: ${datos.docente?.titulo || ''}`, 20, 44);
    doc.text(`DNI: ${datos.docente?.dni || ''}`, 20, 50);
    doc.text(`Curso: ${curso?.anio}° "${curso?.division}" - ${curso?.materia}`, 150, 38);
    doc.text(`Turno: ${curso?.turno || ''}`, 150, 44);
    doc.text(`Período: ${new Date(fechaInicio).toLocaleDateString('es-AR')} al ${new Date(fechaFin).toLocaleDateString('es-AR')}`, 150, 50);
    const headers = ['N°', 'Apellidos y Nombres'];
    const fechas = [];
    let fechaActual = new Date(fechaInicio);
    const fechaFinDate = new Date(fechaFin);
    while (fechaActual <= fechaFinDate) {
        if (fechaActual.getDay() !== 0 && fechaActual.getDay() !== 6) {
            fechas.push(fechaActual.toISOString().split('T')[0]);
        }
        fechaActual.setDate(fechaActual.getDate() + 1);
    }
    headers.push(...fechas.map(f => new Date(f).toLocaleDateString('es-AR', { day: '2-digit', month: '2-digit' })));
    headers.push('Asistencias', 'Ausencias', '% Asistencia');
    const data = estudiantes.map((estudiante, index) => {
        const fila = [index + 1, `${estudiante.apellidos}, ${estudiante.nombres}`];
        let ausencias = 0, totalDias = 0;
        fechas.forEach(fecha => {
            const key = `${fecha}_${cursoId}`;
            const estado = datos.asistencia[key]?.[estudiante.id] || 'P';
            let simbolo = 'P';
            if (estado === 'AJ' || estado === 'AI') {
                ausencias++;
                simbolo = estado;
            } else if (estado === 'T') {
                simbolo = 'T';
            }
            fila.push(simbolo);
            totalDias++;
        });
        const asistencia = totalDias - ausencias;
        const porcentaje = totalDias > 0 ? Math.round((asistencia / totalDias) * 100) : 0;
        fila.push(asistencia, ausencias, `${porcentaje}%`);
        return fila;
    });
    doc.autoTable({
        head: [headers],
        body: data,
        startY: 60,
        styles: { fontSize: 8 },
        headStyles: { fillColor: [42, 157, 143] }
    });
    const finalY = doc.lastAutoTable.finalY + 20;
    doc.text('Firma del Docente: _________________________', 20, finalY);
    doc.text(`Aclaración: ${datos.docente?.nombre || ''}`, 20, finalY + 8);
    doc.save(`Asistencia_${curso?.materia}_${fechaInicio}_${fechaFin}.pdf`);
    mostrarToast('Asistencia descargada correctamente', 'success');
}

// ============================================
// TEMAS (nueva sección)
// ============================================

function renderizarTemas() {
    const container = document.getElementById('temasList');
    if (!container) return;
    if (!datos.temas || datos.temas.length === 0) {
        container.innerHTML = '<div class="empty-state"><p>No hay registros de temas. Agregue uno usando el formulario.</p></div>';
        return;
    }
    const temasOrdenados = [...datos.temas].sort((a, b) => new Date(b.fecha) - new Date(a.fecha));
    container.innerHTML = temasOrdenados.map(item => `
        <div class="tema-item">
            <div class="tema-header">
                <strong>📅 ${new Date(item.fecha).toLocaleDateString('es-AR')}</strong>
                <button class="btn btn-small btn-danger" onclick="eliminarTema(${item.id})">Eliminar</button>
            </div>
            <p><strong>Tema:</strong> ${item.tema}</p>
            <p><strong>Tareas:</strong> ${item.tareas}</p>
        </div>
    `).join('');
}

function guardarTema() {
    const fecha = document.getElementById('fechaTema').value;
    const tema = document.getElementById('temaClase').value.trim();
    const tareas = document.getElementById('tareasRealizar').value.trim();
    if (!fecha || !tema) {
        mostrarToast('Por favor complete la fecha y el tema de clase', 'error');
        return;
    }
    datos.temas.push({ id: Date.now(), fecha, tema, tareas });
    guardarDatos();
    renderizarTemas();
    document.getElementById('fechaTema').value = '';
    document.getElementById('temaClase').value = '';
    document.getElementById('tareasRealizar').value = '';
    mostrarToast('Registro guardado correctamente', 'success');
}

function eliminarTema(id) {
    if (!confirm('¿Está seguro de eliminar este registro?')) return;
    datos.temas = datos.temas.filter(t => t.id !== id);
    guardarDatos();
    renderizarTemas();
    mostrarToast('Registro eliminado', 'success');
}

function descargarTemasPDF() {
    if (!datos.temas || datos.temas.length === 0) {
        mostrarToast('No hay registros para descargar', 'error');
        return;
    }
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    doc.setFontSize(16);
    doc.text('REGISTRO DE TEMAS Y TAREAS', 105, 20, { align: 'center' });
    const colegioId = document.getElementById('filtroColegioHorario')?.value;
    const colegio = datos.colegios.find(c => c.id == colegioId);
    doc.setFontSize(12);
    doc.text(`Docente: ${datos.docente?.nombre || ''}`, 20, 30);
    doc.text(`Colegio: ${colegio?.nombre || 'No seleccionado'}`, 20, 36);
    doc.text(`Fecha de emisión: ${new Date().toLocaleDateString('es-AR')}`, 20, 42);
    const headers = ['Fecha', 'Tema de Clase', 'Tareas a Realizar'];
    const data = datos.temas.sort((a, b) => new Date(b.fecha) - new Date(a.fecha)).map(t => [
        new Date(t.fecha).toLocaleDateString('es-AR'),
        t.tema,
        t.tareas
    ]);
    doc.autoTable({
        head: [headers],
        body: data,
        startY: 50,
        styles: { fontSize: 9, cellPadding: 2 },
        headStyles: { fillColor: [42, 157, 143] },
        columnStyles: { 0: { cellWidth: 30 }, 1: { cellWidth: 70 }, 2: { cellWidth: 70 } }
    });
    const finalY = doc.lastAutoTable.finalY + 20;
    doc.text('Firma del Docente: _________________________', 20, finalY);
    doc.text(`Aclaración: ${datos.docente?.nombre || ''}`, 20, finalY + 8);
    doc.save('Registro_Temas_Tareas.pdf');
    mostrarToast('PDF descargado correctamente', 'success');
}

// ============================================
// CALIFICACIONES (funciones esenciales)
// ============================================

function renderizarCalificaciones() {
    const thead = document.getElementById('calificacionesHead');
    const tbody = document.getElementById('calificacionesBody');
    const cursoId = document.getElementById('filtroCursoCalificaciones')?.value;
    const trimestre = document.getElementById('filtroTrimestreCalificaciones')?.value || '1';
    const tipoNota = document.getElementById('tipoNotaCalificaciones')?.value || 'numerica';
    if (!thead || !tbody) return;
    if (!cursoId) {
        thead.innerHTML = '<tr><th>N°</th><th>Apellidos y Nombres</th></tr>';
        tbody.innerHTML = '<tr><td colspan="2" class="empty-state">Seleccione un curso para registrar calificaciones</td></tr>';
        return;
    }
    const estudiantes = (datos.estudiantes || []).filter(e => e.cursoId === parseInt(cursoId));
    const keyCalif = `curso_${cursoId}_trim_${trimestre}`;
    if (!datos.calificaciones[keyCalif]) datos.calificaciones[keyCalif] = { columnas: [], notas: {} };
    const columnas = datos.calificaciones[keyCalif].columnas || [];
    let htmlHeader = '<tr><th>N°</th><th>Apellidos y Nombres</th>';
    columnas.forEach((col, index) => {
        htmlHeader += `<th>${col.nombre} <button class="delete-col" onclick="eliminarColumna(${index})">×</button></th>`;
    });
    htmlHeader += '</tr>';
    thead.innerHTML = htmlHeader;
    if (estudiantes.length === 0) {
        tbody.innerHTML = `<tr><td colspan="${columnas.length + 2}" class="empty-state">No hay estudiantes en este curso</td></tr>`;
        return;
    }
    tbody.innerHTML = estudiantes.map((estudiante, index) => {
        let html = `<tr><td>${index + 1}</td><td>${estudiante.apellidos}, ${estudiante.nombres}</td>`;
        columnas.forEach(col => {
            const nota = datos.calificaciones[keyCalif].notas?.[estudiante.id]?.[col.id]?.nota || '';
            const comentario = datos.calificaciones[keyCalif].notas?.[estudiante.id]?.[col.id]?.comentario || '';
            if (tipoNota === 'numerica') {
                html += `<td>
                    <input type="number" class="nota-input ${getNotaClass(nota)}"
                           value="${nota}" min="1" max="10" step="0.5"
                           data-estudiante="${estudiante.id}" data-columna="${col.id}"
                           onchange="guardarNota('${keyCalif}', ${estudiante.id}, ${col.id}, this.value)">
                    <input type="text" class="comentario-input" placeholder="Comentario"
                           value="${comentario}"
                           data-estudiante="${estudiante.id}" data-columna="${col.id}"
                           onchange="guardarComentario('${keyCalif}', ${estudiante.id}, ${col.id}, this.value)">
                </td>`;
            } else {
                const opciones = ['', 'Deficiente', 'Mala', 'Buena', 'Muy Buena', 'Excelente'];
                html += `<td>
                    <select class="nota-letras-select ${getNotaLetrasClass(nota)}"
                            data-estudiante="${estudiante.id}" data-columna="${col.id}"
                            onchange="guardarNota('${keyCalif}', ${estudiante.id}, ${col.id}, this.value)">
                        ${opciones.map(op => `<option value="${op}" ${nota === op ? 'selected' : ''}>${op}</option>`).join('')}
                    </select>
                </td>`;
            }
        });
        html += '</tr>';
        return html;
    }).join('');
}

function getNotaClass(nota) {
    if (!nota) return '';
    const n = parseFloat(nota);
    if (n < 4) return 'nota-deficiente';
    if (n < 6) return 'nota-mala';
    if (n < 7) return 'nota-buena';
    if (n < 9) return 'nota-muy-buena';
    return 'nota-excelente';
}

function getNotaLetrasClass(nota) {
    if (!nota) return '';
    switch(nota) {
        case 'Deficiente': return 'deficiente';
        case 'Mala': return 'mala';
        case 'Buena': return 'buena';
        case 'Muy Buena': return 'muy-buena';
        case 'Excelente': return 'excelente';
        default: return '';
    }
}

function guardarNota(keyCalif, estudianteId, columnaId, valor) {
    if (!datos.calificaciones[keyCalif].notas) datos.calificaciones[keyCalif].notas = {};
    if (!datos.calificaciones[keyCalif].notas[estudianteId]) datos.calificaciones[keyCalif].notas[estudianteId] = {};
    datos.calificaciones[keyCalif].notas[estudianteId][columnaId] = {
        ...datos.calificaciones[keyCalif].notas[estudianteId][columnaId],
        nota: valor
    };
    const tipoNota = document.getElementById('tipoNotaCalificaciones')?.value || 'numerica';
    const input = document.querySelector(`[data-estudiante="${estudianteId}"][data-columna="${columnaId}"]`);
    if (input) {
        if (tipoNota === 'numerica') {
            input.className = `nota-input ${getNotaClass(valor)}`;
        } else {
            input.className = `nota-letras-select ${getNotaLetrasClass(valor)}`;
        }
    }
}

function guardarComentario(keyCalif, estudianteId, columnaId, valor) {
    if (!datos.calificaciones[keyCalif].notas) datos.calificaciones[keyCalif].notas = {};
    if (!datos.calificaciones[keyCalif].notas[estudianteId]) datos.calificaciones[keyCalif].notas[estudianteId] = {};
    datos.calificaciones[keyCalif].notas[estudianteId][columnaId] = {
        ...datos.calificaciones[keyCalif].notas[estudianteId][columnaId],
        comentario: valor
    };
}

function guardarColumna() {
    const nombreColumna = document.getElementById('nombreColumna').value;
    const cursoId = document.getElementById('filtroCursoCalificaciones')?.value;
    const trimestre = document.getElementById('filtroTrimestreCalificaciones')?.value || '1';
    if (!nombreColumna) {
        mostrarToast('Por favor ingrese el nombre de la evaluación', 'error');
        return;
    }
    if (!cursoId) {
        mostrarToast('Seleccione un curso primero', 'error');
        return;
    }
    const keyCalif = `curso_${cursoId}_trim_${trimestre}`;
    if (!datos.calificaciones[keyCalif]) datos.calificaciones[keyCalif] = { columnas: [], notas: {} };
    if (!datos.calificaciones[keyCalif].columnas) datos.calificaciones[keyCalif].columnas = [];
    datos.calificaciones[keyCalif].columnas.push({ id: Date.now(), nombre: nombreColumna });
    guardarDatos();
    cerrarModal('modalColumna')();
    renderizarCalificaciones();
    document.getElementById('nombreColumna').value = '';
    mostrarToast('Columna agregada correctamente', 'success');
}

function eliminarColumna(index) {
    if (!confirm('¿Está seguro de eliminar esta columna de calificaciones?')) return;
    const cursoId = document.getElementById('filtroCursoCalificaciones')?.value;
    const trimestre = document.getElementById('filtroTrimestreCalificaciones')?.value || '1';
    const keyCalif = `curso_${cursoId}_trim_${trimestre}`;
    datos.calificaciones[keyCalif].columnas.splice(index, 1);
    guardarDatos();
    renderizarCalificaciones();
    mostrarToast('Columna eliminada correctamente', 'success');
}

function guardarCalificaciones() {
    guardarDatos();
    mostrarToast('Calificaciones guardadas correctamente', 'success');
}

function descargarCalificacionesPDF() {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    const cursoId = document.getElementById('filtroCursoCalificaciones')?.value;
    const trimestre = document.getElementById('filtroTrimestreCalificaciones')?.value || '1';
    if (!cursoId) {
        mostrarToast('Por favor seleccione un curso', 'error');
        return;
    }
    const curso = datos.cursos.find(c => c.id === parseInt(cursoId));
    const estudiantes = (datos.estudiantes || []).filter(e => e.cursoId === parseInt(cursoId));
    const colegio = datos.colegios.find(c => c.id === curso?.colegioId);
    const keyCalif = `curso_${cursoId}_trim_${trimestre}`;
    const columnas = datos.calificaciones[keyCalif]?.columnas || [];
    doc.setFontSize(16);
    doc.text('PLANILLA DE CALIFICACIONES', 105, 20, { align: 'center' });
    doc.setFontSize(12);
    doc.text(`${colegio?.nombre.toUpperCase() || ''}`, 105, 28, { align: 'center' });
    doc.setFontSize(10);
    doc.text(`Docente: ${datos.docente?.nombre || ''}`, 20, 38);
    doc.text(`Título: ${datos.docente?.titulo || ''}`, 20, 44);
    doc.text(`DNI: ${datos.docente?.dni || ''}`, 20, 50);
    doc.text(`Curso: ${curso?.anio}° "${curso?.division}" - ${curso?.materia}`, 150, 38);
    doc.text(`Turno: ${curso?.turno || ''}`, 150, 44);
    doc.text(`Trimestre: ${trimestre}`, 150, 50);
    const headers = ['N°', 'Apellidos y Nombres', ...columnas.map(c => c.nombre)];
    const data = estudiantes.map((estudiante, index) => {
        const fila = [index + 1, `${estudiante.apellidos}, ${estudiante.nombres}`];
        columnas.forEach(col => {
            fila.push(datos.calificaciones[keyCalif]?.notas?.[estudiante.id]?.[col.id]?.nota || '-');
        });
        return fila;
    });
    doc.autoTable({
        head: [headers],
        body: data,
        startY: 60,
        styles: { fontSize: 9 },
        headStyles: { fillColor: [42, 157, 143] }
    });
    const finalY = doc.lastAutoTable.finalY + 20;
    doc.text('Firma del Docente: _________________________', 20, finalY);
    doc.text(`Aclaración: ${datos.docente?.nombre || ''}`, 20, finalY + 8);
    doc.save(`Calificaciones_${curso?.materia}_Trimestre${trimestre}.pdf`);
    mostrarToast('Calificaciones descargadas correctamente', 'success');
}

// ============================================
// CONDUCTA (funciones esenciales)
// ============================================

function renderizarConducta() {
    const container = document.getElementById('conductaList');
    const filtroColegio = document.getElementById('filtroColegioConducta')?.value;
    const filtroCurso = document.getElementById('filtroCursoConducta')?.value;
    if (!container) return;
    let conductas = [...(datos.conducta || [])];
    if (filtroColegio) conductas = conductas.filter(c => c.colegioId === parseInt(filtroColegio));
    if (filtroCurso) conductas = conductas.filter(c => c.cursoId === parseInt(filtroCurso));
    if (conductas.length === 0) {
        container.innerHTML = '<div class="empty-state"><p>No hay registros de conducta.</p></div>';
        return;
    }
    container.innerHTML = conductas.map(conducta => {
        const estudiante = datos.estudiantes.find(e => e.id === conducta.estudianteId);
        const curso = datos.cursos.find(c => c.id === conducta.cursoId);
        const colegio = datos.colegios.find(c => c.id === conducta.colegioId);
        return `
            <div class="conducta-item">
                <div class="conducta-header">
                    <span class="conducta-estudiante">${estudiante?.apellidos || ''}, ${estudiante?.nombres || ''}</span>
                    <span class="conducta-fecha">📅 ${new Date(conducta.fecha).toLocaleDateString('es-AR')}</span>
                </div>
                <p class="conducta-curso">📚 ${curso?.anio}° "${curso?.division}" - ${curso?.materia} - ${colegio?.nombre || ''}</p>
                <p class="conducta-descripcion"><strong>Descripción:</strong> ${conducta.descripcion}</p>
                <p class="conducta-descripcion"><strong>Medida tomada:</strong> ${conducta.medida}</p>
                <div class="card-actions">
                    <button class="btn btn-small btn-primary" onclick="verActa(${conducta.id})">Ver Acta</button>
                    <button class="btn btn-small btn-danger" onclick="eliminarConducta(${conducta.id})">Eliminar</button>
                </div>
            </div>
        `;
    }).join('');
}

function abrirModalLlamado() {
    document.getElementById('colegioConducta').innerHTML = '<option value="">Seleccione un colegio</option>' +
        (datos.colegios || []).map(c => `<option value="${c.id}">${c.nombre}</option>`).join('');
    document.getElementById('cursoConducta').innerHTML = '<option value="">Seleccione un curso</option>';
    document.getElementById('estudianteConducta').innerHTML = '<option value="">Seleccione un estudiante</option>';
    document.getElementById('descripcionConducta').value = '';
    document.getElementById('medidaConducta').value = '';
    document.getElementById('fechaConducta').value = new Date().toISOString().split('T')[0];
    document.getElementById('modalLlamadoAtencion').classList.add('active');
}

function actualizarCursosConducta() {
    const colegioId = document.getElementById('colegioConducta')?.value;
    const select = document.getElementById('cursoConducta');
    if (!select) return;
    if (!colegioId) {
        select.innerHTML = '<option value="">Seleccione un curso</option>';
        return;
    }
    const cursos = (datos.cursos || []).filter(c => c.colegioId === parseInt(colegioId));
    select.innerHTML = '<option value="">Seleccione un curso</option>' +
        cursos.map(c => `<option value="${c.id}">${c.anio}° "${c.division}" - ${c.materia}</option>`).join('');
}

function actualizarEstudiantesConducta() {
    const cursoId = document.getElementById('cursoConducta')?.value;
    const select = document.getElementById('estudianteConducta');
    if (!select) return;
    if (!cursoId) {
        select.innerHTML = '<option value="">Seleccione un estudiante</option>';
        return;
    }
    const estudiantes = (datos.estudiantes || []).filter(e => e.cursoId === parseInt(cursoId));
    select.innerHTML = '<option value="">Seleccione un estudiante</option>' +
        estudiantes.map(e => `<option value="${e.id}">${e.apellidos}, ${e.nombres}</option>`).join('');
}

function guardarLlamado() {
    const colegioId = parseInt(document.getElementById('colegioConducta').value);
    const cursoId = parseInt(document.getElementById('cursoConducta').value);
    const estudianteId = parseInt(document.getElementById('estudianteConducta').value);
    const fecha = document.getElementById('fechaConducta').value;
    if (!colegioId || !estudianteId || !fecha) {
        mostrarToast('Por favor complete los campos obligatorios', 'error');
        return;
    }
    const nuevoLlamado = {
        id: Date.now(),
        numeroActa: (datos.conducta?.length || 0) + 1,
        colegioId: colegioId,
        cursoId: cursoId,
        estudianteId: estudianteId,
        fecha: fecha,
        descripcion: document.getElementById('descripcionConducta').value,
        medida: document.getElementById('medidaConducta').value
    };
    datos.conducta.push(nuevoLlamado);
    guardarDatos();
    cerrarModal('modalLlamadoAtencion')();
    renderizarConducta();
    mostrarToast('Llamado de atención registrado correctamente', 'success');
}

function verActa(id) {
    const conducta = datos.conducta.find(c => c.id === id);
    if (!conducta) return;
    const estudiante = datos.estudiantes.find(e => e.id === conducta.estudianteId);
    const curso = datos.cursos.find(c => c.id === conducta.cursoId);
    const colegio = datos.colegios.find(c => c.id === conducta.colegioId);
    const html = `
        <div style="padding: 20px;">
            <h2 style="text-align: center; margin-bottom: 20px;">ACTA DE CONDUCTA</h2>
            <p><strong>N° de Acta:</strong> ${conducta.numeroActa}</p>
            <p><strong>Fecha:</strong> ${new Date(conducta.fecha).toLocaleDateString('es-AR')}</p>
            <hr style="margin: 15px 0;">
            <p><strong>Estudiante:</strong> ${estudiante?.apellidos || ''}, ${estudiante?.nombres || ''}</p>
            <p><strong>DNI:</strong> ${estudiante?.dni || '-'}</p>
            <p><strong>Curso:</strong> ${curso?.anio}° "${curso?.division}" - ${curso?.materia}</p>
            <p><strong>Establecimiento:</strong> ${colegio?.nombre || ''}</p>
            <hr style="margin: 15px 0;">
            <p><strong>Descripción de los hechos:</strong></p>
            <p style="white-space: pre-wrap;">${conducta.descripcion}</p>
            <hr style="margin: 15px 0;">
            <p><strong>Medida tomada:</strong></p>
            <p style="white-space: pre-wrap;">${conducta.medida}</p>
            <hr style="margin: 15px 0;">
            <p><strong>Docente:</strong> ${datos.docente?.nombre || ''}</p>
            <p><strong>Firma del Preceptor/a:</strong> _________________________</p>
        </div>
    `;
    document.getElementById('actaPreview').innerHTML = html;
    document.getElementById('verActa').setAttribute('data-id', id);
    document.getElementById('modalVerActa').classList.add('active');
}

function descargarActaPDF() {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    const conducta = datos.conducta.find(c => c.id === document.getElementById('verActa').getAttribute('data-id'));
    const estudiante = datos.estudiantes.find(e => e.id === conducta?.estudianteId);
    const curso = datos.cursos.find(c => c.id === conducta?.cursoId);
    const colegio = datos.colegios.find(c => c.id === conducta?.colegioId);
    doc.setFontSize(16);
    doc.text('ACTA DE CONDUCTA', 105, 20, { align: 'center' });
    doc.setFontSize(12);
    doc.text(`N° de Acta: ${conducta?.numeroActa}`, 20, 35);
    doc.text(`Fecha: ${new Date(conducta?.fecha).toLocaleDateString('es-AR')}`, 150, 35);
    doc.text('--- DATOS DEL ESTUDIANTE ---', 20, 50);
    doc.text(`Apellidos y Nombres: ${estudiante?.apellidos || ''}, ${estudiante?.nombres || ''}`, 20, 60);
    doc.text(`DNI: ${estudiante?.dni || '-'}`, 20, 68);
    doc.text(`Curso: ${curso?.anio}° "${curso?.division}" - ${curso?.materia}`, 20, 76);
    doc.text(`Establecimiento: ${colegio?.nombre || ''}`, 20, 84);
    doc.text('--- DESCRIPCIÓN DE LOS HECHOS ---', 20, 100);
    const descripcion = doc.splitTextToSize(conducta?.descripcion || '', 170);
    doc.text(descripcion, 20, 108);
    const yMedida = 108 + (descripcion.length * 6) + 10;
    doc.text('--- MEDIDA TOMADA ---', 20, yMedida);
    const medida = doc.splitTextToSize(conducta?.medida || '', 170);
    doc.text(medida, 20, yMedida + 8);
    const yFirma = yMedida + 8 + (medida.length * 6) + 20;
    doc.text(`Docente: ${datos.docente?.nombre || ''}`, 20, yFirma);
    doc.text('Firma del Preceptor/a: _________________________', 20, yFirma + 15);
    doc.save(`Acta_Conducta_${conducta?.numeroActa}.pdf`);
    mostrarToast('Acta descargada correctamente', 'success');
}

function eliminarConducta(id) {
    if (!confirm('¿Está seguro de eliminar este registro de conducta?')) return;
    datos.conducta = datos.conducta.filter(c => c.id !== id);
    guardarDatos();
    renderizarConducta();
    mostrarToast('Registro eliminado correctamente', 'success');
}

// ============================================
// LICENCIAS (funciones esenciales)
// ============================================

function renderizarLicencias() {
    const container = document.getElementById('licenciasList');
    const filtroColegio = document.getElementById('filtroColegioLicencias')?.value;
    if (!container) return;
    let licencias = [...(datos.licencias || [])];
    if (filtroColegio) licencias = licencias.filter(l => l.colegioId == filtroColegio);
    if (licencias.length === 0) {
        container.innerHTML = '<div class="empty-state"><p>No hay licencias registradas.</p></div>';
        return;
    }
    const licenciasOrdenadas = licencias.sort((a, b) => new Date(b.fechaInicio) - new Date(a.fechaInicio));
    container.innerHTML = licenciasOrdenadas.map(licencia => {
        const colegio = datos.colegios.find(c => c.id == licencia.colegioId);
        return `
            <div class="licencia-item">
                <div class="licencia-header">
                    <span class="licencia-tipo">${licencia.tipo} - ${colegio?.nombre || 'Sin colegio'}</span>
                    <span class="licencia-fecha">
                        📅 ${new Date(licencia.fechaInicio).toLocaleDateString('es-AR')} - ${new Date(licencia.fechaFin).toLocaleDateString('es-AR')}
                    </span>
                </div>
                <p class="licencia-detalles"><strong>Descripción:</strong> ${licencia.descripcion || 'Sin descripción'}</p>
                <p class="licencia-detalles"><strong>Horarios afectados:</strong> ${licencia.horariosAfectados || 'No especificado'}</p>
                ${licencia.documentos?.length ? `
                    <div class="licencia-documentos">
                        <strong>Documentos adjuntos:</strong>
                        ${licencia.documentos.map((doc, i) => `<a href="#" onclick="verDocumentoLicencia(${licencia.id}, ${i})">📎 ${doc.nombre}</a>`).join(' ')}
                    </div>
                ` : ''}
                <div class="card-actions" style="margin-top: 12px;">
                    <button class="btn btn-small btn-danger" onclick="eliminarLicencia(${licencia.id})">Eliminar</button>
                </div>
            </div>
        `;
    }).join('');
}

function guardarLicencia() {
    const colegioId = document.getElementById('colegioLicencia')?.value;
    const tipoSelect = document.getElementById('tipoLicencia');
    let tipo = tipoSelect.value;
    if (tipo === 'Otro') tipo = document.getElementById('tipoLicenciaOtroDetalle').value || 'Otro';
    const nuevaLicencia = {
        id: Date.now(),
        colegioId: colegioId,
        tipo: tipo,
        fechaInicio: document.getElementById('fechaInicioLicencia').value,
        fechaFin: document.getElementById('fechaFinLicencia').value,
        descripcion: document.getElementById('descripcionLicencia').value,
        horariosAfectados: document.getElementById('horariosAfectadosLicencia').value,
        documentos: []
    };
    if (!colegioId || !nuevaLicencia.fechaInicio || !nuevaLicencia.fechaFin) {
        mostrarToast('Por favor complete los campos obligatorios', 'error');
        return;
    }
    const inputDocs = document.getElementById('documentosLicencia');
    if (inputDocs.files.length > 0) {
        Array.from(inputDocs.files).forEach(file => {
            const reader = new FileReader();
            reader.onload = function(e) {
                nuevaLicencia.documentos.push({ nombre: file.name, datos: e.target.result });
            };
            reader.readAsDataURL(file);
        });
    }
    datos.licencias.push(nuevaLicencia);
    guardarDatos();
    cerrarModal('modalNuevaLicencia')();
    renderizarLicencias();
    mostrarToast('Licencia guardada correctamente', 'success');
    document.getElementById('tipoLicencia').value = 'Enfermedad';
    document.getElementById('tipoLicenciaOtroGroup').style.display = 'none';
    document.getElementById('fechaInicioLicencia').value = '';
    document.getElementById('fechaFinLicencia').value = '';
    document.getElementById('descripcionLicencia').value = '';
    document.getElementById('horariosAfectadosLicencia').value = '';
    document.getElementById('archivosAdjuntosList').innerHTML = '';
}

function eliminarLicencia(id) {
    if (!confirm('¿Está seguro de eliminar esta licencia?')) return;
    datos.licencias = datos.licencias.filter(l => l.id !== id);
    guardarDatos();
    renderizarLicencias();
    mostrarToast('Licencia eliminada correctamente', 'success');
}

function descargarLicenciasPDF() {
    const colegioId = document.getElementById('filtroColegioLicencias')?.value;
    const tipoDescarga = document.getElementById('descargaLicenciasTipo').value;
    let licencias = [...datos.licencias];
    if (colegioId) licencias = licencias.filter(l => l.colegioId == colegioId);
    if (tipoDescarga === 'periodo') {
        const fechaInicio = document.getElementById('fechaInicioLicenciaDescarga').value;
        const fechaFin = document.getElementById('fechaFinLicenciaDescarga').value;
        if (!fechaInicio || !fechaFin) {
            mostrarToast('Por favor seleccione el período', 'error');
            return;
        }
        licencias = licencias.filter(l => l.fechaInicio >= fechaInicio && l.fechaInicio <= fechaFin);
    }
    licencias.sort((a, b) => new Date(b.fechaInicio) - new Date(a.fechaInicio));
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    doc.setFontSize(16);
    doc.text('INFORME DE LICENCIAS', 105, 20, { align: 'center' });
    doc.setFontSize(12);
    const colegio = datos.colegios.find(c => c.id == colegioId);
    doc.text(`${colegio?.nombre?.toUpperCase() || 'TODOS LOS COLEGIOS'}`, 105, 28, { align: 'center' });
    doc.setFontSize(10);
    doc.text(`Docente: ${datos.docente?.nombre || ''}`, 20, 38);
    doc.text(`C.U.I.L.: ${datos.docente?.cuil || ''}`, 20, 44);
    doc.text(`DNI: ${datos.docente?.dni || ''}`, 20, 50);
    if (licencias.length === 0) {
        doc.setFontSize(12);
        doc.text('No hay licencias en el período seleccionado', 105, 60, { align: 'center' });
    } else {
        const headers = ['Tipo', 'Fecha Inicio', 'Fecha Fin', 'Descripción', 'Horarios Afectados'];
        const data = licencias.map(l => [
            l.tipo,
            new Date(l.fechaInicio).toLocaleDateString('es-AR'),
            new Date(l.fechaFin).toLocaleDateString('es-AR'),
            (l.descripcion || '-').substring(0, 30),
            (l.horariosAfectados || '-').substring(0, 20)
        ]);
        doc.autoTable({
            head: [headers],
            body: data,
            startY: 60,
            styles: { fontSize: 9 },
            headStyles: { fillColor: [42, 157, 143] }
        });
        const finalY = doc.lastAutoTable.finalY + 20;
        doc.text('Firma del Docente: _________________________', 20, finalY);
        doc.text(`Aclaración: ${datos.docente?.nombre || ''}`, 20, finalY + 8);
    }
    doc.save(`Licencias_${colegio?.nombre || 'Todos'}.pdf`);
    cerrarModal('modalDescargarLicencias')();
    mostrarToast('Informe de licencias generado correctamente', 'success');
}

// ============================================
// TRIMESTRES
// ============================================

function cargarTrimestres() {
    if (!datos.trimestres || datos.trimestres.length === 0) return;
    datos.trimestres.forEach((t, i) => {
        const num = i + 1;
        document.getElementById(`inicioTrim${num}`).value = t.inicio || '';
        document.getElementById(`finTrim${num}`).value = t.fin || '';
    });
}

function guardarTrimestres() {
    datos.trimestres = [
        { inicio: document.getElementById('inicioTrim1').value, fin: document.getElementById('finTrim1').value },
        { inicio: document.getElementById('inicioTrim2').value, fin: document.getElementById('finTrim2').value },
        { inicio: document.getElementById('inicioTrim3').value, fin: document.getElementById('finTrim3').value }
    ];
    guardarDatos();
    mostrarToast('Trimestres guardados correctamente', 'success');
}

// ============================================
// REPORTES (funciones esenciales)
// ============================================

function actualizarEstudiantesReporte() {
    const cursoId = document.getElementById('filtroCursoReportes')?.value;
    const select = document.getElementById('estudianteReporte');
    if (!select) return;
    if (!cursoId) {
        select.innerHTML = '<option value="">Seleccione un estudiante</option>';
        return;
    }
    const estudiantes = (datos.estudiantes || []).filter(e => e.cursoId === parseInt(cursoId));
    select.innerHTML = '<option value="">Seleccione un estudiante</option>' +
        estudiantes.map(e => `<option value="${e.id}">${e.apellidos}, ${e.nombres}</option>`).join('');
}

function generarPlanillaFinal() {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    const cursoId = document.getElementById('filtroCursoReportes')?.value;
    if (!cursoId) {
        mostrarToast('Por favor seleccione un curso', 'error');
        return;
    }
    const curso = datos.cursos.find(c => c.id === parseInt(cursoId));
    const estudiantes = (datos.estudiantes || []).filter(e => e.cursoId === parseInt(cursoId));
    const colegio = datos.colegios.find(c => c.id === curso?.colegioId);
    doc.setFontSize(16);
    doc.text('PLANILLA FINAL DE CALIFICACIONES', 105, 20, { align: 'center' });
    doc.setFontSize(12);
    doc.text(`${colegio?.nombre.toUpperCase() || ''}`, 105, 28, { align: 'center' });
    doc.setFontSize(10);
    doc.text(`Docente: ${datos.docente?.nombre || ''}`, 20, 38);
    doc.text(`Título: ${datos.docente?.titulo || ''}`, 20, 44);
    doc.text(`DNI: ${datos.docente?.dni || ''}`, 20, 50);
    doc.text(`Curso: ${curso?.anio}° "${curso?.division}" - ${curso?.materia}`, 150, 38);
    doc.text(`Turno: ${curso?.turno || ''}`, 150, 44);
    const headers = ['N°', 'Apellidos y Nombres', '1° Trim.', '2° Trim.', '3° Trim.', 'Promedio', 'Desempeño'];
    const data = estudiantes.map((estudiante, index) => {
        const notas = [];
        for (let t = 1; t <= 3; t++) {
            const keyCalif = `curso_${cursoId}_trim_${t}`;
            const columnas = datos.calificaciones[keyCalif]?.columnas || [];
            let suma = 0, count = 0;
            columnas.forEach(col => {
                const nota = datos.calificaciones[keyCalif]?.notas?.[estudiante.id]?.[col.id]?.nota;
                if (nota && !isNaN(parseFloat(nota))) {
                    suma += parseFloat(nota);
                    count++;
                }
            });
            notas.push(count > 0 ? (suma / count).toFixed(1) : '-');
        }
        const promedioNumerico = notas.filter(n => n !== '-').reduce((a, b) => a + parseFloat(b), 0) / notas.filter(n => n !== '-').length;
        const promedio = isNaN(promedioNumerico) ? '-' : promedioNumerico.toFixed(1);
        let desempeno = '-';
        if (promedio !== '-') {
            const p = parseFloat(promedio);
            if (p < 4) desempeno = 'Deficiente';
            else if (p < 6) desempeno = 'Malo';
            else if (p < 7) desempeno = 'Bueno';
            else if (p < 9) desempeno = 'Muy Bueno';
            else desempeno = 'Excelente';
        }
        return [index + 1, `${estudiante.apellidos}, ${estudiante.nombres}`, notas[0], notas[1], notas[2], promedio, desempeno];
    });
    doc.autoTable({
        head: [headers],
        body: data,
        startY: 60,
        styles: { fontSize: 9 },
        headStyles: { fillColor: [42, 157, 143] }
    });
    const finalY = doc.lastAutoTable.finalY + 20;
    doc.text('Firma del Docente: _________________________', 20, finalY);
    doc.text(`Aclaración: ${datos.docente?.nombre || ''}`, 20, finalY + 8);
    doc.save(`Planilla_Final_${curso?.materia}.pdf`);
    mostrarToast('Planilla final generada correctamente', 'success');
}

function generarResumenAsistencia() {
    const cursoId = document.getElementById('filtroCursoReportes')?.value;
    if (!cursoId) {
        mostrarToast('Por favor seleccione un curso', 'error');
        return;
    }
    const trim1 = datos.trimestres?.[0] || { inicio: '', fin: '' };
    if (!trim1.inicio || !trim1.fin) {
        mostrarToast('Por favor configure los trimestres primero', 'error');
        return;
    }
    generarPDFAsistencia(cursoId, trim1.inicio, trim1.fin);
}

function generarInformeEstudiante() {
    const estudianteId = document.getElementById('estudianteReporte')?.value;
    if (!estudianteId) {
        mostrarToast('Por favor seleccione un estudiante', 'error');
        return;
    }
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    const estudiante = datos.estudiantes.find(e => e.id === parseInt(estudianteId));
    const curso = datos.cursos.find(c => c.id === estudiante?.cursoId);
    const colegio = datos.colegios.find(c => c.id === curso?.colegioId);
    doc.setFontSize(16);
    doc.text('INFORME INDIVIDUAL DEL ESTUDIANTE', 105, 20, { align: 'center' });
    doc.setFontSize(12);
    doc.text(`${colegio?.nombre.toUpperCase() || ''}`, 105, 28, { align: 'center' });
    doc.setFontSize(10);
    doc.text(`Docente: ${datos.docente?.nombre || ''}`, 20, 38);
    doc.text(`Título: ${datos.docente?.titulo || ''}`, 20, 44);
    let y = 50;
    doc.setFont(undefined, 'bold');
    doc.text('DATOS PERSONALES', 20, y);
    doc.setFont(undefined, 'normal');
    y += 8;
    doc.text(`Apellidos y Nombres: ${estudiante?.apellidos || ''}, ${estudiante?.nombres || ''}`, 20, y);
    y += 6;
    doc.text(`DNI: ${estudiante?.dni || '-'}`, 20, y);
    y += 6;
    doc.text(`Domicilio: ${estudiante?.domicilio || '-'}`, 20, y);
    y += 6;
    doc.text(`Celular: ${estudiante?.celular || '-'}`, 20, y);
    y += 6;
    doc.text(`Correo: ${estudiante?.correo || '-'}`, 20, y);
    y += 10;
    doc.setFont(undefined, 'bold');
    doc.text('DATOS ACADÉMICOS', 20, y);
    doc.setFont(undefined, 'normal');
    y += 8;
    doc.text(`Curso: ${curso?.anio}° "${curso?.division}" - ${curso?.materia}`, 20, y);
    y += 6;
    doc.text(`Turno: ${curso?.turno || ''}`, 20, y);
    y += 6;
    doc.text(`Preceptor/a: ${curso?.preceptor || '-'}`, 20, y);
    y += 10;
    doc.setFont(undefined, 'bold');
    doc.text('CALIFICACIONES', 20, y);
    doc.setFont(undefined, 'normal');
    y += 8;
    for (let t = 1; t <= 3; t++) {
        const keyCalif = `curso_${curso?.id}_trim_${t}`;
        const columnas = datos.calificaciones[keyCalif]?.columnas || [];
        doc.text(`Trimestre ${t}:`, 20, y);
        y += 6;
        if (columnas.length === 0) {
            doc.text('Sin calificaciones registradas', 25, y);
            y += 8;
        } else {
            columnas.forEach(col => {
                const nota = datos.calificaciones[keyCalif]?.notas?.[estudianteId]?.[col.id]?.nota || '-';
                doc.text(`- ${col.nombre}: ${nota}`, 25, y);
                y += 5;
            });
            y += 5;
        }
    }
    y += 10;
    doc.setFont(undefined, 'bold');
    doc.text('ASISTENCIA', 20, y);
    doc.setFont(undefined, 'normal');
    y += 8;
    let presente = 0, ausenteJ = 0, ausenteI = 0, tarde = 0;
    Object.entries(datos.asistencia || {}).forEach(([key, valores]) => {
        if (key.includes(`_${curso?.id}_`)) {
            Object.values(valores).forEach(estado => {
                switch(estado) {
                    case 'P': presente++; break;
                    case 'AJ': ausenteJ++; break;
                    case 'AI': ausenteI++; break;
                    case 'T': tarde++; break;
                }
            });
        }
    });
    doc.text(`Presentes: ${presente}`, 25, y);
    y += 5;
    doc.text(`Ausentes Justificados: ${ausenteJ}`, 25, y);
    y += 5;
    doc.text(`Ausentes Injustificados: ${ausenteI}`, 25, y);
    y += 5;
    doc.text(`Tardes: ${tarde}`, 25, y);
    const conductasEstudiante = (datos.conducta || []).filter(c => c.estudianteId === estudianteId);
    y += 10;
    doc.setFont(undefined, 'bold');
    doc.text('CONDUCTA', 20, y);
    doc.setFont(undefined, 'normal');
    y += 8;
    if (conductasEstudiante.length === 0) {
        doc.text('Sin registros de conducta', 25, y);
    } else {
        conductasEstudiante.forEach(c => {
            doc.text(`- ${new Date(c.fecha).toLocaleDateString('es-AR')}: ${c.descripcion.substring(0, 50)}...`, 25, y);
            y += 5;
        });
    }
    y += 15;
    doc.text('Firma del Docente: _________________________', 20, y);
    doc.text(`Aclaración: ${datos.docente?.nombre || ''}`, 20, y + 8);
    doc.save(`Informe_${estudiante?.apellidos}_${estudiante?.nombres}.pdf`);
    mostrarToast('Informe generado correctamente', 'success');
}

// ============================================
// ESTADÍSTICAS (funciones esenciales)
// ============================================

function renderizarEstadisticas() {
    const container = document.getElementById('estadisticasContainer');
    const chartsContainer = document.getElementById('chartsContainer');
    const tableContainer = document.getElementById('estadisticasTableContainer');
    const cursoId = document.getElementById('filtroCursoEstadisticas')?.value;
    if (!container || !chartsContainer || !tableContainer) return;
    if (!cursoId) {
        container.innerHTML = '<div class="empty-state"><p>Seleccione un colegio y curso para ver las estadísticas.</p></div>';
        chartsContainer.style.display = 'none';
        tableContainer.style.display = 'none';
        return;
    }
    const estudiantes = (datos.estudiantes || []).filter(e => e.cursoId === parseInt(cursoId));
    if (estudiantes.length === 0) {
        container.innerHTML = '<div class="empty-state"><p>No hay estudiantes en este curso.</p></div>';
        chartsContainer.style.display = 'none';
        tableContainer.style.display = 'none';
        return;
    }
    container.innerHTML = '';
    chartsContainer.style.display = 'grid';
    tableContainer.style.display = 'block';
    renderChart('chartCalificaciones', 'doughnut', {
        labels: ['Deficiente (<4)', 'Malo (4-5)', 'Bueno (6)', 'Muy Bueno (7-8)', 'Excelente (9-10)'],
        datasets: [{
            data: calcularDistribucionNotas(cursoId),
            backgroundColor: ['#E76F51', '#E9C46A', '#2A9D8F', '#2874A6', '#6EC5B9']
        }]
    });
    renderChart('chartAsistencia', 'pie', {
        labels: ['Presentes', 'Ausentes Justificados', 'Ausentes Injustificados', 'Tardes'],
        datasets: [{
            data: calcularDistribucionAsistencia(cursoId),
            backgroundColor: ['#2A9D8F', '#2874A6', '#E76F51', '#E9C46A']
        }]
    });
    renderChart('chartConducta', 'bar', {
        labels: ['Sin Registros', 'Buenos (1-2)', 'Regulares (3-5)', 'Con Llamados (>5)'],
        datasets: [{
            label: 'Estudiantes',
            data: calcularDistribucionConducta(cursoId),
            backgroundColor: ['#2A9D8F', '#2874A6', '#E9C46A', '#E76F51']
        }]
    });
    renderTablaEstadisticas(estudiantes, cursoId);
}

function calcularDistribucionNotas(cursoId) {
    const counts = [0, 0, 0, 0, 0];
    for (let t = 1; t <= 3; t++) {
        const keyCalif = `curso_${cursoId}_trim_${t}`;
        const columnas = datos.calificaciones[keyCalif]?.columnas || [];
        (datos.estudiantes || []).filter(e => e.cursoId === parseInt(cursoId)).forEach(est => {
            columnas.forEach(col => {
                const nota = datos.calificaciones[keyCalif]?.notas?.[est.id]?.[col.id]?.nota;
                if (nota && !isNaN(parseFloat(nota))) {
                    const n = parseFloat(nota);
                    if (n < 4) counts[0]++;
                    else if (n < 6) counts[1]++;
                    else if (n < 7) counts[2]++;
                    else if (n < 9) counts[3]++;
                    else counts[4]++;
                }
            });
        });
    }
    return counts;
}

function calcularDistribucionAsistencia(cursoId) {
    let presente = 0, ausenteJ = 0, ausenteI = 0, tarde = 0;
    Object.entries(datos.asistencia || {}).forEach(([key, valores]) => {
        if (key.includes(`_${cursoId}_`)) {
            Object.values(valores).forEach(estado => {
                switch(estado) {
                    case 'P': presente++; break;
                    case 'AJ': ausenteJ++; break;
                    case 'AI': ausenteI++; break;
                    case 'T': tarde++; break;
                }
            });
        }
    });
    return [presente, ausenteJ, ausenteI, tarde];
}

function calcularDistribucionConducta(cursoId) {
    const counts = [0, 0, 0, 0];
    const conductasPorEstudiante = {};
    (datos.conducta || []).filter(c => c.cursoId === parseInt(cursoId)).forEach(c => {
        if (!conductasPorEstudiante[c.estudianteId]) conductasPorEstudiante[c.estudianteId] = 0;
        conductasPorEstudiante[c.estudianteId]++;
    });
    Object.values(conductasPorEstudiante).forEach(count => {
        if (count <= 2) counts[1]++;
        else if (count <= 5) counts[2]++;
        else counts[3]++;
    });
    const totalEstudiantes = (datos.estudiantes || []).filter(e => e.cursoId === parseInt(cursoId)).length;
    counts[0] = totalEstudiantes - Object.keys(conductasPorEstudiante).length;
    return counts;
}

function renderChart(canvasId, type, data) {
    const ctx = document.getElementById(canvasId);
    if (!ctx) return;
    const existingChart = Chart.getChart(ctx);
    if (existingChart) existingChart.destroy();
    new Chart(ctx, { type: type, data: data, options: { responsive: true, plugins: { legend: { position: 'bottom' } } } });
}

function renderTablaEstadisticas(estudiantes, cursoId) {
    const tbody = document.getElementById('estadisticasBody');
    if (!tbody) return;
    tbody.innerHTML = estudiantes.map((estudiante, index) => {
        let presente = 0, total = 0;
        Object.entries(datos.asistencia || {}).forEach(([key, valores]) => {
            if (key.includes(`_${cursoId}_`)) {
                if (valores[estudiante.id]) {
                    total++;
                    if (valores[estudiante.id] === 'P') presente++;
                }
            }
        });
        const asistencia = total > 0 ? Math.round((presente / total) * 100) : 100;
        let promedio = '-', desempeno = '-';
        for (let t = 1; t <= 3; t++) {
            const keyCalif = `curso_${cursoId}_trim_${t}`;
            const columnas = datos.calificaciones[keyCalif]?.columnas || [];
            let suma = 0, count = 0;
            columnas.forEach(col => {
                const nota = datos.calificaciones[keyCalif]?.notas?.[estudiante.id]?.[col.id]?.nota;
                if (nota && !isNaN(parseFloat(nota))) {
                    suma += parseFloat(nota);
                    count++;
                }
            });
            if (count > 0) {
                const p = suma / count;
                if (promedio === '-' || p < parseFloat(promedio)) promedio = p.toFixed(1);
            }
        }
        if (promedio !== '-') {
            const p = parseFloat(promedio);
            if (p < 4) desempeno = 'Deficiente';
            else if (p < 6) desempeno = 'Malo';
            else if (p < 7) desempeno = 'Bueno';
            else if (p < 9) desempeno = 'Muy Bueno';
            else desempeno = 'Excelente';
        }
        const conductas = (datos.conducta || []).filter(c => c.estudianteId === estudiante.id).length;
        let conducta = 'Sin registros';
        if (conductas === 1) conducta = '1 llamado';
        else if (conductas > 1) conducta = `${conductas} llamados`;
        return `
            <tr>
                <td>${index + 1}49
                <td>${estudiante.apellidos}, ${estudiante.nombres}49
                <td class="${asistencia >= 80 ? 'presente' : asistencia >= 50 ? 'tarde' : 'ausente-i'}">${asistencia}%49
                <td>${promedio} (${desempeno})49
                <td>${conducta}49
                <td>
                    <button class="btn btn-small btn-secondary" onclick="verEstadisticasEstudiante(${estudiante.id})">Ver</button>
                 49
            59
        `;
    }).join('');
}

function verEstadisticasEstudiante(estudianteId) {
    const estudiante = datos.estudiantes.find(e => e.id === estudianteId);
    document.getElementById('tituloEstudianteEstadistica').textContent =
        `Estadísticas de ${estudiante?.apellidos || ''}, ${estudiante?.nombres || ''}`;
    document.getElementById('modalVerEstudiante').classList.add('active');
}

// ============================================
// DIVISIÓN DE CURSOS
// ============================================

function cambiarTipoDivision() {
    const tipo = document.getElementById('divisionTipo')?.value;
    const numericaGroup = document.getElementById('divisionNumericaGroup');
    const letrasGroup = document.getElementById('divisionLetrasGroup');
    if (tipo === 'numerica') {
        numericaGroup.style.display = 'block';
        letrasGroup.style.display = 'none';
    } else {
        numericaGroup.style.display = 'none';
        letrasGroup.style.display = 'block';
    }
}

// ============================================
// GRÁFICOS AMPLIADOS
// ============================================

function enlargeChart(chartId) {
    const titulo = document.getElementById(chartId)?.parentElement?.querySelector('h3')?.textContent || 'Gráfico';
    document.getElementById('tituloGraficoAmpliado').textContent = titulo;
    const modal = document.getElementById('modalGraficoAmpliado');
    modal.classList.add('active');
    document.getElementById('cerrarModalGrafico')?.addEventListener('click', function() {
        modal.classList.remove('active');
    });
}

// ============================================
// UTILIDADES
// ============================================

function mostrarToast(mensaje, tipo = 'success') {
    let container = document.querySelector('.toast-container');
    if (!container) {
        container = document.createElement('div');
        container.className = 'toast-container';
        document.body.appendChild(container);
    }
    const toast = document.createElement('div');
    toast.className = `toast ${tipo}`;
    toast.textContent = mensaje;
    container.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
}

// Inicializar con datos vacíos si no existen
if (!localStorage.getItem('controlDocente')) {
    guardarDatos();
}