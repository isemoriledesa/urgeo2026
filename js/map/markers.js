import { AppState } from '../state.js';
import { COLOR_ESTADO } from '../config/estadoConfig.js';

export function limpiarMarkers() {
  AppState.markersLayer.clearLayers();
}

export function agregarMarker(p) {

  const lat = Number(p.coordy);
  const lng = Number(p.coordx);

  if (!Number.isFinite(lat) || !Number.isFinite(lng)) return;

  const color = COLOR_ESTADO[p.mstatus] || '#cccccc';
  const esActivo = p.mstatus == 1;

  let size;
  let svg;

  if (esActivo) {
    size = 46;
    svg = `
      <svg width="${size}" height="${size}" viewBox="0 0 24 24"
           style="filter: drop-shadow(0px 2px 3px rgba(0,0,0,.4));">
        <path d="M12 2C8 2 5 5 5 9c0 5 7 13 7 13s7-8 7-13c0-4-3-7-7-7z"
          fill="${color}" stroke="#444" stroke-width="0.7"/>
        <text x="12" y="11" text-anchor="middle" dy=".35em"
              font-size="6" font-weight="bold" fill="#333">
          ${p.mnumuni}
        </text>
      </svg>
    `;
  } else {
    size = 25;
    svg = `
      <svg width="${size}" height="${size}" viewBox="0 0 20 20">
        <circle cx="10" cy="10" r="6"
          fill="${color}" stroke="#333" stroke-width="1"/>
      </svg>
    `;
  }

  const icon = L.divIcon({
    className: 'pin-wrapper',
    html: svg,
    iconSize: [size, size],
    iconAnchor: esActivo ? [size/2, size] : [size/2, size/2]
  });

  // 🔥 CREAR marker en variable
  const marker = L.marker([lat, lng], { icon, draggable: true });

  // comprueba si funciona el click
  /*
  marker.on("click", function(){
    console.log(this.dataId);
  });
  */
  // 🔥 AQUÍ VA TU VÍNCULO
  marker.dataId = p.mkey2;

  // agregar al mapa
  marker.addTo(AppState.markersLayer)
        .bindTooltip(`[${p.cod_pac}] ${p.px}`);
}