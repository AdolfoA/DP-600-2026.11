// Banco de preguntas DP-600 (temario del 19/10/2026). Redactadas para este proyecto: NO son preguntas reales del examen.
// Las preguntas están en preguntas_d1.js, preguntas_d2.js y preguntas_d3.js (se cargan antes que este archivo).
// Formato de cada fila: [sección, pregunta, [opciones], [índices correctos], explicación, documentación]
// Dos o más índices correctos convierten la pregunta en selección múltiple.
// Los id son estables por sección (s4-07…): añade preguntas al final de cada sección para no mover los id existentes.
(function () {
  const DOM = { s1: "d1", s2: "d1", s3: "d2", s4: "d2", s5: "d2", s6: "d3", s7: "d3" };
  const L = "https://learn.microsoft.com/en-us/";
  const n = {};
  window.PREGUNTAS = (window.BANCO || []).map(q => {
    n[q[0]] = (n[q[0]] || 0) + 1;
    return {
      id: q[0] + "-" + String(n[q[0]]).padStart(2, "0"),
      dominio: DOM[q[0]], seccion: q[0], pregunta: q[1], opciones: q[2], correctas: q[3], explicacion: q[4],
      doc: q[5] ? (/^https?:/.test(q[5]) ? q[5] : L + q[5]) : null
    };
  });
})();
