import { AppState } from '../state.js';
import { COLOR_ESTADO } from '../config/estadoConfig.js';

let table = null;

export function getTablaServicios(){
  return table;
}

export function crearTablaServicios(data){
    if(table){
      table.setData(data); // 🔥 reutiliza
      return table;
    }

    table = new Tabulator("#tablaServicios", {
        data:data,  
        index : "mkey2",
        height:"550px",
        selectableRows: 1,
        columns:[
            {title:"Estado", field:"desc_stat", width:80, headerFilter:"input"},
            {title:"Unidad", field:"mnumuni", sorter:"string",width:30, headerFilter:"input"},
            {title:"Fecha", field:"mfecha", sorter:"string", formatter:"datetime", formatterParams:{inputFormat:"yyyy-MM-dd", outputFormat:"dd/MM/yyyy"}, width:70, headerFilter:"input",headerFilterParams:{elementAttributes:{type:"date" }}}, 
            {title:"Nº Hist", field:"cod_pac",width:60, headerFilter:"input"},
            {title:"Nro Doc", field:"nro_doc",width:75, headerFilter:"input"},
            {title:"Paciente", field:"px",width:200, headerFilter:"input"},
            {title:"Domicilio", field:"nom_via",width:200, headerFilter:"input"},
            {title:"Distrito", field:"nom_dst",width:80, headerFilter:"input"},
            {title:"Telefono", field:"mteleanex",width:80,headerFilter:"input"},
            {title:"Profesional", field:"prof",width:100, headerFilter:"input"},
            {title:"Est", field:"mstatus", visible:false, sorter:"number"},
        ],
        initialSort:[
            {column:"mnumuni", dir:"asc"},
            {column:"mstatus", dir:"asc"}
           
            
        ],
        rowFormatter:function(row){
          const data = row.getData();
          const color = COLOR_ESTADO[data.mstatus];

          if(color){
            row.getElement().style.backgroundColor = color;
          }
        }
    });

    table.on("rowClick", function(e, row){
      console.log("CLICK OK");

      const t = row.getTable();
      t.deselectRow();
      row.select();

      const data = row.getData();

      if(data.coordy && data.coordx){
        AppState.map.setView([data.coordy, data.coordx], 16);
      }
    });

  // conectar botón Excel
  const btn = document.getElementById("btnXls");

  if(btn){
    btn.onclick = () => {
      table.download("xlsx","servicios.xlsx",{sheetName:"Servicios"});
    };
  }

  return table;
}