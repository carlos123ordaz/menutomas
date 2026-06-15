/* ============================================================
   TOMA'S — Datos compartidos (carta, locales, testimonios)
   ============================================================ */
window.TOMAS = (function () {
  "use strict";

  const LOCATIONS = {
    miraflores: { name: "Miraflores", phone: "51966928001", display: "966 928 001", address: "Pasaje Mártir José Olaya 171" },
    sanisidro:  { name: "San Isidro",  phone: "51974147580", display: "974 147 580", address: "San Isidro" },
  };

  const CATEGORIES = [
    { id: "dia",    label: "Plato del día", price: 18,   tag: "red",    img: "/assets/dish-hamburguesa.png",
      note: "<b>Incluye entrada a elegir:</b> sopa de casa, palta rellena, tequeños de jamón o ensalada mixta." },
    { id: "plancha",label: "A la plancha",  price: 21,   tag: "green",  img: "/assets/dish-pollo-plancha.png",
      note: "<b>Pídelo con:</b> papas fritas + entrada del día." },
    { id: "light",  label: "Opción light",  price: 23,   tag: "green",  img: "/assets/dish-ensalada.png",
      note: "<b>Fresco y liviano:</b> ensaladas cocidas o frescas, siempre con palta." },
    { id: "carta",  label: "A la carta",    price: null, tag: "yellow", img: "/assets/dish-milanesa.png",
      note: "Clásicos de siempre, en porción completa." },
    { id: "sopas",  label: "Sopas",         price: null, tag: "yellow", img: "", slot: "cat-sopas",
      note: "Reconfortantes, con papa amarilla y cabello de ángel." },
  ];

  const DISHES = [
    // Plato del día — S/18
    { id: "estofado",      cat: "dia",    name: "Estofado de Pollo al Vino",  desc: "Con papas cocidas y arroz",                       price: 18, popular: true },
    { id: "lomo-dia",      cat: "dia",    name: "Lomo Saltado (carne)",        desc: "El clásico que conquista",                        price: 18, popular: true },
    { id: "pollo-saltado", cat: "dia",    name: "Pollo Saltado",               desc: "Salteado al wok, jugoso",                         price: 18 },
    { id: "cubana",        cat: "dia",    name: "Arroz a la Cubana",           desc: "Con plátano frito y huevo",                       price: 18 },
    // A la plancha — S/21
    { id: "parrillera",    cat: "plancha",name: "Pechuga Parrillera",          desc: "Dorada al carbón de la plancha",                  price: 21, img: "/assets/dish-pollo-plancha.png", popular: true },
    { id: "plancha",       cat: "plancha",name: "Pechuga a la Plancha",        desc: "Jugosa, con papas fritas",                        price: 21, img: "/assets/dish-pollo-plancha.png" },
    { id: "milanesa",      cat: "plancha",name: "Milanesa de Pollo",           desc: "Crocante, con ensalada fresca",                   price: 21, img: "/assets/dish-milanesa.png" },
    { id: "hamburguesa",   cat: "plancha",name: "Hamburguesa de Casa",         desc: "Hecha a mano, receta propia",                     price: 21, img: "/assets/dish-hamburguesa.png" },
    // Opción light — S/23
    { id: "ens-cocida",    cat: "light",  name: "Ensalada Cocida + Palta",     desc: "Brócoli, beterraga, vainitas y palta",            price: 23, img: "/assets/dish-ensalada.png", popular: true },
    { id: "ens-mixta",     cat: "light",  name: "Ensalada Mixta + Palta",      desc: "Fresca del día, con palta",                       price: 23 },
    { id: "ens-fresca",    cat: "light",  name: "Ensalada Fresca + Palta",     desc: "Hojas verdes, tomate y palta",                    price: 23 },
    { id: "ens-huerto",    cat: "light",  name: "Ensalada del Huerto",         desc: "Quinoa, choclo, queso, tomate y palta",           price: 23 },
    // A la carta
    { id: "chaufa",        cat: "carta",  name: "Arroz Chaufa de Pollo",       desc: "Al wok, estilo chifa",                            price: 21 },
    { id: "tallarin",      cat: "carta",  name: "Tallarín Saltado de Pollo",   desc: "Salteado criollo",                                price: 21 },
    { id: "bolognesa",     cat: "carta",  name: "Espaguetti a la Bolognesa",   desc: "Salsa casera de carne",                           price: 21 },
    { id: "lomo-carta",    cat: "carta",  name: "Lomo Saltado",                desc: "Porción completa, a la carta",                    price: 25, popular: true },
    // Sopas
    { id: "sopa-dieta",    cat: "sopas",  name: "Sopa Dieta",                  desc: "Cabello de ángel, pechuga de pollo y papa amarilla", price: 23 },
    { id: "sopa-sustancia",cat: "sopas",  name: "Sopa Sustancia de Carne",     desc: "Cabello de ángel, carne picada y papa amarilla",  price: 26 },
    { id: "sopa-minuta",   cat: "sopas",  name: "Sopa a la Minuta",            desc: "Carne picada, papa amarilla, leche y huevo",      price: 28 },
  ];

  const TESTIMONIALS = [
    { name: "Alex M.",  place: "Miraflores", quote: "La verdad no esperaba que fuera TAN bueno. El lomo saltado llegó calientito y la sazón es de casa de verdad.", ordered: "Lomo Saltado",     rating: 5, slot: "testi-1" },
    { name: "Carla R.", place: "San Isidro",  quote: "Pido el menú del día casi toda la semana en la oficina. Llega rapidísimo y las porciones son honestas.",       ordered: "Menú del día",    rating: 5, slot: "testi-2" },
    { name: "Diego T.", place: "Miraflores", quote: "El estofado de pollo al vino me hizo acordar a la comida de mi mamá. Reconfortante y bien servido.",            ordered: "Estofado de Pollo",rating: 5, slot: "testi-3" },
  ];

  return { LOCATIONS, CATEGORIES, DISHES, TESTIMONIALS };
})();
