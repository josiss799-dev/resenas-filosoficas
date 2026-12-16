// Buscador de reseñas: busca en título, autor, área, reseñador, resumen y texto.
// No distingue mayúsculas ni tildes.
(function () {
  var input = document.getElementById("q");
  var lista = document.getElementById("resultados");
  var estado = document.getElementById("estado");
  var indice = null;

  function normalizar(s) {
    return (s || "").toString().normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  }

  function elemento(tag, clase, texto) {
    var el = document.createElement(tag);
    if (clase) el.className = clase;
    if (texto) el.textContent = texto;
    return el;
  }

  function extracto(r) {
    if (r.resumen) return r.resumen;
    var t = (r.texto || "").trim();
    return t.length > 220 ? t.slice(0, 220).replace(/\s+\S*$/, "") + "…" : t;
  }

  function buscar() {
    if (!indice) return;
    var consulta = input.value.trim();
    var q = normalizar(consulta);
    lista.innerHTML = "";

    var url = consulta ? "?q=" + encodeURIComponent(consulta) : location.pathname;
    history.replaceState(null, "", url);

    if (!q) {
      estado.textContent = "Escribe para buscar entre " + indice.length + " reseñas.";
      return;
    }

    var terminos = q.split(/\s+/);
    var resultados = indice
      .filter(function (r) { return terminos.every(function (t) { return r._todo.indexOf(t) !== -1; }); })
      .map(function (r) {
        var puntos = terminos.reduce(function (p, t) { return p + (r._principal.indexOf(t) !== -1 ? 10 : 0); }, 0);
        return { r: r, puntos: puntos };
      })
      .sort(function (a, b) { return b.puntos - a.puntos; });

    estado.textContent = resultados.length === 0
      ? "No se encontraron reseñas."
      : resultados.length === 1 ? "1 resultado" : resultados.length + " resultados";

    resultados.slice(0, 50).forEach(function (x) {
      var r = x.r;
      var li = elemento("li", "tarjeta");
      var meta = r.fecha + (r.area ? " · " + r.area : "") + (r.modalidad && r.modalidad !== "Novedad" ? " · " + r.modalidad : "");
      li.appendChild(elemento("p", "tarjeta-fecha", meta));
      if (r.autor) li.appendChild(elemento("p", "tarjeta-autor", r.autor));
      var h = elemento("h3", "tarjeta-titulo");
      var a = elemento("a", null, r.titulo);
      a.href = r.url;
      h.appendChild(a);
      li.appendChild(h);
      if (r.resenador) {
        li.appendChild(elemento("p", "tarjeta-resenador",
          "Reseña de " + r.resenador + (r.afiliacion ? ", " + r.afiliacion : "")));
      }
      var ex = extracto(r);
      if (ex) li.appendChild(elemento("p", "tarjeta-resumen", ex));
      lista.appendChild(li);
    });
  }

  fetch(window.INDICE_URL)
    .then(function (resp) { return resp.json(); })
    .then(function (datos) {
      indice = datos.map(function (r) {
        r._principal = normalizar([r.titulo, r.autor, r.resenador, r.area].join(" "));
        r._todo = normalizar([r.titulo, r.autor, r.area, r.modalidad, r.resenador, r.afiliacion, r.resumen, r.texto].join(" "));
        return r;
      });
      var inicial = new URLSearchParams(location.search).get("q");
      if (inicial) input.value = inicial;
      buscar();
    })
    .catch(function () {
      estado.textContent = "No se pudo cargar el índice de búsqueda.";
    });

  input.addEventListener("input", buscar);
})();
