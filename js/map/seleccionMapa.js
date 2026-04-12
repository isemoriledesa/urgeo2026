import { AppState } from "../state.js";
import { getTablaServicios } from "../ui/tablaServicios.js";

let seleccionActiva = false;
let puntoInicio = null;
let rectangulo = null;



export function activarSeleccionMapa(){

  const map = AppState.map;

    map.on("mousedown", function(e){

    if(!e.originalEvent.shiftKey) return;

    seleccionActiva = true;
    puntoInicio = e.latlng;

    // 🔥 DESACTIVAR INTERACCIONES
    map.dragging.disable();
    map.boxZoom.disable(); // 👈 CLAVE
    map.doubleClickZoom.disable();

    rectangulo = L.rectangle([puntoInicio, puntoInicio], {
        color: "#1976d2",
        weight: 1,
        fillOpacity: 0.1
    }).addTo(map);

    });

  map.on("mousemove", function(e){

    if(!seleccionActiva || !rectangulo) return;

    rectangulo.setBounds(L.latLngBounds(puntoInicio, e.latlng));

  });

  map.on("mouseup", function(){

    if(!seleccionActiva) return;

    seleccionActiva = false;

    const bounds = rectangulo.getBounds();

    seleccionarMarkersEnArea(bounds);

    map.removeLayer(rectangulo);
    rectangulo = null;

    // 🔥 REACTIVAR INTERACCIONES
    map.dragging.enable();
    map.boxZoom.enable(); // 👈 IMPORTANTE
    map.doubleClickZoom.enable();

  });

}

// 🔥 FUNCIÓN INTERNA
function seleccionarMarkersEnArea(bounds){

  const table = getTablaServicios();
  if(!table) return;

  let encontrados = 0;

  AppState.markersLayer.eachLayer(marker => {

    if(bounds.contains(marker.getLatLng())){

      const row = table.getRow(marker.dataId);

      if(row && !row.isSelected()){
        row.select();
      }

      // resaltar
      const el = marker.getElement();
      if(el){
        el.classList.add("pin-selected");
      }

      encontrados++;
      
    }

  });

  // 🔥 SI NO HAY NADA → LIMPIAR TODO
  if(encontrados === 0){
    limpiarSeleccion();
  }

  const total = table.getSelectedData().length;
  filtrarTablaPorSeleccion();
  M.toast({html: `Total seleccionados: ${total}.`});
  
}

export function limpiarSeleccion(){

  const table = getTablaServicios();
  if(table) table.deselectRow();

  AppState.markersLayer.eachLayer(marker => {
    const el = marker.getElement();

    if(el){
      el.classList.remove("pin-selected");
    }
  });
}

function filtrarTablaPorSeleccion(){

  const table = getTablaServicios();
  if(!table) return;

  const selected = table.getSelectedData();

  if(selected.length === 0){
    table.clearFilter(); // 🔥 mostrar todo
    return;
  }

  const ids = selected.map(r => r.mkey2);

  table.setFilter(function(data){
    return ids.includes(data.mkey2);
  });

}