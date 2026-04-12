import { serviciosSisgad } from '../services/serviciosSisgad.js';
import { limpiarMarkers, agregarMarker } from '../map/markers.js';
import { AppState } from '../state.js';
import { crearTablaServicios } from '../ui/tablaServicios.js';

export function createFloatingServicePanel() {
    const panel = document.getElementById('floating-panel');

    panel.innerHTML = `
        <div class="input-field">
        <select id="srv">
            <option value="05" selected>Urgencias</option>
            <option value="06">Hospital en Casa</option>
            <option value="08">Paliativos Med Gral</option>
            <option value="13">Paliativos Med Fisica</option>
            <option value="11">Paliativos Psicología</option>
            <option value="12">Paliativos Nutrición</option>
            <option value="15">Paliativos Terapia Física</option>
            <option value="16">Paliativos Serv Social</option>
        </select>
        <label>Servicio</label>
        </div>

        <button id="btnLoadSrv" class="btn blue darken-2">
        Cargar Servicios
        </button>
    `;
    
    const select = panel.querySelector('#srv');
    const btn = panel.querySelector('#btnLoadSrv');
    
    /* Materialize */
    M.FormSelect.init(select);

    btn.addEventListener('click', async () => {
        if (AppState.loading) return;

        try {
            AppState.loading = true;
            btn.disabled = true;
            btn.textContent = 'Cargando...';

            const servicio = select.value;
            AppState.servicioActivo = servicio;

            limpiarMarkers();

            const srvsg = await serviciosSisgad(servicio);

            crearTablaServicios(srvsg);
            console.log('Respuesta serviciosSisgad:', srvsg);
            M.toast({ html: `Cargados ${srvsg.length} servicios` });
            //console.log('Es array?', Array.isArray(srvsg));

            srvsg.forEach(p => agregarMarker(p));

        } catch (err) {
            M.toast({ html: err.message });
        } finally {
            AppState.loading = false;
            btn.disabled = false;
            btn.textContent = 'Cargar Servicios';
        }
    });

  return panel;
}

