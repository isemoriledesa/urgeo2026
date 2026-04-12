<!doctype html>
<html lang="es">
<head>
  <title>Urgeo 2026</title>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0">

  <!-- Leaflet -->
  <link rel="stylesheet" href="/cdns/leaflet_1.8/leaflet.css" />

  <!-- Materialize -->
  <link rel="stylesheet" href="/cdns/mcss_1.0/css/materialize.min.css">
  <link href="https://fonts.googleapis.com/icon?family=Material+Icons" rel="stylesheet">
  <link href="libs/leaflet.extra-markers.min.css" rel="stylesheet">
  <link rel="stylesheet" href="https://unpkg.com/leaflet-draw@1.0.4/dist/leaflet.draw.css">
  <link href="https://unpkg.com/tabulator-tables@6.3.1/dist/css/tabulator.min.css" rel="stylesheet">
  <link rel="stylesheet" href="css/main.css">
</head>

<body>

  <!-- MAPA -->
    
	<div class="row" style="position: relative;">
		<div class="col s12 green map" id="map" style="position: relative;" ></div>
        <div id="floating-panel" class="floating-panel"></div>

		
		<div id="modalrpt" class="modal modal-fixed-footer">	
			<div class="modal-content">
				<div id="tablaServicios"></div>
			</div>

			<div class="modal-footer">
				<a href="#!" class="modal-close waves-effect waves-green btn-flat red white-text">Cerrar</a>
				<a href="#!" id="btnXls" class="waves-effect waves-red btn-flat blue white-text">Descargar</a>
          	</div>
		</div>	
		
		<div class="fixed-action-btn" id="btnMenu">
			<a class="btn-floating btn-large red">
				<i class="large material-icons">menu</i>
			</a>
			<ul>
				<li><a data-target="modalrpt" class="btn-floating blue darken-1 tooltipped modal-trigger"  data-tooltip="Listado de pacientes" data-position="left">
						<i class="material-icons">grid_on</i>
					</a>
				</li>
				  <!-- <li><a class="btn-floating orange tooltipped" data-tooltip="Cerrar Sesión" data-position="left" href="logout.php" ><i class="material-icons">exit_to_app</i></a></li> -->
			</ul>
		</div>

	</div>

  <!-- LIBRERÍAS (NO módulos) -->
  <script src="/cdns/leaflet_1.8/leaflet.js"></script>
  <script src="https://unpkg.com/leaflet-draw/dist/leaflet.draw.js"></script>
  <link rel="stylesheet" href="https://unpkg.com/leaflet-draw@1.0.4/dist/leaflet.draw.css">
  <script src="js/leaflet-providers.js"></script>
  <script src="/cdns/mcss_1.0/js/materialize.min.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/luxon/build/global/luxon.min.js"></script>
  <!-- <script src="js/xlsx.full.min.js"></script> -->
   <script src="https://unpkg.com/tabulator-tables@6.3.1/dist/js/tabulator.min.js"></script>
  <script src="libs/leaflet.extra-markers.min.js"></script>
  <script src="https://oss.sheetjs.com/sheetjs/xlsx.full.min.js"></script>
  <!--  TU APP (MÓDULO ÚNICO) -->
  <script type="module" src="js/app.js"></script>

</body>
</html>
