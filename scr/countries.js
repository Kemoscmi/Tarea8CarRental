// Carga países desde REST Countries, ordena por nombre en español
function cargarPaises() {
  var $sel = $('#nacionalidad');
  $sel.html('<option value="">Cargando países...</option>');

  $.getJSON('https://restcountries.com/v3.1/all?fields=cca3,name,translations,region')
    .done(function (data) {
      data.sort(function (a, b) {
        function spName(c) {
          return (c.translations && c.translations.spa && c.translations.spa.common) ||
                 (c.name && c.name.common) || '';
        }
        return spName(a).localeCompare(spName(b));
      });

      var saved = localStorage.getItem('cca3Seleccionado') || 'CRI';
      var html = data.map(function (c) {
        var nombre = (c.translations && c.translations.spa && c.translations.spa.common) ||
                     (c.name && c.name.common) || c.cca3;
        var selected = (c.cca3 === saved) ? ' selected' : '';
        return '<option value="'+ c.cca3 +'"'+ selected +'>'+ nombre +'</option>';
      }).join('');
      $sel.html(html);
    })
    .fail(function () {
      $sel.html('<option value="">Error al cargar países</option>');
    });
}

// Pinta el resumen de la última cotización en el <h3 class="tech">
function mostrarUltimaCotizacion() {
  var raw = localStorage.getItem('ultimaCotizacion');
  if (!raw) return;
  try {
    var o = JSON.parse(raw);
    var html = '<img src="images/our_tech.gif" alt="" /><br/>' +
      '<strong>Última cotización:</strong> ' +
      o.fechaRetiro + ' → ' + o.fechaDevolucion + ' (' + o.dias + ' días) — ' +
      o.tipoVehiculoText + ' — Seguro: ' + o.seguroText +
      ' — TD: $' + (o.tarifaDiaria || 0).toFixed(2) +
      ' — Total: $' + (o.totalPagar || 0).toFixed(2);
    $('h3.tech').html(html);
  } catch (e) {}
}

// Enlaza los botones Calcular / Guardar del formulario
function enlazarBotones() {
  var $btns = $('input.botones');
  $btns.filter('[value="Calcular"]').off('click').on('click', calcular);
  $btns.filter('[value="Guardar"]').off('click').on('click', guardar);
}

// Al cargar la página Home
$(function () {
  cargarPaises();
  mostrarUltimaCotizacion();
  enlazarBotones();
});