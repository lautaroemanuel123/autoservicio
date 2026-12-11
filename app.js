"use strict";

const products = [
  { id: "dulce-de-leche", name: "Dulce de leche", category: "Desayuno y merienda", detail: "Para untar y compartir.", query: "dulce de leche", excludeImageTerms: ["helado", "alfajor", "flan"], emoji: "🫙" },
  { id: "arroz-largo-fino", name: "Arroz largo fino", category: "Almacén", detail: "Un básico para tus comidas.", query: "arroz largo fino", excludeImageTerms: ["leche", "galleta", "vinagre"], emoji: "🍚" },
  { id: "fideos-spaghetti", name: "Fideos spaghetti", category: "Almacén", detail: "Clásicos para cualquier receta.", query: "spaghetti", excludeImageTerms: ["salsa", "lata"], emoji: "🍝" },
  {
    id: "aceite-girasol",
    name: "Aceite de girasol",
    category: "Almacén",
    detail: "Un esencial de la cocina.",
    query: "aceite girasol",
    excludeImageTerms: ["oliva", "maiz", "coco"],
    imageUrl: "https://alberdisa.vteximg.com.br/arquivos/ids/179652/ACEITE.png?v=638602975804930000",
    emoji: "🌻"
  },
  { id: "harina-00", name: "Harina 00", category: "Almacén", detail: "Para cocinar y preparar tus recetas.", query: "harina", excludeImageTerms: ["maiz", "garbanzo", "almendra"], emoji: "🌾" },
  { id: "harina-000", name: "Harina 000", category: "Almacén", detail: "Ideal para panes, pizzas y masas.", query: "harina 000", excludeImageTerms: ["maiz", "garbanzo"], emoji: "🌾" },
  { id: "harina-0000", name: "Harina 0000", category: "Almacén", detail: "Para repostería y preparaciones suaves.", query: "harina 0000", excludeImageTerms: ["maiz", "garbanzo"], emoji: "🌾" },
  { id: "levadura", name: "Levadura seca", category: "Almacén", detail: "Para panes, pizzas y otras recetas.", query: "levadura", excludeImageTerms: ["cerveza"], emoji: "🍞" },
  { id: "azucar", name: "Azúcar", category: "Almacén", detail: "Para bebidas, postres y más.", query: "azucar", excludeImageTerms: ["mascabo", "rubia", "edulcorante"], emoji: "🧂" },
  { id: "lentejas", name: "Lentejas", category: "Almacén", detail: "Una opción rica para tus comidas.", query: "lentejas", excludeImageTerms: ["guiso", "lata"], emoji: "🫘" },
  { id: "pure-tomate", name: "Puré de tomate", category: "Almacén", detail: "Ideal para salsas y guisos.", query: "pure de tomate", excludeImageTerms: ["bebe", "fruta"], emoji: "🍅" },
  { id: "sal-fina", name: "Sal fina", category: "Almacén", detail: "Un infaltable de la alacena.", query: "sal fina", excludeImageTerms: ["gruesa", "entrefina", "marina"], emoji: "🧂" },

  { id: "yerba-mate", name: "Yerba mate", category: "Desayuno y merienda", detail: "Para compartir en cualquier momento.", query: "yerba mate", excludeImageTerms: ["cocido", "saquitos"], emoji: "🧉" },
  { id: "cafe-molido", name: "Café molido", category: "Desayuno y merienda", detail: "Una pausa para disfrutar.", query: "cafe molido", excludeImageTerms: ["capsula", "instantaneo", "grano"], emoji: "☕" },
  { id: "te-negro", name: "Té", category: "Desayuno y merienda", detail: "Una infusión para cualquier momento.", query: "te negro", excludeImageTerms: ["helado", "frio"], emoji: "🫖" },
  { id: "galletitas-dulces", name: "Galletitas dulces", category: "Desayuno y merienda", detail: "Para acompañar el mate o el café.", query: "galletitas", excludeImageTerms: ["saladas", "agua", "arroz"], emoji: "🍪" },
  { id: "tostadas", name: "Tostadas", category: "Desayuno y merienda", detail: "Un clásico para el desayuno.", query: "tostadas", excludeImageTerms: ["queso", "untable"], emoji: "🍞" },

  {
    id: "agua-mineral",
    name: "Agua mineral",
    category: "Bebidas",
    detail: "Consultá las opciones disponibles.",
    query: "agua mineral",
    excludeImageTerms: ["saborizada", "tonica"],
    imageUrl: "https://acdn-us.mitiendanube.com/stores/006/038/294/products/agua-mineral-glaciar-sin-gas-500ml-pack-x-12un-9c409bd92e4a165ec717894042324813-1024-1024.webp",
    emoji: "💧"
  },
  { id: "gaseosa-cola", name: "Gaseosa cola", category: "Bebidas", detail: "Una opción para compartir.", query: "cola", excludeImageTerms: ["zero", "light", "helado"], emoji: "🥤" },
  { id: "jugo-naranja", name: "Jugo de naranja", category: "Bebidas", detail: "Para acompañar tus comidas.", query: "jugo naranja", excludeImageTerms: ["polvo", "helado"], emoji: "🍊" },
  { id: "soda", name: "Soda", category: "Bebidas", detail: "Ideal para la mesa de todos los días.", query: "agua con gas", excludeImageTerms: ["bicarbonato", "limpieza", "caustica"], emoji: "🫧" },
  { id: "bebida-isotonica", name: "Bebida isotónica", category: "Bebidas", detail: "Consultá sabores disponibles.", query: "isotonica", excludeImageTerms: [], emoji: "⚡" },
  { id: "leche-chocolatada", name: "Leche chocolatada", category: "Bebidas", detail: "Una opción rica para la merienda.", query: "chocolatada", excludeImageTerms: ["helado", "alfajor"], emoji: "🍫" },

  { id: "monster-original", name: "Monster Energy Original", category: "Bebidas energéticas", detail: "Sabor original.", query: "monster energy", excludeImageTerms: ["zero", "ultra", "mango", "juice", "punch"], emoji: "⚡" },
  { id: "monster-zero", name: "Monster Energy Zero Sugar", category: "Bebidas energéticas", detail: "Versión sin azúcar.", query: "monster zero sugar", excludeImageTerms: [], emoji: "⚡" },
  { id: "monster-ultra", name: "Monster Ultra", category: "Bebidas energéticas", detail: "Sabor Ultra, sin azúcar.", query: "monster ultra", excludeImageTerms: ["paradise", "watermelon", "violet", "fiesta", "rosa", "gold", "sunrise", "blue", "red", "black"], emoji: "⚡" },
  { id: "monster-mango-loco", name: "Monster Mango Loco", category: "Bebidas energéticas", detail: "Sabor mango.", query: "monster mango loco", excludeImageTerms: [], emoji: "🥭" },
  { id: "monster-pipeline-punch", name: "Monster Pipeline Punch", category: "Bebidas energéticas", detail: "Sabor frutal.", query: "monster pipeline punch", excludeImageTerms: [], emoji: "🍹" },
  { id: "monster-pacific-punch", name: "Monster Pacific Punch", category: "Bebidas energéticas", detail: "Sabor punch frutal.", query: "monster pacific punch", excludeImageTerms: [], emoji: "🍹" },
  { id: "monster-ultra-paradise", name: "Monster Ultra Paradise", category: "Bebidas energéticas", detail: "Sabor cítrico y frutal.", query: "monster ultra paradise", excludeImageTerms: [], emoji: "🌿" },
  { id: "monster-ultra-watermelon", name: "Monster Ultra Watermelon", category: "Bebidas energéticas", detail: "Sabor sandía.", query: "monster ultra watermelon", excludeImageTerms: [], emoji: "🍉" },
  { id: "monster-ultra-violet", name: "Monster Ultra Violet", category: "Bebidas energéticas", detail: "Sabor frutal.", query: "monster ultra violet", excludeImageTerms: [], emoji: "🍇" },
  { id: "monster-fiesta-mango", name: "Monster Ultra Fiesta Mango", category: "Bebidas energéticas", detail: "Sabor mango, sin azúcar.", query: "monster ultra fiesta mango", excludeImageTerms: [], emoji: "🥭" },
  { id: "monster-peachy-keen", name: "Monster Ultra Peachy Keen", category: "Bebidas energéticas", detail: "Sabor durazno.", query: "monster peachy keen", excludeImageTerms: [], emoji: "🍑" },
  { id: "monster-ultra-rosa", name: "Monster Ultra Rosa", category: "Bebidas energéticas", detail: "Sabor frutal, sin azúcar.", query: "monster ultra rosa", excludeImageTerms: [], emoji: "🌸" },
  { id: "monster-ultra-gold", name: "Monster Ultra Gold", category: "Bebidas energéticas", detail: "Sabor tropical.", query: "monster ultra gold", excludeImageTerms: [], emoji: "🍍" },
  { id: "monster-ultra-sunrise", name: "Monster Ultra Sunrise", category: "Bebidas energéticas", detail: "Sabor cítrico.", query: "monster ultra sunrise", excludeImageTerms: [], emoji: "🍊" },
  { id: "monster-strawberry-dreams", name: "Monster Ultra Strawberry Dreams", category: "Bebidas energéticas", detail: "Sabor frutilla.", query: "monster strawberry dreams", excludeImageTerms: [], emoji: "🍓" },
  { id: "monster-khaotic", name: "Monster Khaotic", category: "Bebidas energéticas", detail: "Sabor frutal.", query: "monster khaotic", excludeImageTerms: [], emoji: "⚡" },
  { id: "monster-ultra-blue", name: "Monster Ultra Blue", category: "Bebidas energéticas", detail: "Sabor frutal, sin azúcar.", query: "monster ultra blue", excludeImageTerms: [], emoji: "⚡" },
  { id: "monster-ultra-red", name: "Monster Ultra Red", category: "Bebidas energéticas", detail: "Sabor frutal, sin azúcar.", query: "monster ultra red", excludeImageTerms: [], emoji: "⚡" },
  { id: "monster-ultra-black", name: "Monster Ultra Black", category: "Bebidas energéticas", detail: "Sabor cereza, sin azúcar.", query: "monster ultra black", excludeImageTerms: [], emoji: "🍒" },
  { id: "monster-lewis-hamilton", name: "Monster Lewis Hamilton", category: "Bebidas energéticas", detail: "Edición Lewis Hamilton.", query: "monster lewis hamilton", excludeImageTerms: [], emoji: "⚡" },
  { id: "monster-rehab-peach-tea", name: "Monster Rehab Peach Tea", category: "Bebidas energéticas", detail: "Té sabor durazno.", query: "monster rehab", excludeImageTerms: [], emoji: "🍑" },
  { id: "tang-limon", name: "Tang en polvo sabor limón", category: "Bebidas en polvo", detail: "Preparado para bebida sabor limón.", query: "tang limon", excludeImageTerms: [], emoji: "🍋" },

  { id: "leche-entera", name: "Leche entera", category: "Lácteos y frescos", detail: "Consultá marcas y presentaciones.", query: "leche entera", excludeImageTerms: ["condensada", "polvo", "descremada"], emoji: "🥛" },
  { id: "yogur-bebible", name: "Yogur bebible", category: "Lácteos y frescos", detail: "Consultá los sabores disponibles.", query: "yogur bebible", excludeImageTerms: ["firme", "griego"], emoji: "🥛" },
  { id: "queso-cremoso", name: "Queso cremoso", category: "Lácteos y frescos", detail: "Para tus comidas y picadas.", query: "queso cremoso", excludeImageTerms: ["rallado", "untable"], emoji: "🧀" },
  { id: "manteca", name: "Manteca", category: "Lácteos y frescos", detail: "Para cocinar o acompañar tus tostadas.", query: "manteca", excludeImageTerms: ["cacao", "chocolate", "cacahuete", "mani", "crema de mani"], imageUrl: "https://images.openfoodfacts.net/images/products/841/029/713/2209/front_en.79.400.jpg", emoji: "🧈" },
  { id: "queso-rallado", name: "Queso rallado", category: "Lácteos y frescos", detail: "Un toque para pastas y comidas.", query: "queso rallado", excludeImageTerms: ["cremoso"], emoji: "🧀" },
  { id: "huevos", name: "Huevos", category: "Lácteos y frescos", detail: "Un ingrediente para muchas recetas.", query: "huevos", excludeImageTerms: ["kinder", "flan", "postre", "galleta", "chocolate", "pascua"], emoji: "🥚" },

  { id: "tomate", name: "Tomate", category: "Verduras", detail: "Verdura fresca para tus comidas.", query: "tomate", excludeImageTerms: ["pure", "salsa", "triturado", "lata"], imageUrl: "https://images.openfoodfacts.net/images/products/000/002/004/0277/front_es.4.400.jpg", emoji: "🍅" },
  { id: "papa", name: "Papa", category: "Verduras", detail: "Un básico para cocinar.", query: "papa", excludeImageTerms: ["fritas", "snack", "chips", "pure", "bolsa"], imageUrl: "https://images.openfoodfacts.net/images/products/000/002/004/0123/front_es.4.400.jpg", emoji: "🥔" },
  { id: "cebolla", name: "Cebolla", category: "Verduras", detail: "Para sumar sabor a tus recetas.", query: "cebolla", excludeImageTerms: ["snack", "frita", "polvo"], imageUrl: "https://images.openfoodfacts.net/images/products/000/002/004/0086/front_es.4.400.jpg", emoji: "🧅" },
  { id: "zanahoria", name: "Zanahoria", category: "Verduras", detail: "Fresca y versátil para tus comidas.", query: "zanahoria", excludeImageTerms: ["jugo", "pure", "torta"], imageUrl: "https://images.openfoodfacts.net/images/products/000/002/004/0017/front_es.4.400.jpg", emoji: "🥕" },
  { id: "lechuga", name: "Lechuga", category: "Verduras", detail: "Ideal para ensaladas.", query: "lechuga", excludeImageTerms: [], imageUrl: "https://images.openfoodfacts.net/images/products/000/002/004/0161/front_es.4.400.jpg", emoji: "🥬" },
  { id: "morron", name: "Morrón", category: "Verduras", detail: "Consultá colores disponibles.", query: "morron", excludeImageTerms: ["lata", "asado"], imageUrl: "https://images.openfoodfacts.net/images/products/000/002/004/0208/front_es.4.400.jpg", emoji: "🫑" },
  { id: "zapallo", name: "Zapallo", category: "Verduras", detail: "Para sopas, purés y guisos.", query: "zapallo", excludeImageTerms: ["pure", "semillas"], imageUrl: "https://images.openfoodfacts.net/images/products/000/002/004/0307/front_es.4.400.jpg", emoji: "🎃" },
  { id: "ajo", name: "Ajo", category: "Verduras", detail: "Un toque de sabor para cocinar.", query: "ajo", excludeImageTerms: ["polvo", "pasta"], imageUrl: "https://images.openfoodfacts.net/images/products/000/002/004/0109/front_es.4.400.jpg", emoji: "🧄" },
  { id: "pepino", name: "Pepino", category: "Verduras", detail: "Fresco para ensaladas.", query: "pepino", excludeImageTerms: ["encurtido", "vinagre"], imageUrl: "https://images.openfoodfacts.net/images/products/000/002/004/0185/front_es.4.400.jpg", emoji: "🥒" },
  { id: "berenjena", name: "Berenjena", category: "Verduras", detail: "Para preparar distintas comidas.", query: "berenjena", excludeImageTerms: ["escabeche"], imageUrl: "https://images.openfoodfacts.net/images/products/000/002/004/0222/front_es.4.400.jpg", emoji: "🍆" },
  { id: "acelga", name: "Acelga", category: "Verduras", detail: "Una opción para tartas y salteados.", query: "acelga", excludeImageTerms: [], imageUrl: "https://images.openfoodfacts.net/images/products/000/002/004/0178/front_es.4.400.jpg", emoji: "🥬" },
  { id: "espinaca", name: "Espinaca", category: "Verduras", detail: "Para ensaladas y preparaciones.", query: "espinaca", excludeImageTerms: ["crema", "tarta"], imageUrl: "https://images.openfoodfacts.net/images/products/000/002/004/0192/front_es.4.400.jpg", emoji: "🥬" },
  { id: "zucchini", name: "Zucchini", category: "Verduras", detail: "Versátil para cocinar.", query: "zucchini", excludeImageTerms: [], imageUrl: "https://images.openfoodfacts.net/images/products/000/002/004/0246/front_es.4.400.jpg", emoji: "🥒" },
  { id: "brocoli", name: "Brócoli", category: "Verduras", detail: "Para acompañar tus comidas.", query: "brocoli", excludeImageTerms: ["filet", "salmon", "puree", "croustis", "chips", "bouchees"], imageUrl: "https://images.openfoodfacts.net/images/products/000/002/409/8977/front_es.5.400.jpg", emoji: "🥦" },
  { id: "batata", name: "Batata", category: "Verduras", detail: "Para preparar al horno o en puré.", query: "batata", excludeImageTerms: ["fritas", "snack", "chips", "dulce"], imageUrl: "https://images.openfoodfacts.net/images/products/000/002/004/0147/front_es.4.400.jpg", emoji: "🍠" },

  { id: "ramen-jamon-queso", name: "Ramen Arcor jamón y queso", category: "Comidas rápidas", detail: "Sopa instantánea sabor jamón y queso.", query: "ramen", excludeImageTerms: [], emoji: "🍜" },
  { id: "ramen-pollo", name: "Ramen sabor pollo", category: "Comidas rápidas", detail: "Sopa instantánea sabor pollo.", query: "ramen chicken", excludeImageTerms: [], emoji: "🍜" },
  { id: "ramen-carne", name: "Ramen sabor carne", category: "Comidas rápidas", detail: "Sopa instantánea sabor carne.", query: "ramen beef", excludeImageTerms: [], emoji: "🍜" },
  { id: "ramen-verduras", name: "Ramen sabor verduras", category: "Comidas rápidas", detail: "Sopa instantánea sabor verduras.", query: "ramen vegetables", excludeImageTerms: [], emoji: "🍜" },
  { id: "ramen-picante", name: "Ramen picante", category: "Comidas rápidas", detail: "Sopa instantánea con sabor picante.", query: "spicy ramen", excludeImageTerms: [], emoji: "🍜" },

  { id: "detergente", name: "Detergente", category: "Limpieza", detail: "Para la limpieza de tu cocina.", query: "detergente", excludeImageTerms: ["ropa"], emoji: "🧴" },
  { id: "jabon-ropa", name: "Jabón para ropa", category: "Limpieza", detail: "Consultá las presentaciones disponibles.", query: "jabon liquido ropa", excludeImageTerms: ["tocador"], emoji: "🧼" },
  { id: "lavandina", name: "Lavandina", category: "Limpieza", detail: "Un producto esencial para el hogar.", query: "lavandina", excludeImageTerms: [], emoji: "🧴" },
  { id: "limpiador-pisos", name: "Limpiador de pisos", category: "Limpieza", detail: "Para mantener tus ambientes limpios.", query: "limpiador pisos", excludeImageTerms: [], emoji: "🧹" },
  { id: "suavizante", name: "Suavizante", category: "Limpieza", detail: "Para el cuidado de la ropa.", query: "suavizante", excludeImageTerms: [], emoji: "🫧" },
  { id: "esponja-cocina", name: "Esponja de cocina", category: "Limpieza", detail: "Para lavar tus utensilios.", query: "esponja", excludeImageTerms: [], emoji: "🧽" },

  { id: "shampoo", name: "Shampoo", category: "Higiene personal", detail: "Consultá marcas y variedades.", query: "shampoo", excludeImageTerms: ["acondicionador"], emoji: "🧴" },
  { id: "acondicionador", name: "Acondicionador", category: "Higiene personal", detail: "Para completar tu rutina de cuidado.", query: "acondicionador", excludeImageTerms: ["shampoo"], emoji: "🧴" },
  { id: "jabon-tocador", name: "Jabón de tocador", category: "Higiene personal", detail: "Para el cuidado diario.", query: "jabon", excludeImageTerms: ["ropa", "liquido"], emoji: "🧼" },
  { id: "pasta-dental", name: "Pasta dental", category: "Higiene personal", detail: "Un esencial de higiene personal.", query: "pasta dental", excludeImageTerms: [], emoji: "🪥" },
  { id: "papel-higienico", name: "Papel higiénico", category: "Higiene personal", detail: "Consultá las presentaciones.", query: "papel higienico", excludeImageTerms: ["cocina", "rollo"], emoji: "🧻" },
  { id: "desodorante", name: "Desodorante", category: "Higiene personal", detail: "Consultá las opciones disponibles.", query: "desodorante", excludeImageTerms: ["ambiente", "piso"], emoji: "🧴" },

  { id: "papas-fritas", name: "Papas fritas", category: "Golosinas y snacks", detail: "Un snack para compartir.", query: "papas fritas", excludeImageTerms: ["batata", "camote"], emoji: "🍟" },
  { id: "alfajor", name: "Alfajor", category: "Golosinas y snacks", detail: "Un clásico para darse un gusto.", query: "alfajor", excludeImageTerms: [], emoji: "🍫" },
  { id: "beldent-chicles", name: "Chicles Beldent", category: "Golosinas y snacks", detail: "Chicles para llevar con vos.", query: "beldent", excludeImageTerms: [], emoji: "🍬" },
  { id: "chocolate-arcor", name: "Chocolate Arcor", category: "Golosinas y snacks", detail: "Un chocolate para disfrutar.", query: "chocolate arcor", excludeImageTerms: [], emoji: "🍫" },
  { id: "chocolate", name: "Chocolate", category: "Golosinas y snacks", detail: "Para disfrutar en cualquier momento.", query: "chocolate", excludeImageTerms: ["leche chocolatada", "polvo"], emoji: "🍫" },
  { id: "caramelos", name: "Caramelos", category: "Golosinas y snacks", detail: "Consultá variedades disponibles.", query: "caramelos", excludeImageTerms: [], emoji: "🍬" },
  { id: "mani-salado", name: "Maní salado", category: "Golosinas y snacks", detail: "Para la picada o un snack.", query: "mani", excludeImageTerms: ["mantequilla", "pasta", "crema"], emoji: "🥜" },
  { id: "bizcochos", name: "Bizcochos", category: "Golosinas y snacks", detail: "Para acompañar unos mates.", query: "bizcochos", excludeImageTerms: [], emoji: "🥐" },

  { id: "atun-lata", name: "Atún en lata", category: "Enlatados y conservas", detail: "Práctico para ensaladas y comidas.", query: "atun", excludeImageTerms: [], emoji: "🐟" },
  { id: "choclo-lata", name: "Choclo en lata", category: "Enlatados y conservas", detail: "Para ensaladas, tartas y guarniciones.", query: "choclo", excludeImageTerms: [], emoji: "🌽" },
  { id: "arvejas-lata", name: "Arvejas en lata", category: "Enlatados y conservas", detail: "Un acompañamiento fácil y rico.", query: "arvejas", excludeImageTerms: [], emoji: "🫛" },
  { id: "duraznos-almibar", name: "Duraznos en almíbar", category: "Enlatados y conservas", detail: "Para postres y meriendas.", query: "duraznos", excludeImageTerms: [], emoji: "🍑" }
];

const categoryNames = ["Todos", ...new Set(products.map(product => product.category))];
const searchInput = document.querySelector("#search");
const categoryContainer = document.querySelector("#categories");
const productContainer = document.querySelector("#products");
const totalLabel = document.querySelector("#total");
const imageQueue = [];
const imageCache = new Map();
let activeImageSearches = 0;
let activeImageController = null;
let activeCategory = "Todos";
let lastImageRequestAt = 0;
const maxImageSearches = 2;
const imageSearchDelay = 450;

const packageColors = {
  "Almacén": "#e6c45b",
  "Desayuno y merienda": "#c98b45",
  "Bebidas": "#64a9cc",
  "Bebidas energéticas": "#58c472",
  "Bebidas en polvo": "#e5b94c",
  "Lácteos y frescos": "#e4d7a1",
  "Verduras": "#6ab05c",
  "Comidas rápidas": "#e07a5f",
  "Limpieza": "#64b99c",
  "Higiene personal": "#c38bb9",
  "Golosinas y snacks": "#d58456",
  "Enlatados y conservas": "#91a84e"
};

function normalizeText(value) {
  return String(value || "")
    .toLocaleLowerCase("es")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function createCategoryButtons() {
  categoryNames.forEach(category => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "category-button";
    button.textContent = category;
    button.dataset.category = category;
    button.setAttribute("aria-pressed", String(category === activeCategory));
    categoryContainer.appendChild(button);
  });
}

function showImageFallback(placeholder) {
  if (!placeholder) return;
  placeholder.hidden = false;
  placeholder.classList.add("image-fallback");
  const note = placeholder.querySelector(".placeholder-note");
  if (note) {
    note.textContent = "Imagen ilustrativa";
  }
}

function hasWhiteImageBackground(image) {
  if (!image.naturalWidth || !image.naturalHeight) {
    return false;
  }

  const canvas = document.createElement("canvas");
  canvas.width = 32;
  canvas.height = 32;
  const context = canvas.getContext("2d", { willReadFrequently: true });
  if (!context) {
    return true;
  }

  const scale = Math.min(
    canvas.width / image.naturalWidth,
    canvas.height / image.naturalHeight
  );
  const width = image.naturalWidth * scale;
  const height = image.naturalHeight * scale;

  context.fillStyle = "#fff";
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.drawImage(
    image,
    (canvas.width - width) / 2,
    (canvas.height - height) / 2,
    width,
    height
  );

  try {
    const pixels = context.getImageData(0, 0, canvas.width, canvas.height).data;
    const corners = [[0, 0], [29, 0], [0, 29], [29, 29]];
    return corners.every(([left, top]) => {
      for (let y = top; y < top + 3; y += 1) {
        for (let x = left; x < left + 3; x += 1) {
          const index = (y * canvas.width + x) * 4;
          if (pixels[index] < 220 || pixels[index + 1] < 220 || pixels[index + 2] < 220) {
            return false;
          }
        }
      }
      return true;
    });
  } catch (error) {
    return true;
  }
}

function getImageSearchWords(value) {
  return normalizeText(value)
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
}

function isRelevantImage(product, productName) {
  const nameWords = getImageSearchWords(productName);
  if (nameWords.length === 0) return false;

  const queryWords = getImageSearchWords(product.query)
    .filter(word => word.length > 2 || /\d/.test(word));
  const excludedWords = (product.excludeImageTerms || [])
    .flatMap(getImageSearchWords);

  const hasExcludedWord = excludedWords.some(excludedWord =>
    nameWords.includes(excludedWord)
  );
  if (hasExcludedWord) {
    return false;
  }

  if (queryWords.length === 0) {
    return true;
  }

  const matches = queryWords.filter(queryWord =>
    nameWords.some(nameWord =>
      nameWord === queryWord ||
      nameWord.startsWith(queryWord) ||
      queryWord.startsWith(nameWord)
    )
  );

  return matches.length >= Math.max(1, Math.ceil(queryWords.length * 0.6));
}

async function findProductImages(product) {
  if (imageCache.has(product.id)) {
    return imageCache.get(product.id);
  }

  const imageServices = product.category === "Higiene personal"
    ? ["https://world.openbeautyfacts.org"]
    : product.category === "Limpieza"
      ? ["https://world.openproductsfacts.org"]
      : ["https://world.openfoodfacts.org", "https://world.openfoodfacts.net"];

  const params = new URLSearchParams({
    search_terms: product.query,
    search_simple: "1",
    action: "process",
    json: "1",
    page_size: "24",
    fields: "product_name,image_front_url,image_front_small_url"
  });

  let lastError;

  for (const service of imageServices) {
    const controller = new AbortController();
    activeImageController = controller;
    const timeout = window.setTimeout(() => controller.abort(), 9000);

    try {
      const response = await fetch(`${service}/cgi/search.pl?${params}`, {
        headers: { Accept: "application/json" },
        signal: controller.signal
      });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const data = await response.json();
      const rawProducts = Array.isArray(data.products) ? data.products : [];

      const strictUrls = [...new Set(rawProducts
        .filter(item =>
          (item.image_front_url || item.image_front_small_url) &&
          isRelevantImage(product, item.product_name || "")
        )
        .map(item => item.image_front_url || item.image_front_small_url))];

      if (strictUrls.length > 0) {
        imageCache.set(product.id, strictUrls);
        return strictUrls;
      }

      const fallbackUrls = [...new Set(rawProducts
        .filter(item => {
          const url = item.image_front_url || item.image_front_small_url;
          if (!url) return false;
          const nameWords = getImageSearchWords(item.product_name || "");
          const excludedWords = (product.excludeImageTerms || []).flatMap(getImageSearchWords);
          return !excludedWords.some(ex => nameWords.includes(ex));
        })
        .map(item => item.image_front_url || item.image_front_small_url)
        .slice(0, 6))];

      if (fallbackUrls.length > 0) {
        imageCache.set(product.id, fallbackUrls);
        return fallbackUrls;
      }
    } catch (error) {
      if (error.name === "AbortError") {
        throw error;
      }
      lastError = error;
    } finally {
      window.clearTimeout(timeout);
      if (activeImageController === controller) {
        activeImageController = null;
      }
    }
  }

  imageCache.set(product.id, []);
  if (lastError) {
    throw lastError;
  }
  return [];
}

function processImageQueue() {
  if (activeImageSearches >= maxImageSearches || imageQueue.length === 0) {
    return;
  }

  const delay = Math.max(0, imageSearchDelay - (Date.now() - lastImageRequestAt));
  if (delay > 0) {
    window.setTimeout(processImageQueue, delay);
    return;
  }

  const job = imageQueue.shift();
  if (!job) return;

  activeImageSearches += 1;
  lastImageRequestAt = Date.now();

  findProductImages(job.product)
    .then(imageUrls => {
      if (!imageUrls || imageUrls.length === 0) {
        showImageFallback(job.placeholder);
        return;
      }
      job.appendImageCandidates(imageUrls);
    })
    .catch(error => {
      if (error.name !== "AbortError") {
        console.warn(`No se pudo buscar la imagen de ${job.product.name}.`, error);
      }
      showImageFallback(job.placeholder);
    })
    .finally(() => {
      activeImageSearches -= 1;
      processImageQueue();
    });
}

function loadProductImage(product, container, image, placeholder) {
  const curatedUrls = [product.image, product.imageUrl].filter(Boolean);
  const imageCandidates = [...curatedUrls];
  let nextCandidate = 0;
  let remoteSearchQueued = false;
  let imageAccepted = false;
  let fallbackToAnyLoaded = null;

  const acceptImage = () => {
    imageAccepted = true;
    container.classList.add("has-image");
    placeholder.hidden = true;
  };

  const tryNextImage = () => {
    if (imageAccepted) {
      return;
    }

    if (nextCandidate < imageCandidates.length) {
      const candidate = imageCandidates[nextCandidate];
      nextCandidate += 1;
      image.dataset.isCurated = curatedUrls.includes(candidate) ? "1" : "0";
      image.src = candidate;
      return;
    }

    if (remoteSearchQueued) {
      if (fallbackToAnyLoaded) {
        image.dataset.isCurated = "1";
        image.src = fallbackToAnyLoaded;
        fallbackToAnyLoaded = null;
        acceptImage();
        return;
      }
      showImageFallback(placeholder);
      return;
    }

    remoteSearchQueued = true;
    imageQueue.push({
      product,
      image,
      placeholder,
      appendImageCandidates(candidates) {
        imageCandidates.push(...candidates);
        tryNextImage();
      }
    });
    processImageQueue();
  };

  image.addEventListener("load", () => {
    if (imageAccepted) return;
    if (!fallbackToAnyLoaded && image.src) {
      fallbackToAnyLoaded = image.src;
    }
    if (image.dataset.isCurated !== "1" && !hasWhiteImageBackground(image)) {
      tryNextImage();
      return;
    }
    acceptImage();
  });

  image.addEventListener("error", tryNextImage);
  image.crossOrigin = "anonymous";
  tryNextImage();
}

function createProductCard(product) {
  const card = document.createElement("article");
  card.className = "product-card";

  const imageContainer = document.createElement("div");
  imageContainer.className = "product-image";

  const placeholder = document.createElement("span");
  placeholder.className = "image-placeholder";
  placeholder.style.setProperty("--pack-color", packageColors[product.category] || "#d9d9d9");

  const placeholderEmoji = document.createElement("span");
  placeholderEmoji.className = "placeholder-emoji";
  placeholderEmoji.textContent = product.emoji;

  const placeholderCaption = document.createElement("span");
  placeholderCaption.className = "placeholder-caption";
  placeholderCaption.textContent = product.name;

  const placeholderNote = document.createElement("span");
  placeholderNote.className = "placeholder-note";
  placeholderNote.textContent = "Buscando imagen...";

  placeholder.append(placeholderEmoji, placeholderCaption, placeholderNote);

  const image = document.createElement("img");
  image.className = "product-photo";
  image.alt = `Foto de referencia de ${product.name}`;
  image.loading = "lazy";

  const category = document.createElement("span");
  category.className = "product-category";
  category.textContent = product.category;

  imageContainer.append(placeholder, image, category);

  const info = document.createElement("div");
  info.className = "product-info";

  const label = document.createElement("p");
  label.className = "product-brand";
  label.textContent = product.category.toLocaleUpperCase("es");

  const name = document.createElement("h3");
  name.textContent = product.name;

  const detail = document.createElement("p");
  detail.className = "product-detail";
  detail.textContent = product.detail;

  const footer = document.createElement("div");
  footer.className = "product-footer";

  const price = document.createElement("span");
  price.textContent = "Precio: consultar";

  const consult = document.createElement("a");
  consult.href = "#contacto";
  consult.textContent = "Consultar";

  footer.append(price, consult);
  info.append(label, name, detail, footer);
  card.append(imageContainer, info);

  if (imageObserver) {
    imageObserver.observe(imageContainer);
  } else {
    loadProductImage(product, imageContainer, image, placeholder);
  }

  return card;
}

const imageObserver = "IntersectionObserver" in window
  ? new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) {
          return;
        }

        imageObserver.unobserve(entry.target);
        const card = entry.target.closest(".product-card");
        const product = products.find(item => item.id === card?.dataset.productId);
        if (!product) {
          return;
        }

        loadProductImage(
          product,
          entry.target,
          entry.target.querySelector(".product-photo"),
          entry.target.querySelector(".image-placeholder")
        );
      });
    }, { rootMargin: "250px" })
  : null;

function renderProducts() {
  imageQueue.length = 0;
  if (activeImageController) {
    activeImageController.abort();
  }
  const terms = normalizeText(searchInput.value.trim()).split(/\s+/).filter(Boolean);
  const filtered = products.filter(product => {
    const categoryMatches = activeCategory === "Todos" || product.category === activeCategory;
    const text = normalizeText(`${product.name} ${product.category} ${product.detail}`);
    const textMatches = terms.every(term => text.includes(term));
    return categoryMatches && textMatches;
  });

  totalLabel.textContent = `${filtered.length} productos`;
  productContainer.replaceChildren();

  if (filtered.length === 0) {
    const empty = document.createElement("p");
    empty.className = "empty-state";
    empty.textContent = "No encontramos productos con esa búsqueda.";
    productContainer.appendChild(empty);
    return;
  }

  const fragment = document.createDocumentFragment();
  filtered.forEach(product => {
    const card = createProductCard(product);
    card.dataset.productId = product.id;
    fragment.appendChild(card);
  });
  productContainer.appendChild(fragment);
}

createCategoryButtons();
renderProducts();

searchInput.addEventListener("input", renderProducts);
categoryContainer.addEventListener("click", event => {
  const button = event.target.closest("button[data-category]");
  if (!button) {
    return;
  }

  activeCategory = button.dataset.category;
  categoryContainer.querySelectorAll("button[data-category]").forEach(categoryButton => {
    categoryButton.setAttribute(
      "aria-pressed",
      String(categoryButton.dataset.category === activeCategory)
    );
  });
  renderProducts();
});
