import { createMap } from './map/map.js';
import { AppState } from './state.js';
import { createFloatingServicePanel } from './ui/floatingServicePanel.js';
import { getTablaServicios } from './ui/tablaServicios.js';
import { activarSeleccionMapa } from "./map/seleccionMapa.js";

document.addEventListener('DOMContentLoaded', () => {

  AppState.map = createMap('map');
  
  // 👇 capa donde vivirán todos los markers
  AppState.markersLayer = L.layerGroup().addTo(AppState.map);

  createFloatingServicePanel();

  M.FormSelect.init(document.querySelectorAll('select'));

  activarSeleccionMapa();
  
  M.Modal.init(document.querySelectorAll('.modal'), {
  onOpenEnd: function() {
    const tabla = getTablaServicios();

    if(tabla){
      setTimeout(() => tabla.redraw(), 50); // 🔥 importante
    }
  }
});

  M.FloatingActionButton.init(document.querySelectorAll('.fixed-action-btn'), {
    direction: 'left',
    hoverEnabled: false
  });
  //console.log('Mapa y panel cargados', AppState.map);
});