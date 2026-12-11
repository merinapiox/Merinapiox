// Catálogo de servicios y precios orientativos (paso 1 del plan). Ajusta precios aquí y se actualiza toda la web.
// size: true = el precio se multiplica según el tamaño del vehículo.
window.NO2_SIZES = [
  { id: "compacto", label: "Compacto / utilitario", k: 1 },
  { id: "berlina", label: "Berlina / SUV medio", k: 1.15 },
  { id: "grande", label: "SUV grande / furgoneta", k: 1.3 },
];
window.NO2_CATALOG = [
  { cat: "Detailing", items: [
    { id: "lavado-premium", name: "Lavado premium a mano", from: 49, size: true, time: "1,5 h", desc: "Prelavado con espuma, dos cubos, llantas, secado con microfibra y sellador rápido." },
    { id: "interior", name: "Limpieza interior completa", from: 89, size: true, time: "3 h", desc: "Aspirado profundo, tapicería con inyección-extracción, plásticos y cristales." },
    { id: "integral", name: "Detailing integral", from: 159, size: true, time: "5 h", desc: "Exterior descontaminado con clay bar más interior completo. El coche como recién salido." },
    { id: "ceramico", name: "Tratamiento cerámico", from: 349, size: true, time: "1 día", desc: "Protección cerámica de 2 a 3 años sobre pintura preparada. Brillo y repelencia al agua." },
  ]},
  { cat: "Pintura", items: [
    { id: "correccion-1", name: "Corrección de pintura 1 paso", from: 249, size: true, time: "1 día", desc: "Pulido que elimina hasta un 60–70% de swirls y hologramas." },
    { id: "correccion-2", name: "Corrección de pintura 2 pasos", from: 399, size: true, time: "2 días", desc: "Corte y acabado para eliminar hasta un 90% de defectos. Acabado espejo." },
    { id: "aranazos", name: "Reparación de arañazos", from: 60, size: false, time: "1–2 h", desc: "Por pieza. Lijado al agua y pulido de arañazos que no llegan a la imprimación." },
  ]},
  { cat: "Electrónica y confort", items: [
    { id: "carplay", name: "Apple CarPlay y Android Auto", from: 149, size: false, time: "2 h", desc: "Módulo inalámbrico sobre la pantalla original o pantalla nueva. Precio según modelo." },
    { id: "insonorizacion-2", name: "Insonorización de 2 puertas", from: 180, size: false, time: "3 h", desc: "Butilo y espuma acústica en puertas delanteras. Menos ruido y mejor sonido." },
    { id: "insonorizacion-4", name: "Insonorización de 4 puertas", from: 320, size: false, time: "5 h", desc: "Las cuatro puertas tratadas. El cambio más notable en autovía." },
  ]},
  { cat: "Concesionarios", b2b: true, items: [
    { id: "web-conce", name: "Web para concesionario", from: 690, size: false, time: "2–3 semanas", monthly: 29, desc: "Web rápida con tu stock, fichas de vehículo, formularios de contacto y SEO local." },
    { id: "crm-conce", name: "CRM / ERP para concesionario", from: 0, size: false, time: "Alta en 1 día", monthly: 49, desc: "Stock, leads, equipo comercial, tareas y publicación en portales desde un solo panel." },
    { id: "pack-conce", name: "Pack web + CRM", from: 490, size: false, time: "2–3 semanas", monthly: 69, desc: "La web lee el stock del CRM: publicas un coche una vez y aparece en todas partes." },
  ]},
];
