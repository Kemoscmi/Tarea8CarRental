// ------------------- Utilidades -------------------
function fmt(n) { return Number(n || 0).toFixed(2); }

function diasEntre(fechaIni, fechaFin) {
  var d1 = new Date(fechaIni), d2 = new Date(fechaFin);
  var ms = d2 - d1;
  return Math.floor(ms / (1000 * 60 * 60 * 24));
}

// Mensaje al dar clic en la etiqueta "Seguro"
function MensajeTipoSeguro() {
  var sel = document.getElementById('seguro');
  var id = sel.options[sel.selectedIndex].id;
  var msg = '';
  if (id === 'PBO') {
    msg = 'Protección Básica Obligatoria (PBO)\n' +
          'Cubre daños al vehículo rentado y daños a terceros.\n' +
          'Costo de alquiler diario: $ 5.45 por día.';
  } else if (id === 'PED') {
    msg = 'Protección Extendida de Daños (PED)\n' +
          'Incluye PBO + daños a propiedades de terceros, incendio e inundaciones.\n' +
          'Costo de alquiler diario: $ 9.50 por día.';
  } else if (id === 'PGM') {
    msg = 'Protección Gastos Médicos (PGM)\n' +
          'Incluye PED + gastos médicos para ocupantes.\n' +
          'Costo de alquiler diario: $ 11.25 por día.';
  }
  alert(msg); // requerido por la práctica
}

// Descuento por región vía REST Countries (Americas/Europe=10%, Africa=5%)
function obtenerDescuentoPorRegion(cca3) {
  return $.getJSON('https://restcountries.com/v3.1/alpha?codes=' + encodeURIComponent(cca3))
    .then(function (data) {
      var region = (data && data[0] && data[0].region) || '';
      if (region === 'Americas' || region === 'Europe') return 0.10;
      if (region === 'Africa') return 0.05;
      return 0;
    }, function () { return 0; });
}

// ------------------- Cálculo principal -------------------
function calcular() {
  var fechaRetiro = $('[name="fechaRetiro"]').val();
  var fechaDev = $('[name="fechadevolucion"]').val();
  var tdv = parseFloat($('#tipoVehiculo').val() || 0); // Tarifa diaria vehículo
  var tds = parseFloat($('#seguro').val() || 0);       // Tarifa diaria seguro
  var cca3 = $('#nacionalidad').val();

  var dias = diasEntre(fechaRetiro, fechaDev);
  if (isNaN(dias) || dias < 3 || dias > 365) {
    alert('Los días no son correctos: el rango válido es entre 3 y 365 días.');
    return;
  }
  $('[name="dias"]').val(dias);

  // TD = TDV + TDS
  var TD = tdv + tds;

  // Descuento por cantidad de días
  if (dias > 30 && dias < 120) {
    TD = TD * 0.85; // -15%
  } else if (dias >= 120 && dias <= 365) {
    TD = TD * 0.75; // -25%
  }
  $('[name="td"]').val(fmt(TD));

  // Descuento por región (usa el API por cca3)
  obtenerDescuentoPorRegion(cca3).then(function (des) {
    var TP = TD * dias * (1 - des); // TP = TD * CD – ((TD * CD) * Desc)
    $('[name="totalPagar"]').val(fmt(TP));
  });
}

// ------------------- Guardar última cotización -------------------
function guardar() {
  var obj = {
    fechaRetiro: $('[name="fechaRetiro"]').val(),
    fechaDevolucion: $('[name="fechadevolucion"]').val(),
    tipoVehiculoText: $('#tipoVehiculo option:selected').text(),
    tipoVehiculoTarifa: parseFloat($('#tipoVehiculo').val() || 0),
    seguroText: $('#seguro option:selected').text(),
    seguroTarifa: parseFloat($('#seguro').val() || 0),
    cca3: $('#nacionalidad').val(),
    dias: parseInt($('[name="dias"]').val() || 0, 10),
    tarifaDiaria: parseFloat($('[name="td"]').val() || 0),
    totalPagar: parseFloat($('[name="totalPagar"]').val() || 0),
    timestamp: new Date().toISOString()
  };

  localStorage.setItem('ultimaCotizacion', JSON.stringify(obj));
  localStorage.setItem('cca3Seleccionado', obj.cca3);

  // Refresca el resumen (lo pinta countries.js)
  if (typeof window.mostrarUltimaCotizacion === 'function') {
    setTimeout(window.mostrarUltimaCotizacion, 0);
  }

  alert('Cotización guardada.');
}