// js/map/map.js
export function createMap(containerId) {

  const map = L.map(containerId, {
    center: [-12.06470639, -77.056932746],
    zoom: 11,
    zoomControl: true
  });

  const baseLayers = {
    'Google': L.tileLayer.provider('Google'),
    'OpenStreetMap': L.tileLayer.provider('OpenStreetMap.Mapnik'),
    'Here Maps': L.tileLayer.provider('HEREv3.normalDay'),
    'Geodir': L.tileLayer.provider('Geodir')
  };

  baseLayers.Google.addTo(map);

  L.control.layers(baseLayers, {}, { collapsed: true }).addTo(map);

  return map;
}
