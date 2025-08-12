// Mapa de imágenes por tipo
var IMGS = {
  'Compacto':      ['Compacto1.png','Compacto2.png','Compacto3.png'],
  'Mediano':       ['Mediano1.png','Mediano2.png','Mediano3.png'],
  'Todo Terreno':  ['TodoTerreno1.png','TodoTerreno2.png','TodoTerreno3.png'],
  'Familiar':      ['Familiar1.png','Familiar2.png','Familiar3.png']
};

// Descripciones por archivo (según cuadro del PDF)
var DESC = {
  'Compacto1.png':'KIA PICANTO, Año 2016',
  'Compacto2.png':'FORD FIESTA ST, Año 2015',
  'Compacto3.png':'PEUGEOT 308, Año 2018',
  'Mediano1.png':'HONDA CITY CAR, Año 2017',
  'Mediano2.png':'MERCEDES SLS, Año 2015',
  'Mediano3.png':'FORD FIESTA ST, Año 2016',
  'TodoTerreno1.png':'TOYOTA FJ CRUISER, Año 2016',
  'TodoTerreno2.png':'TOYOTA Prado, Año 2018',
  'TodoTerreno3.png':'NISSAN JUKE, Año 2017',
  'Familiar1.png':'TOYOTA SIENNA, Año 2018',
  'Familiar2.png':'DODGE GRAND CARAVANE, Año 2015',
  'Familiar3.png':'HYUNDAI ELANTRA, Año 2016'
};

var _listaActual = [];

// Coloca miniaturas y principal para el tipo seleccionado
function mostrarTodo() {
  var tipo = $('#tipoVehiculo option:selected').text(); // Compacto | Mediano | Todo Terreno | Familiar
  _listaActual = IMGS[tipo] || [];

  // Miniaturas
  $('#img1').attr('src', 'images/' + (_listaActual[0] || '') );
  $('#img2').attr('src', 'images/' + (_listaActual[1] || '') );
  $('#img3').attr('src', 'images/' + (_listaActual[2] || '') );

  // Principal (imagen 1)
  if (_listaActual.length > 0) {
    var archivo = _listaActual[0];
    $('#imgVista').attr('src', 'images/' + archivo);
    $('#infTCar').text(DESC[archivo] || '—');
  } else {
    $('#imgVista').attr('src', '');
    $('#infTCar').text('—');
  }
}

// Cambia la principal según el índice 1..3
function mostrarImagen(idx) {
  var archivo = _listaActual[idx - 1];
  if (!archivo) return;
  $('#imgVista').attr('src', 'images/' + archivo);
  $('#infTCar').text(DESC[archivo] || '—');
}