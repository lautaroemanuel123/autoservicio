"use strict";

/* =====================================================
   AUTOSERVICIO ZACARIAZ — CATÁLOGO
   ===================================================== */

const BASE_IMAGENES = "img/";

const ICONOS_CATEGORIA = {
  "Almacén": "🌾",
  "Desayuno y merienda": "☕",
  "Bebidas": "🥤",
  "Bebidas energéticas": "⚡",
  "Bebidas en polvo": "🍋",
  "Lácteos y frescos": "🥛",
  "Verduras": "🥬",
  "Comidas rápidas": "🍜",
  "Limpieza": "🧽",
  "Higiene personal": "🧴",
  "Golosinas y snacks": "🍫",
  "Enlatados y conservas": "🥫"
};

/*
  Respaldo con URLs reales verificadas en búsqueda web para productos
  del catálogo. La ruta local por empresa tiene prioridad primero.
  Los productos sin URL verificada usan su ruta local en BASE_IMAGENES.
*/

const IMAGENES_RESPALDO = {
  "Arroz largo fino":
    "https://images.openfoodfacts.org/images/products/779/487/000/1344/front_es.3.400.jpg",
  "Fideos spaghetti":
    "https://images.openfoodfacts.org/images/products/000/002/004/1526/front_fr.9.400.jpg",
  "Aceite de girasol":
    "https://images.openfoodfacts.org/images/products/843/603/606/6239/front_es.3.400.jpg",
  "Harina 000":
    "https://images.openfoodfacts.org/images/products/779/811/185/0067/front_es.3.400.jpg",
  "Harina 0000":
    "https://images.openfoodfacts.org/images/products/779/259/000/0227/front_fr.3.400.jpg",
  "Levadura seca":
    "https://images.openfoodfacts.org/images/products/780/300/000/0925/front_es.6.400.jpg",
  "Azúcar":
    "https://images.openfoodfacts.org/images/products/843/701/467/5894/front_es.3.400.jpg",
  "Lentejas":
    "https://images.openfoodfacts.org/images/products/842/047/402/1486/front_es.3.400.jpg",
  "Puré de tomate":
    "https://images.openfoodfacts.org/images/products/779/058/022/1904/front_es.15.400.jpg",
  "Yerba mate":
    "https://images.openfoodfacts.org/images/products/784/001/300/0337/front_es.3.400.jpg",
  "Dulce de leche":
    "https://images.openfoodfacts.org/images/products/779/482/000/0885/front_fr.3.400.jpg", //
  "Monster Energy Original":
    "https://images.openfoodfacts.org/images/products/706/476/669/0380/front_es.3.400.jpg",
  "Harina 00":
    "https://images.openfoodfacts.net/images/products/801/460/125/0315/front_es.17.400.jpg",
  "Té":
    "https://images.openfoodfacts.net/images/products/840/200/100/9846/front_es.3.400.jpg",
  "Tang en polvo sabor limón":
    "https://images.openfoodfacts.net/images/products/762/221/086/4154/front_es.5.400.jpg",
  "Monster Rehab Peach Tea":
    "https://images.openfoodfacts.net/images/products/007/084/703/8108/front_fr.3.400.jpg",
  "Esponja de cocina":
    "https://images.openproductsfacts.org/images/products/848/000/071/3421/front_en.20.400.jpg",
  "Jabón de tocador":
    "https://images.openbeautyfacts.org/images/products/750/102/600/6807/front_es.3.400.jpg",
  "Pasta dental":
    "https://images.openbeautyfacts.org/images/products/750/102/600/9396/front_es.12.400.jpg",
  "Chocolate Arcor":
    "https://images.openfoodfacts.net/images/products/779/058/010/3484/front_es.41.400.jpg",
  "Chocolate":
    "https://images.openfoodfacts.net/images/products/356/007/127/6539/front_es.33.400.jpg",
  "Choclo en lata":
    "https://images.openfoodfacts.net/images/products/784/004/502/9382/front_es.3.400.jpg",
  "Limpiador de pisos":
    "https://images.openproductsfacts.org/images/products/777/121/400/8245/front_es.4.400.jpg"
};

const IMAGENES_WIKIMEDIA = {
  "Tomate": {
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Tomato_je.jpg/500px-Tomato_je.jpg",
    file: "Tomato je.jpg",
    author: "Softeis",
    license: "CC BY-SA 3.0"
  },
  "Papa": {
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/Patates.jpg/500px-Patates.jpg",
    file: "Patates.jpg",
    author: "Scott Bauer, USDA ARS",
    license: "Public domain"
  },
  "Cebolla": {
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/Mixed_onions.jpg/500px-Mixed_onions.jpg",
    file: "Mixed onions.jpg",
    author: "Colin",
    license: "CC BY-SA 3.0"
  },
  "Zanahoria": {
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/Vegetable-Carrot-Bundle-wStalks.jpg/500px-Vegetable-Carrot-Bundle-wStalks.jpg",
    file: "Vegetable-Carrot-Bundle-wStalks.jpg",
    author: "Evan-Amos",
    license: "Public domain"
  },
  "Lechuga": {
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/da/Iceberg_lettuce_in_SB.jpg/500px-Iceberg_lettuce_in_SB.jpg",
    file: "Iceberg lettuce in SB.jpg",
    author: "Geographer",
    license: "CC BY 1.0"
  },
  "Morrón": {
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/Green-Yellow-Red-Pepper-2009.jpg/500px-Green-Yellow-Red-Pepper-2009.jpg",
    file: "Green-Yellow-Red-Pepper-2009.jpg",
    author: "Kham Tran",
    license: "CC BY-SA 3.0"
  },
  "Zapallo": {
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5c/FrenchMarketPumpkinsB.jpg/500px-FrenchMarketPumpkinsB.jpg",
    file: "FrenchMarketPumpkinsB.jpg",
    author: "Infrogmation of New Orleans",
    license: "CC BY-SA 3.0"
  },
  "Ajo": {
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/Bulbs_of_Garlic_Displayed_For_Sale_At_A_Local_Market.jpg/500px-Bulbs_of_Garlic_Displayed_For_Sale_At_A_Local_Market.jpg",
    file: "Bulbs of Garlic Displayed For Sale At A Local Market.jpg",
    author: "Airypedia",
    license: "CC BY-SA 4.0"
  },
  "Pepino": {
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/ARS_cucumber.jpg/500px-ARS_cucumber.jpg",
    file: "ARS cucumber.jpg",
    author: "Stephen Ausmus, USDA ARS",
    license: "Public domain"
  },
  "Berenjena": {
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/Solanum_melongena_24_08_2012_%281%29.JPG/500px-Solanum_melongena_24_08_2012_%281%29.JPG",
    file: "Solanum melongena 24 08 2012 (1).JPG",
    author: "Joydeep",
    license: "CC BY-SA 3.0"
  },
  "Acelga": {
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f5/Beta_vulgaris_cicla_0zz.jpg/500px-Beta_vulgaris_cicla_0zz.jpg",
    file: "Beta vulgaris cicla 0zz.jpg",
    author: "David J. Stang",
    license: "CC BY-SA 4.0"
  },
  "Espinaca": {
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/Liat_Portal_for_Foodie_Disorder_-_Fresh_spinach_from_San_Francisco_farmers_market.jpg/500px-Liat_Portal_for_Foodie_Disorder_-_Fresh_spinach_from_San_Francisco_farmers_market.jpg",
    file: "Liat Portal for Foodie Disorder - Fresh spinach from San Francisco farmers market.jpg",
    author: "HaJunkiyada",
    license: "CC BY-SA 4.0"
  },
  "Zucchini": {
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/CSA-Striped-Zucchini.jpg/500px-CSA-Striped-Zucchini.jpg",
    file: "CSA-Striped-Zucchini.jpg",
    author: "Evan-Amos",
    license: "Public domain"
  },
  "Brócoli": {
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/Brassica_oleracea_var._italica_Calabrese_%28broccoli%29_%28SaatPilot%29.jpg/500px-Brassica_oleracea_var._italica_Calabrese_%28broccoli%29_%28SaatPilot%29.jpg",
    file: "Brassica oleracea var. italica Calabrese (broccoli) (SaatPilot).jpg",
    author: "Steffen Bauer",
    license: "CC BY 4.0"
  },
  "Batata": {
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/Ipomoea_batatas_006.JPG/500px-Ipomoea_batatas_006.JPG",
    file: "Ipomoea batatas 006.JPG",
    author: "Llez",
    license: "CC BY-SA 3.0"
  },
  "Ramen Arcor jamón y queso": {
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/A_bowl_of_ramen_in_Osaka%2C_Japan.jpg/500px-A_bowl_of_ramen_in_Osaka%2C_Japan.jpg",
    file: "A bowl of ramen in Osaka, Japan.jpg",
    author: "Joli Rumi",
    license: "CC BY-SA 4.0",
    note: "Imagen ilustrativa; no es el envase"
  }
};

/* =====================================================
   PRODUCTOS
   ===================================================== */

const productos = [
  // ALMACÉN
  {n:"Arroz largo fino",b:"Almacén",c:"Almacén",d:"Un básico para tus comidas.",i:"arroz-largo-fino.jpg"},
  {n:"Fideos spaghetti",b:"Almacén",c:"Almacén",d:"Clásicos para cualquier receta.",i:"fideos-spaghetti.jpg"},
  {n:"Aceite de girasol",b:"Almacén",c:"Almacén",d:"Un esencial de la cocina.",i:"aceite-girasol.jpg"},
  {n:"Harina 00",b:"Almacén",c:"Almacén",d:"Para cocinar y preparar tus recetas.",i:"harina-00.jpg"},
  {n:"Harina 000",b:"Almacén",c:"Almacén",d:"Ideal para panes, pizzas y masas.",i:"harina-000.jpg"},
  {n:"Harina 0000",b:"Almacén",c:"Almacén",d:"Para repostería y preparaciones suaves.",i:"harina-0000.jpg"},
  {n:"Levadura seca",b:"Almacén",c:"Almacén",d:"Para panes, pizzas y otras recetas.",i:"levadura-seca.jpg"},
  {n:"Azúcar",b:"Almacén",c:"Almacén",d:"Para bebidas, postres y más.",i:"azucar.jpg"},
  {n:"Lentejas",b:"Almacén",c:"Almacén",d:"Una opción rica para tus comidas.",i:"lentejas.jpg"},
  {n:"Puré de tomate",b:"Almacén",c:"Almacén",d:"Ideal para salsas y guisos.",i:"pure-de-tomate.jpg"},
  {n:"Sal fina",b:"Almacén",c:"Almacén",d:"Un infaltable de la alacena.",i:"sal-fina.jpg"},

  // DESAYUNO Y MERIENDA
  {n:"Dulce de leche",b:"Desayuno y merienda",c:"Desayuno y merienda",d:"Para untar y compartir.",i:"dulce-de-leche.jpg"},
  {n:"Yerba mate",b:"Desayuno y merienda",c:"Desayuno y merienda",d:"Para compartir en cualquier momento.",i:"yerba-mate.jpg"},
  {n:"Café molido",b:"Desayuno y merienda",c:"Desayuno y merienda",d:"Una pausa para disfrutar.",i:"cafe-molido.jpg"},
  {n:"Té",b:"Desayuno y merienda",c:"Desayuno y merienda",d:"Una infusión para cualquier momento.",i:"te.jpg"},
  {n:"Galletitas dulces",b:"Desayuno y merienda",c:"Desayuno y merienda",d:"Para acompañar el mate o el café.",i:"galletitas-dulces.jpg"},
  {n:"Tostadas",b:"Desayuno y merienda",c:"Desayuno y merienda",d:"Un clásico para el desayuno.",i:"tostadas.jpg"},

  // BEBIDAS
  {n:"Agua mineral",b:"Bebidas",c:"Bebidas",d:"Consultá las opciones disponibles.",i:"agua-mineral.jpg"},
  {n:"Gaseosa cola",b:"Bebidas",c:"Bebidas",d:"Una opción para compartir.",i:"gaseosa-cola.jpg"},
  {n:"Jugo de naranja",b:"Bebidas",c:"Bebidas",d:"Para acompañar tus comidas.",i:"jugo-de-naranja.jpg"},
  {n:"Soda",b:"Bebidas",c:"Bebidas",d:"Ideal para la mesa de todos los días.",i:"soda.jpg"},
  {n:"Bebida isotónica",b:"Bebidas",c:"Bebidas",d:"Consultá sabores disponibles.",i:"bebida-isotonica.jpg"},
  {n:"Leche chocolatada",b:"Bebidas",c:"Bebidas",d:"Una opción rica para la merienda.",i:"leche-chocolatada.jpg"},

  // BEBIDAS ENERGÉTICAS
  {n:"Monster Energy Original",b:"Monster",c:"Bebidas energéticas",d:"Sabor original.",i:"monster-energy-original.jpg"},
  {n:"Monster Energy Zero Sugar",b:"Monster",c:"Bebidas energéticas",d:"Versión sin azúcar.",i:"monster-energy-zero-sugar.jpg"},
  {n:"Monster Ultra",b:"Monster",c:"Bebidas energéticas",d:"Sabor Ultra, sin azúcar.",i:"monster-ultra.jpg"},
  {n:"Monster Mango Loco",b:"Monster",c:"Bebidas energéticas",d:"Sabor mango.",i:"monster-mango-loco.jpg"},
  {n:"Monster Pipeline Punch",b:"Monster",c:"Bebidas energéticas",d:"Sabor frutal.",i:"monster-pipeline-punch.jpg"},
  {n:"Monster Pacific Punch",b:"Monster",c:"Bebidas energéticas",d:"Sabor punch frutal.",i:"monster-pacific-punch.jpg"},
  {n:"Monster Ultra Paradise",b:"Monster",c:"Bebidas energéticas",d:"Sabor cítrico y frutal.",i:"monster-ultra-paradise.jpg"},
  {n:"Monster Ultra Watermelon",b:"Monster",c:"Bebidas energéticas",d:"Sabor sandía.",i:"monster-ultra-watermelon.jpg"},
  {n:"Monster Ultra Violet",b:"Monster",c:"Bebidas energéticas",d:"Sabor frutal.",i:"monster-ultra-violet.jpg"},
  {n:"Monster Ultra Fiesta Mango",b:"Monster",c:"Bebidas energéticas",d:"Sabor mango, sin azúcar.",i:"monster-ultra-fiesta-mango.jpg"},
  {n:"Monster Ultra Peachy Keen",b:"Monster",c:"Bebidas energéticas",d:"Sabor durazno.",i:"monster-ultra-peachy-keen.jpg"},
  {n:"Monster Ultra Rosa",b:"Monster",c:"Bebidas energéticas",d:"Sabor frutal, sin azúcar.",i:"monster-ultra-rosa.jpg"},
  {n:"Monster Ultra Gold",b:"Monster",c:"Bebidas energéticas",d:"Sabor tropical.",i:"monster-ultra-gold.jpg"},
  {n:"Monster Ultra Sunrise",b:"Monster",c:"Bebidas energéticas",d:"Sabor cítrico.",i:"monster-ultra-sunrise.jpg"},
  {n:"Monster Ultra Strawberry Dreams",b:"Monster",c:"Bebidas energéticas",d:"Sabor frutilla.",i:"monster-ultra-strawberry-dreams.jpg"},
  {n:"Monster Khaotic",b:"Monster",c:"Bebidas energéticas",d:"Sabor frutal.",i:"monster-khaotic.jpg"},
  {n:"Monster Ultra Blue",b:"Monster",c:"Bebidas energéticas",d:"Sabor frutal, sin azúcar.",i:"monster-ultra-blue.jpg"},
  {n:"Monster Ultra Red",b:"Monster",c:"Bebidas energéticas",d:"Sabor frutal, sin azúcar.",i:"monster-ultra-red.jpg"},
  {n:"Monster Ultra Black",b:"Monster",c:"Bebidas energéticas",d:"Sabor cereza, sin azúcar.",i:"monster-ultra-black.jpg"},
  {n:"Monster Lewis Hamilton",b:"Monster",c:"Bebidas energéticas",d:"Edición Lewis Hamilton.",i:"monster-lewis-hamilton.jpg"},
  {n:"Monster Rehab Peach Tea",b:"Monster",c:"Bebidas energéticas",d:"Té sabor durazno.",i:"monster-rehab-peach-tea.jpg"},

  // BEBIDAS EN POLVO
  {n:"Tang en polvo sabor limón",b:"Tang",c:"Bebidas en polvo",d:"Preparado para bebida sabor limón.",i:"tang-en-polvo-sabor-limon.jpg"},

  // LÁCTEOS Y FRESCOS
  {n:"Leche entera",b:"Lácteos y frescos",c:"Lácteos y frescos",d:"Consultá marcas y presentaciones.",i:"leche-entera.jpg"},
  {n:"Yogur bebible",b:"Lácteos y frescos",c:"Lácteos y frescos",d:"Consultá los sabores disponibles.",i:"yogur-bebible.jpg"},
  {n:"Queso cremoso",b:"Lácteos y frescos",c:"Lácteos y frescos",d:"Para tus comidas y picadas.",i:"queso-cremoso.jpg"},
  {n:"Manteca",b:"Lácteos y frescos",c:"Lácteos y frescos",d:"Para cocinar o acompañar tus tostadas.",i:"manteca.jpg"},
  {n:"Queso rallado",b:"Lácteos y frescos",c:"Lácteos y frescos",d:"Un toque para pastas y comidas.",i:"queso-rallado.jpg"},
  {n:"Huevos",b:"Lácteos y frescos",c:"Lácteos y frescos",d:"Un ingrediente para muchas recetas.",i:"huevos.jpg"},

  // VERDURAS
  {n:"Tomate",b:"Verduras",c:"Verduras",d:"Verdura fresca para tus comidas.",i:"tomate.jpg"},
  {n:"Papa",b:"Verduras",c:"Verduras",d:"Un básico para cocinar.",i:"papa.jpg"},
  {n:"Cebolla",b:"Verduras",c:"Verduras",d:"Para sumar sabor a tus recetas.",i:"cebolla.jpg"},
  {n:"Zanahoria",b:"Verduras",c:"Verduras",d:"Fresca y versátil para tus comidas.",i:"zanahoria.jpg"},
  {n:"Lechuga",b:"Verduras",c:"Verduras",d:"Ideal para ensaladas.",i:"lechuga.jpg"},
  {n:"Morrón",b:"Verduras",c:"Verduras",d:"Consultá colores disponibles.",i:"morron.jpg"},
  {n:"Zapallo",b:"Verduras",c:"Verduras",d:"Para sopas, purés y guisos.",i:"zapallo.jpg"},
  {n:"Ajo",b:"Verduras",c:"Verduras",d:"Un toque de sabor para cocinar.",i:"ajo.jpg"},
  {n:"Pepino",b:"Verduras",c:"Verduras",d:"Fresco para ensaladas.",i:"pepino.jpg"},
  {n:"Berenjena",b:"Verduras",c:"Verduras",d:"Para preparar distintas comidas.",i:"berenjena.jpg"},
  {n:"Acelga",b:"Verduras",c:"Verduras",d:"Una opción para tartas y salteados.",i:"acelga.jpg"},
  {n:"Espinaca",b:"Verduras",c:"Verduras",d:"Para ensaladas y preparaciones.",i:"espinaca.jpg"},
  {n:"Zucchini",b:"Verduras",c:"Verduras",d:"Versátil para cocinar.",i:"zucchini.jpg"},
  {n:"Brócoli",b:"Verduras",c:"Verduras",d:"Para acompañar tus comidas.",i:"brocoli.jpg"},
  {n:"Batata",b:"Verduras",c:"Verduras",d:"Para preparar al horno o en puré.",i:"batata.jpg"},

  // COMIDAS RÁPIDAS
  {n:"Ramen Arcor jamón y queso",b:"Arcor",c:"Comidas rápidas",d:"Sopa instantánea sabor jamón y queso.",i:"ramen-arcor-jamon-y-queso.jpg"},
  {n:"Ramen sabor pollo",b:"Comidas rápidas",c:"Comidas rápidas",d:"Sopa instantánea sabor pollo.",i:"ramen-sabor-pollo.jpg"},
  {n:"Ramen sabor carne",b:"Comidas rápidas",c:"Comidas rápidas",d:"Sopa instantánea sabor carne.",i:"ramen-sabor-carne.jpg"},
  {n:"Ramen sabor verduras",b:"Comidas rápidas",c:"Comidas rápidas",d:"Sopa instantánea sabor verduras.",i:"ramen-sabor-verduras.jpg"},
  {n:"Ramen picante",b:"Comidas rápidas",c:"Comidas rápidas",d:"Sopa instantánea con sabor picante.",i:"ramen-picante.jpg"},

  // LIMPIEZA
  {n:"Detergente",b:"Limpieza",c:"Limpieza",d:"Para la limpieza de tu cocina.",i:"detergente.jpg"},
  {n:"Jabón para ropa",b:"Limpieza",c:"Limpieza",d:"Consultá las presentaciones disponibles.",i:"jabon-para-ropa.jpg"},
  {n:"Lavandina",b:"Limpieza",c:"Limpieza",d:"Un producto esencial para el hogar.",i:"lavandina.jpg"},
  {n:"Limpiador de pisos",b:"Limpieza",c:"Limpieza",d:"Para mantener tus ambientes limpios.",i:"limpiador-de-pisos.jpg"},
  {n:"Suavizante",b:"Limpieza",c:"Limpieza",d:"Para el cuidado de la ropa.",i:"suavizante.jpg"},
  {n:"Esponja de cocina",b:"Limpieza",c:"Limpieza",d:"Para lavar tus utensilios.",i:"esponja-de-cocina.jpg"},

  // HIGIENE PERSONAL
  {n:"Shampoo",b:"Higiene personal",c:"Higiene personal",d:"Consultá marcas y variedades.",i:"shampoo.jpg"},
  {n:"Acondicionador",b:"Higiene personal",c:"Higiene personal",d:"Para completar tu rutina de cuidado.",i:"acondicionador.jpg"},
  {n:"Jabón de tocador",b:"Higiene personal",c:"Higiene personal",d:"Para el cuidado diario.",i:"jabon-de-tocador.jpg"},
  {n:"Pasta dental",b:"Higiene personal",c:"Higiene personal",d:"Un esencial de higiene personal.",i:"pasta-dental.jpg"},
  {n:"Papel higiénico",b:"Higiene personal",c:"Higiene personal",d:"Consultá las presentaciones.",i:"papel-higienico.jpg"},
  {n:"Desodorante",b:"Higiene personal",c:"Higiene personal",d:"Consultá las opciones disponibles.",i:"desodorante.jpg"},

  // GOLOSINAS Y SNACKS
  {n:"Papas fritas",b:"Golosinas y snacks",c:"Golosinas y snacks",d:"Un snack para compartir.",i:"papas-fritas.jpg"},
  {n:"Alfajor",b:"Golosinas y snacks",c:"Golosinas y snacks",d:"Un clásico para darse un gusto.",i:"alfajor.jpg"},
  {n:"Chicles Beldent",b:"Beldent",c:"Golosinas y snacks",d:"Chicles para llevar con vos.",i:"chicles-beldent.jpg"},
  {n:"Chocolate Arcor",b:"Arcor",c:"Golosinas y snacks",d:"Un chocolate para disfrutar.",i:"chocolate-arcor.jpg"},
  {n:"Chocolate",b:"Golosinas y snacks",c:"Golosinas y snacks",d:"Para disfrutar en cualquier momento.",i:"chocolate.jpg"},
  {n:"Caramelos",b:"Golosinas y snacks",c:"Golosinas y snacks",d:"Consultá variedades disponibles.",i:"caramelos.jpg"},
  {n:"Maní salado",b:"Golosinas y snacks",c:"Golosinas y snacks",d:"Para la picada o un snack.",i:"mani-salado.jpg"},
  {n:"Bizcochos",b:"Golosinas y snacks",c:"Golosinas y snacks",d:"Para acompañar unos mates.",i:"bizcochos.jpg"},

  // ENLATADOS Y CONSERVAS
  {n:"Atún en lata",b:"Enlatados y conservas",c:"Enlatados y conservas",d:"Práctico para ensaladas y comidas.",i:"atun-en-lata.jpg"},
  {n:"Choclo en lata",b:"Enlatados y conservas",c:"Enlatados y conservas",d:"Para ensaladas, tartas y guarniciones.",i:"choclo-en-lata.jpg"},
  {n:"Arvejas en lata",b:"Enlatados y conservas",c:"Enlatados y conservas",d:"Un acompañamiento fácil y rico.",i:"arvejas-en-lata.jpg"},
  {n:"Duraznos en almíbar",b:"Enlatados y conservas",c:"Enlatados y conservas",d:"Para postres y meriendas.",i:"duraznos-en-almibar.jpg"}
];

/* =====================================================
   ESTADO
   ===================================================== */

let categoriaActual = "Todos";
let marcaActual = "Todas";
let ordenActual = "recomendado";

const categorias = ["Todos", ...new Set(productos.map(p => p.c))];
const marcas = ["Todas", ...new Set(productos.map(p => p.b))];

const $ = id => document.getElementById(id);

const normalizar = texto =>
  String(texto ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/\s+/g, " ");

const carpetaEmpresa = marca =>
  normalizar(marca).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/* =====================================================
   INICIALIZACIÓN
   ===================================================== */

function iniciarCatalogo() {
  const contenedor = $("products");
  const categoriasBox = $("categories");
  const busqueda = $("search");
  const botonBusqueda = $("searchButton");
  const total = $("total");

  if (!contenedor || !categoriasBox || !busqueda || !total) {
    console.error("Autoservicio Zacariaz: faltan elementos HTML del catálogo.");
    return;
  }

  categoriasBox.innerHTML = "";

  categorias.forEach(categoria => {
    const boton = document.createElement("button");
    boton.type = "button";
    boton.className = "category-button";
    boton.dataset.category = categoria;
    boton.textContent = categoria;
    categoriasBox.appendChild(boton);
  });

  let filtros = $("catalogFilters");

  if (!filtros) {
    filtros = document.createElement("div");
    filtros.id = "catalogFilters";
    filtros.className = "catalog-filters";

    const marcasSelect = document.createElement("select");
    marcasSelect.id = "brandFilter";
    marcasSelect.setAttribute("aria-label", "Filtrar por marca");

    marcas.forEach(marca => {
      const opcion = document.createElement("option");
      opcion.value = marca;
      opcion.textContent =
        marca === "Todas" ? "Todas las marcas" : marca;
      marcasSelect.appendChild(opcion);
    });

    const ordenSelect = document.createElement("select");
    ordenSelect.id = "sortFilter";
    ordenSelect.setAttribute("aria-label", "Ordenar productos");

    [
      ["recomendado", "Orden recomendado"],
      ["az", "Nombre: A a Z"],
      ["za", "Nombre: Z a A"],
      ["marca", "Ordenar por marca"]
    ].forEach(([valor, nombre]) => {
      const opcion = document.createElement("option");
      opcion.value = valor;
      opcion.textContent = nombre;
      ordenSelect.appendChild(opcion);
    });

    const limpiar = document.createElement("button");
    limpiar.type = "button";
    limpiar.id = "clearCatalog";
    limpiar.textContent = "Limpiar filtros";

    filtros.append(marcasSelect, ordenSelect, limpiar);
    busqueda.parentElement.insertAdjacentElement("afterend", filtros);
  }

  const marcaSelect = $("brandFilter");
  const ordenSelect = $("sortFilter");
  const limpiarBtn = $("clearCatalog");

  if (!marcaSelect || !ordenSelect || !limpiarBtn) {
    console.error("Autoservicio Zacariaz: no se pudieron crear los filtros.");
    return;
  }

  function obtenerProductos() {
    const consulta = normalizar(busqueda.value);

    let resultado = productos.filter(producto => {
      const coincideCategoria =
        categoriaActual === "Todos" ||
        producto.c === categoriaActual;

      const coincideMarca =
        marcaActual === "Todas" ||
        producto.b === marcaActual;

      const textoProducto = normalizar([
        producto.n,
        producto.b,
        producto.c,
        producto.d
      ].join(" "));

      const coincideTexto =
        !consulta || textoProducto.includes(consulta);

      return coincideCategoria && coincideMarca && coincideTexto;
    });

    if (ordenActual === "az") {
      resultado.sort((a, b) => a.n.localeCompare(b.n));
    } else if (ordenActual === "za") {
      resultado.sort((a, b) => b.n.localeCompare(a.n));
    } else if (ordenActual === "marca") {
      resultado.sort((a, b) =>
        a.b.localeCompare(b.b) || a.n.localeCompare(b.n)
      );
    }

    return resultado;
  }

  function obtenerCandidatosImagen(producto) {
    const empresa = carpetaEmpresa(producto.b);
    const baseSinExt = producto.i.replace(/\.(jpg|jpeg|png|webp)$/i, "");
    const candidatos = [
      `${BASE_IMAGENES}${empresa}/${producto.i}`,
      `${BASE_IMAGENES}${empresa}/${baseSinExt}.webp`,
      `${BASE_IMAGENES}${empresa}/${baseSinExt}.png`,
      `${BASE_IMAGENES}${producto.i}`
    ];

    if (IMAGENES_RESPALDO[producto.n]) {
      candidatos.push(IMAGENES_RESPALDO[producto.n]);
    }

    if (IMAGENES_WIKIMEDIA[producto.n]) {
      candidatos.push(IMAGENES_WIKIMEDIA[producto.n].url);
    }

    return [...new Set(candidatos)];
  }

  const palabrasIgnoradasImagen = new Set([
    "de", "del", "la", "el", "los", "las", "y", "en", "con", "sin", "para", "sabor"
  ]);
  const imagenesCatalogoCache = new Map();

  function coincideNombreImagen(nombreProducto, nombreEncontrado) {
    const palabrasProducto = normalizar(nombreProducto)
      .split(/\s+/)
      .filter(palabra =>
        !palabrasIgnoradasImagen.has(palabra) &&
        (palabra.length > 2 || palabra === "te" || /\d/.test(palabra))
      );
    const palabrasEncontradas = normalizar(nombreEncontrado).split(/\s+/);

    return palabrasProducto.length > 0 &&
      palabrasProducto.every(palabra =>
        palabrasEncontradas.some(encontrada =>
          encontrada === palabra ||
          encontrada === `${palabra}s` ||
          palabra === `${encontrada}s`
        )
      );
  }

  function buscarImagenesCatalogo(producto) {
    if (IMAGENES_WIKIMEDIA[producto.n]) {
      return Promise.resolve([]);
    }

    if (imagenesCatalogoCache.has(producto.n)) {
      return imagenesCatalogoCache.get(producto.n);
    }

    const fuente = producto.c === "Higiene personal"
      ? { nombre: "Open Beauty Facts", url: "https://world.openbeautyfacts.org" }
      : producto.c === "Limpieza"
        ? { nombre: "Open Products Facts", url: "https://world.openproductsfacts.org" }
        : { nombre: "Open Food Facts", url: "https://world.openfoodfacts.net" };
    const parametros = new URLSearchParams({
      search_terms: producto.n,
      search_simple: "1",
      action: "process",
      json: "1",
      page_size: "24",
      fields: "product_name,image_front_url"
    });
    const busqueda = fetch(
      `${fuente.url}/cgi/search.pl?${parametros}`,
      { headers: { Accept: "application/json" } }
    ).then(respuesta => {
      if (!respuesta.ok) {
        throw new Error(
          `${fuente.nombre} respondió HTTP ${respuesta.status} al buscar ${producto.n}.`
        );
      }

      return respuesta.json();
    }).then(datos => [...new Set(
      (Array.isArray(datos.products) ? datos.products : [])
        .filter(item =>
          item.image_front_url &&
          item.image_front_url.startsWith("https://") &&
          coincideNombreImagen(producto.n, item.product_name || "")
        )
        .map(item => item.image_front_url)
    )]);

    imagenesCatalogoCache.set(producto.n, busqueda);
    busqueda.catch(() => {
      imagenesCatalogoCache.delete(producto.n);
    });
    return busqueda;
  }

  function render() {
    const resultado = obtenerProductos();

    total.textContent = `${resultado.length} productos`;
    contenedor.innerHTML = "";

    categoriasBox.querySelectorAll("[data-category]").forEach(boton => {
      const activa = boton.dataset.category === categoriaActual;
      boton.classList.toggle("active", activa);
      boton.setAttribute("aria-pressed", String(activa));
    });

    if (!resultado.length) {
      const vacio = document.createElement("div");
      vacio.className = "empty-state";

      const titulo = document.createElement("h3");
      titulo.textContent = "No encontramos productos";

      const descripcion = document.createElement("p");
      descripcion.textContent =
        "Probá con otro nombre, modelo o marca.";

      const boton = document.createElement("button");
      boton.type = "button";
      boton.textContent = "Mostrar todo el catálogo";
      boton.addEventListener("click", limpiarFiltros);

      vacio.append(titulo, descripcion, boton);
      contenedor.appendChild(vacio);
      return;
    }

    const fragmento = document.createDocumentFragment();

    resultado.forEach(producto => {
      const tarjeta = document.createElement("article");
      tarjeta.className = "product-card";

      const imagenContenedor = document.createElement("div");
      imagenContenedor.className = "product-image";

      const candidatos = obtenerCandidatosImagen(producto);
      let indiceCandidato = 0;
      let busquedaRemotaIniciada = false;

      const pendiente = document.createElement("span");
      pendiente.className = "image-placeholder";
      pendiente.setAttribute("aria-hidden", "true");

      const emoji = document.createElement("span");
      emoji.className = "placeholder-emoji";
      emoji.textContent = ICONOS_CATEGORIA[producto.c] || "🛍️";

      const tituloPendiente = document.createElement("span");
      tituloPendiente.className = "placeholder-caption";
      tituloPendiente.textContent = producto.n;

      const notaPendiente = document.createElement("span");
      notaPendiente.className = "placeholder-note";
      notaPendiente.textContent = "Ilustración referencial";

      pendiente.append(emoji, tituloPendiente, notaPendiente);

      const imagen = document.createElement("img");
      imagen.className = "product-photo";
      imagen.src = candidatos[indiceCandidato];
      imagen.alt = `Foto de referencia de ${producto.n}`;
      imagen.loading = "lazy";

      imagen.addEventListener("load", () => {
        imagenContenedor.classList.add("has-image");
        pendiente.hidden = true;
        if (
          IMAGENES_WIKIMEDIA[producto.n] &&
          imagen.src === IMAGENES_WIKIMEDIA[producto.n].url
        ) {
          imagenContenedor.classList.add("has-commons-credit");
        }
      }, { once: true });

      imagen.onerror = () => {
        indiceCandidato += 1;
        if (indiceCandidato < candidatos.length) {
          imagen.src = candidatos[indiceCandidato];
          return;
        }

        if (busquedaRemotaIniciada) {
          imagen.remove();
          imagenContenedor.classList.add("image-fallback");
          return;
        }

        busquedaRemotaIniciada = true;
        buscarImagenesCatalogo(producto).then(imagenesEncontradas => {
          if (!imagen.isConnected) return;
          if (!imagenesEncontradas.length) {
            imagen.remove();
            imagenContenedor.classList.add("image-fallback");
            return;
          }

          const primerIndiceRemoto = candidatos.length;
          candidatos.push(...imagenesEncontradas);
          indiceCandidato = primerIndiceRemoto;
          imagen.src = candidatos[indiceCandidato];
        }).catch(error => {
          console.warn(
            `No se pudo buscar una foto para ${producto.n}; se usará la ilustración.`,
            error
          );
          imagen.remove();
          imagenContenedor.classList.add("image-fallback");
        });
      };

      const etiqueta = document.createElement("span");
      etiqueta.className = "product-category";
      etiqueta.textContent = producto.c;

      imagenContenedor.append(imagen, pendiente, etiqueta);

      const datosCredito = IMAGENES_WIKIMEDIA[producto.n];
      if (datosCredito) {
        const credito = document.createElement("a");
        credito.className = "product-image-credit";
        credito.href =
          `https://commons.wikimedia.org/wiki/${encodeURIComponent(
            `File:${datosCredito.file}`
          )}`;
        credito.target = "_blank";
        credito.rel = "noopener noreferrer";
        const aclaracionFoto = datosCredito.note
          ? `${datosCredito.note} · `
          : "";
        credito.textContent =
          `${aclaracionFoto}Foto: ${datosCredito.author} · ${datosCredito.license}`;
        credito.setAttribute("aria-label", `Crédito de la foto de ${producto.n}`);
        imagenContenedor.appendChild(credito);
      }

      const info = document.createElement("div");
      info.className = "product-info";

      const marca = document.createElement("div");
      marca.className = "product-brand";
      marca.textContent = producto.b;

      const nombre = document.createElement("h3");
      nombre.textContent = producto.n;

      const descripcion = document.createElement("p");
      descripcion.className = "product-detail";
      descripcion.textContent = producto.d;

      const pie = document.createElement("div");
      pie.className = "product-footer";

      const precio = document.createElement("span");
      precio.className = "price";
      precio.textContent = "Consultar precio";

      const consultar = document.createElement("a");
      consultar.href =
        `https://wa.me/?text=${encodeURIComponent(
          `Hola, quisiera consultar precio y disponibilidad de ${producto.n}.`
        )}`;
      consultar.target = "_blank";
      consultar.rel = "noopener noreferrer";
      consultar.textContent = "Consultar";

      pie.append(precio, consultar);
      info.append(marca, nombre, descripcion, pie);
      tarjeta.append(imagenContenedor, info);
      fragmento.appendChild(tarjeta);
    });

    contenedor.appendChild(fragmento);
  }

  categoriasBox.addEventListener("click", evento => {
    const boton = evento.target.closest("[data-category]");
    if (!boton) return;

    categoriaActual = boton.dataset.category;
    render();
  });

  busqueda.addEventListener("input", render);

  busqueda.addEventListener("keydown", evento => {
    if (evento.key === "Enter") render();
  });

  if (botonBusqueda) {
    botonBusqueda.addEventListener("click", render);
  }

  marcaSelect.addEventListener("change", () => {
    marcaActual = marcaSelect.value;
    render();
  });

  ordenSelect.addEventListener("change", () => {
    ordenActual = ordenSelect.value;
    render();
  });

  function limpiarFiltros() {
    categoriaActual = "Todos";
    marcaActual = "Todas";
    ordenActual = "recomendado";

    busqueda.value = "";
    marcaSelect.value = "Todas";
    ordenSelect.value = "recomendado";

    render();
  }

  limpiarBtn.addEventListener("click", limpiarFiltros);

  render();

  console.info(
    `Autoservicio Zacariaz: catálogo iniciado con ${productos.length} productos.`
  );
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", iniciarCatalogo, {
    once: true
  });
} else {
  iniciarCatalogo();
}
