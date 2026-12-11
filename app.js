"use strict";

const products = [
  { id: "dulce-de-leche", name: "Dulce de leche", category: "Desayuno y merienda", detail: "Para untar y compartir.", query: "dulce de leche", emoji: "🥫" },
  { id: "arroz-largo-fino", name: "Arroz largo fino", category: "Almacén", detail: "Un básico para tus comidas.", query: "arroz largo fino", emoji: "🍚" },
  { id: "fideos-spaghetti", name: "Fideos spaghetti", category: "Almacén", detail: "Clásicos para cualquier receta.", query: "fideos spaghetti", emoji: "🍝" },
  { id: "aceite-girasol", name: "Aceite de girasol", category: "Almacén", detail: "Un esencial de la cocina.", query: "aceite girasol", emoji: "🫒" },
  { id: "harina-00", name: "Harina 00", category: "Almacén", detail: "Para cocinar y preparar tus recetas.", query: "harina 00", emoji: "🌾" },
  { id: "harina-000", name: "Harina 000", category: "Almacén", detail: "Ideal para panes, pizzas y masas.", query: "harina 000", emoji: "🌾" },
  { id: "harina-0000", name: "Harina 0000", category: "Almacén", detail: "Para repostería y preparaciones suaves.", query: "harina 0000", emoji: "🌾" },
  { id: "levadura", name: "Levadura seca", category: "Almacén", detail: "Para panes, pizzas y otras recetas.", query: "levadura seca", emoji: "🍞" },
  { id: "azucar", name: "Azúcar", category: "Almacén", detail: "Para bebidas, postres y más.", query: "azucar", emoji: "🍚" },
  { id: "lentejas", name: "Lentejas", category: "Almacén", detail: "Una opción rica para tus comidas.", query: "lentejas secas", emoji: "🫘" },
  { id: "pure-tomate", name: "Puré de tomate", category: "Almacén", detail: "Ideal para salsas y guisos.", query: "pure de tomate", emoji: "🍅" },
  { id: "sal-fina", name: "Sal fina", category: "Almacén", detail: "Un infaltable de la alacena.", query: "sal fina", emoji: "🧂" },

  { id: "yerba-mate", name: "Yerba mate", category: "Desayuno y merienda", detail: "Para compartir en cualquier momento.", query: "yerba mate", emoji: "🧉" },
  { id: "cafe-molido", name: "Café molido", category: "Desayuno y merienda", detail: "Una pausa para disfrutar.", query: "cafe molido", emoji: "☕" },
  { id: "te-negro", name: "Té", category: "Desayuno y merienda", detail: "Una infusión para cualquier momento.", query: "te negro", emoji: "🫖" },
  { id: "galletitas-dulces", name: "Galletitas dulces", category: "Desayuno y merienda", detail: "Para acompañar el mate o el café.", query: "galletitas dulces", emoji: "🍪" },
  { id: "tostadas", name: "Tostadas", category: "Desayuno y merienda", detail: "Un clásico para el desayuno.", query: "tostadas de pan", emoji: "🍞" },

  { id: "agua-mineral", name: "Agua mineral", category: "Bebidas", detail: "Consultá las opciones disponibles.", query: "agua mineral", emoji: "💧" },
  { id: "gaseosa-cola", name: "Gaseosa cola", category: "Bebidas", detail: "Una opción para compartir.", query: "gaseosa cola", emoji: "🥤" },
  { id: "jugo-naranja", name: "Jugo de naranja", category: "Bebidas", detail: "Para acompañar tus comidas.", query: "jugo naranja", emoji: "🧃" },
  { id: "soda", name: "Soda", category: "Bebidas", detail: "Ideal para la mesa de todos los días.", query: "soda", excludeImageTerms: ["bicarbonato", "limpieza"], emoji: "🫧" },
  { id: "bebida-isotonica", name: "Bebida isotónica", category: "Bebidas", detail: "Consultá sabores disponibles.", query: "bebida isotonica", emoji: "🍶" },
  { id: "leche-chocolatada", name: "Leche chocolatada", category: "Bebidas", detail: "Una opción rica para la merienda.", query: "tregar chocolatada", emoji: "🥛" },
  { id: "monster-original", name: "Monster Energy Original", category: "Bebidas energéticas", detail: "Sabor original.", query: "monster energy original", emoji: "🥤" },
  { id: "monster-zero", name: "Monster Energy Zero Sugar", category: "Bebidas energéticas", detail: "Versión sin azúcar.", query: "monster energy zero sugar", emoji: "🥤" },
  { id: "monster-ultra", name: "Monster Ultra", category: "Bebidas energéticas", detail: "Sabor Ultra, sin azúcar.", query: "monster ultra", emoji: "🥤" },
  { id: "monster-mango-loco", name: "Monster Mango Loco", category: "Bebidas energéticas", detail: "Sabor mango.", query: "monster mango loco", emoji: "🥤" },
  { id: "monster-pipeline-punch", name: "Monster Pipeline Punch", category: "Bebidas energéticas", detail: "Sabor frutal.", query: "monster pipeline punch", emoji: "🥤" },
  { id: "monster-pacific-punch", name: "Monster Pacific Punch", category: "Bebidas energéticas", detail: "Sabor punch frutal.", query: "monster pacific punch", emoji: "🥤" },
  { id: "monster-ultra-paradise", name: "Monster Ultra Paradise", category: "Bebidas energéticas", detail: "Sabor cítrico y frutal.", query: "monster ultra paradise", emoji: "🥤" },
  { id: "monster-ultra-watermelon", name: "Monster Ultra Watermelon", category: "Bebidas energéticas", detail: "Sabor sandía.", query: "monster ultra watermelon", emoji: "🥤" },
  { id: "monster-ultra-violet", name: "Monster Ultra Violet", category: "Bebidas energéticas", detail: "Sabor frutal.", query: "monster ultra violet", emoji: "🥤" },
  { id: "monster-fiesta-mango", name: "Monster Ultra Fiesta Mango", category: "Bebidas energéticas", detail: "Sabor mango, sin azúcar.", query: "monster ultra fiesta mango", emoji: "🥤" },
  { id: "monster-peachy-keen", name: "Monster Ultra Peachy Keen", category: "Bebidas energéticas", detail: "Sabor durazno.", query: "monster ultra peachy keen", emoji: "🥤" },
  { id: "monster-ultra-rosa", name: "Monster Ultra Rosa", category: "Bebidas energéticas", detail: "Sabor frutal, sin azúcar.", query: "monster ultra rosa", emoji: "🥤" },
  { id: "monster-ultra-gold", name: "Monster Ultra Gold", category: "Bebidas energéticas", detail: "Sabor tropical.", query: "monster ultra gold", emoji: "🥤" },
  { id: "monster-ultra-sunrise", name: "Monster Ultra Sunrise", category: "Bebidas energéticas", detail: "Sabor cítrico.", query: "monster ultra sunrise", emoji: "🥤" },
  { id: "monster-strawberry-dreams", name: "Monster Ultra Strawberry Dreams", category: "Bebidas energéticas", detail: "Sabor frutilla.", query: "monster ultra strawberry dreams", emoji: "🥤" },
  { id: "monster-khaotic", name: "Monster Khaotic", category: "Bebidas energéticas", detail: "Sabor frutal.", query: "monster khaotic", emoji: "🥤" },
  { id: "monster-ultra-blue", name: "Monster Ultra Blue", category: "Bebidas energéticas", detail: "Sabor frutal, sin azúcar.", query: "monster ultra blue", emoji: "🥤" },
  { id: "monster-ultra-red", name: "Monster Ultra Red", category: "Bebidas energéticas", detail: "Sabor frutal, sin azúcar.", query: "monster ultra red", emoji: "🥤" },
  { id: "monster-ultra-black", name: "Monster Ultra Black", category: "Bebidas energéticas", detail: "Sabor cereza, sin azúcar.", query: "monster ultra black", emoji: "🥤" },
  { id: "monster-lewis-hamilton", name: "Monster Lewis Hamilton", category: "Bebidas energéticas", detail: "Edición Lewis Hamilton.", query: "monster lewis hamilton", emoji: "🥤" },
  { id: "monster-rehab-peach-tea", name: "Monster Rehab Peach Tea", category: "Bebidas energéticas", detail: "Té sabor durazno.", query: "monster rehab peach tea", emoji: "🥤" },
  { id: "tang-limon", name: "Tang en polvo sabor limón", category: "Bebidas en polvo", detail: "Preparado para bebida sabor limón.", query: "tang limon", emoji: "🍋" },

  { id: "leche-entera", name: "Leche entera", category: "Lácteos y frescos", detail: "Consultá marcas y presentaciones.", query: "leche entera", emoji: "🥛" },
  { id: "yogur-bebible", name: "Yogur bebible", category: "Lácteos y frescos", detail: "Consultá los sabores disponibles.", query: "yogur bebible", emoji: "🍶" },
  { id: "queso-cremoso", name: "Queso cremoso", category: "Lácteos y frescos", detail: "Para tus comidas y picadas.", query: "queso cremoso", emoji: "🧀" },
  { id: "manteca", name: "Manteca", category: "Lácteos y frescos", detail: "Para cocinar o acompañar tus tostadas.", query: "manteca", excludeImageTerms: ["cacao", "chocolate", "cacahuete", "mani"], imageUrl: "https://images.openfoodfacts.net/images/products/841/029/713/2209/front_en.79.400.jpg", emoji: "🧈" },
  { id: "queso-rallado", name: "Queso rallado", category: "Lácteos y frescos", detail: "Un toque para pastas y comidas.", query: "queso rallado", emoji: "🧀" },
  { id: "huevos", name: "Huevos", category: "Lácteos y frescos", detail: "Un ingrediente para muchas recetas.", query: "huevos", excludeImageTerms: ["kinder", "flan", "postre", "galleta", "chocolate"], emoji: "🥚" },

  { id: "tomate", name: "Tomate", category: "Verduras", detail: "Verdura fresca para tus comidas.", query: "tomate pera", emoji: "🍅" },
  { id: "papa", name: "Papa", category: "Verduras", detail: "Un básico para cocinar.", query: "papa", emoji: "🥔" },
  { id: "cebolla", name: "Cebolla", category: "Verduras", detail: "Para sumar sabor a tus recetas.", query: "cebolla", emoji: "🧅" },
  { id: "zanahoria", name: "Zanahoria", category: "Verduras", detail: "Fresca y versátil para tus comidas.", query: "zanahoria", emoji: "🥕" },
  { id: "lechuga", name: "Lechuga", category: "Verduras", detail: "Ideal para ensaladas.", query: "lechuga fresca", emoji: "🥬" },
  { id: "morron", name: "Morrón", category: "Verduras", detail: "Consultá colores disponibles.", query: "morron", emoji: "🫑" },
  { id: "zapallo", name: "Zapallo", category: "Verduras", detail: "Para sopas, purés y guisos.", query: "zapallo", emoji: "🎃" },
  { id: "ajo", name: "Ajo", category: "Verduras", detail: "Un toque de sabor para cocinar.", query: "ajo", emoji: "🧄" },
  { id: "pepino", name: "Pepino", category: "Verduras", detail: "Fresco para ensaladas.", query: "pepino", emoji: "🥒" },
  { id: "berenjena", name: "Berenjena", category: "Verduras", detail: "Para preparar distintas comidas.", query: "berenjena", emoji: "🍆" },
  { id: "acelga", name: "Acelga", category: "Verduras", detail: "Una opción para tartas y salteados.", query: "acelga", emoji: "🥬" },
  { id: "espinaca", name: "Espinaca", category: "Verduras", detail: "Para ensaladas y preparaciones.", query: "espinaca", emoji: "🥬" },
  { id: "zucchini", name: "Zucchini", category: "Verduras", detail: "Versátil para cocinar.", query: "zucchini", emoji: "🥒" },
  { id: "brocoli", name: "Brócoli", category: "Verduras", detail: "Para acompañar tus comidas.", query: "brocoli", excludeImageTerms: ["filet", "salmon", "puree", "croustis", "chips", "bouchees"], imageUrl: "https://images.openfoodfacts.net/images/products/000/002/409/8977/front_es.5.400.jpg", emoji: "🥦" },
  { id: "batata", name: "Batata", category: "Verduras", detail: "Para preparar al horno o en puré.", query: "batata", emoji: "🍠" },

  { id: "ramen-jamon-queso", name: "Ramen Arcor jamón y queso", category: "Comidas rápidas", detail: "Sopa instantánea sabor jamón y queso.", query: "arcor ramen jamon queso", emoji: "🍜" },
  { id: "ramen-pollo", name: "Ramen sabor pollo", category: "Comidas rápidas", detail: "Sopa instantánea sabor pollo.", query: "demae ramen chicken", emoji: "🍜" },
  { id: "ramen-carne", name: "Ramen sabor carne", category: "Comidas rápidas", detail: "Sopa instantánea sabor carne.", query: "ramen beef", emoji: "🍜" },
  { id: "ramen-verduras", name: "Ramen sabor verduras", category: "Comidas rápidas", detail: "Sopa instantánea sabor verduras.", query: "ramen vegetables", emoji: "🍜" },
  { id: "ramen-picante", name: "Ramen picante", category: "Comidas rápidas", detail: "Sopa instantánea con sabor picante.", query: "spicy ramen", emoji: "🍜" },

  { id: "detergente", name: "Detergente", category: "Limpieza", detail: "Para la limpieza de tu cocina.", query: "detergente", emoji: "🧴" },
  { id: "jabon-ropa", name: "Jabón para ropa", category: "Limpieza", detail: "Consultá las presentaciones disponibles.", query: "jabon para ropa", emoji: "🧼" },
  { id: "lavandina", name: "Lavandina", category: "Limpieza", detail: "Un producto esencial para el hogar.", query: "lavandina", emoji: "🧴" },
  { id: "limpiador-pisos", name: "Limpiador de pisos", category: "Limpieza", detail: "Para mantener tus ambientes limpios.", query: "limpiador de pisos", emoji: "🧹" },
  { id: "suavizante", name: "Suavizante", category: "Limpieza", detail: "Para el cuidado de la ropa.", query: "suavizante", emoji: "🫧" },
  { id: "esponja-cocina", name: "Esponja de cocina", category: "Limpieza", detail: "Para lavar tus utensilios.", query: "esponja cocina", emoji: "🧽" },

  { id: "shampoo", name: "Shampoo", category: "Higiene personal", detail: "Consultá marcas y variedades.", query: "shampoo", emoji: "🧴" },
  { id: "acondicionador", name: "Acondicionador", category: "Higiene personal", detail: "Para completar tu rutina de cuidado.", query: "acondicionador pelo", emoji: "🧴" },
  { id: "jabon-tocador", name: "Jabón de tocador", category: "Higiene personal", detail: "Para el cuidado diario.", query: "jabon tocador", emoji: "🧼" },
  { id: "pasta-dental", name: "Pasta dental", category: "Higiene personal", detail: "Un esencial de higiene personal.", query: "pasta dental", emoji: "🪥" },
  { id: "papel-higienico", name: "Papel higiénico", category: "Higiene personal", detail: "Consultá las presentaciones.", query: "papel higienico", emoji: "🧻" },
  { id: "desodorante", name: "Desodorante", category: "Higiene personal", detail: "Consultá las opciones disponibles.", query: "desodorante", emoji: "🧴" },

  { id: "papas-fritas", name: "Papas fritas", category: "Golosinas y snacks", detail: "Un snack para compartir.", query: "papas fritas snack", emoji: "🍟" },
  { id: "alfajor", name: "Alfajor", category: "Golosinas y snacks", detail: "Un clásico para darse un gusto.", query: "alfajor argentino", emoji: "🍫" },
  { id: "beldent-chicles", name: "Chicles Beldent", category: "Golosinas y snacks", detail: "Chicles para llevar con vos.", query: "beldent chicles", emoji: "🍬" },
  { id: "chocolate-arcor", name: "Chocolate Arcor", category: "Golosinas y snacks", detail: "Un chocolate para disfrutar.", query: "chocolate arcor", emoji: "🍫" },
  { id: "chocolate", name: "Chocolate", category: "Golosinas y snacks", detail: "Para disfrutar en cualquier momento.", query: "chocolate tableta", emoji: "🍫" },
  { id: "caramelos", name: "Caramelos", category: "Golosinas y snacks", detail: "Consultá variedades disponibles.", query: "caramelos", emoji: "🍬" },
  { id: "mani-salado", name: "Maní salado", category: "Golosinas y snacks", detail: "Para la picada o un snack.", query: "mani salado", emoji: "🥜" },
  { id: "bizcochos", name: "Bizcochos", category: "Golosinas y snacks", detail: "Para acompañar unos mates.", query: "bizcochos argentinos", emoji: "🥨" },

  { id: "atun-lata", name: "Atún en lata", category: "Enlatados y conservas", detail: "Práctico para ensaladas y comidas.", query: "atun en lata", emoji: "🐟" },
  { id: "choclo-lata", name: "Choclo en lata", category: "Enlatados y conservas", detail: "Para ensaladas, tartas y guarniciones.", query: "choclo en lata", emoji: "🌽" },
  { id: "arvejas-lata", name: "Arvejas en lata", category: "Enlatados y conservas", detail: "Un acompañamiento fácil y rico.", query: "arvejas en lata", emoji: "🫛" },
  { id: "duraznos-almibar", name: "Duraznos en almíbar", category: "Enlatados y conservas", detail: "Para postres y meriendas.", query: "duraznos en almibar", emoji: "🍑" }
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
const maxImageSearches = 1;
const imageSearchDelay = 800;
const packageColors = {
  "Almacén": "#e6c45b",
  "Desayuno y merienda": "#c98b45",
  "Bebidas": "#64a9cc",
  "Lácteos y frescos": "#e4d7a1",
  "Limpieza": "#64b99c",
  "Higiene personal": "#c38bb9",
  "Golosinas y snacks": "#d58456",
  "Enlatados y conservas": "#91a84e"
};

function normalizeText(value) {
  return value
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
  placeholder.hidden = false;
  placeholder.classList.add("image-fallback");
  placeholder.querySelector(".placeholder-note").textContent = "Imagen ilustrativa";
}

function hasWhiteImageBackground(image) {
  const canvas = document.createElement("canvas");
  canvas.width = 32;
  canvas.height = 32;
  const context = canvas.getContext("2d", { willReadFrequently: true });
  if (!context) {
    throw new Error("No se pudo crear el contexto para revisar el fondo de la imagen.");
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

  let pixels;
  try {
    pixels = context.getImageData(0, 0, canvas.width, canvas.height).data;
  } catch (error) {
    if (error.name !== "SecurityError") {
      throw error;
    }
    console.warn("No se pudo comprobar si la imagen tiene fondo blanco.", error);
    return false;
  }

  const corners = [[0, 0], [29, 0], [0, 29], [29, 29]];
  return corners.every(([left, top]) => {
    for (let y = top; y < top + 3; y += 1) {
      for (let x = left; x < left + 3; x += 1) {
        const index = (y * canvas.width + x) * 4;
        if (pixels[index] < 235 || pixels[index + 1] < 235 || pixels[index + 2] < 235) {
          return false;
        }
      }
    }
    return true;
  });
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
  const queryWords = getImageSearchWords(product.query)
    .filter(word => word.length > 2 || /\d/.test(word));
  const excludedWords = (product.excludeImageTerms || [])
    .flatMap(getImageSearchWords);
  const hasQuery = queryWords.every(queryWord =>
    nameWords.some(nameWord =>
      nameWord === queryWord ||
      nameWord === `${queryWord}s` ||
      queryWord === `${nameWord}s`
    )
  );
  const hasExcludedWord = excludedWords.some(excludedWord =>
    nameWords.includes(excludedWord)
  );

  return hasQuery && !hasExcludedWord;
}

async function findProductImages(product) {
  if (imageCache.has(product.id)) {
    return imageCache.get(product.id);
  }

  const imageServices = product.category === "Higiene personal"
    ? ["https://world.openbeautyfacts.org"]
    : product.category === "Limpieza"
      ? ["https://world.openproductsfacts.org"]
      : ["https://world.openfoodfacts.net", "https://world.openfoodfacts.org"];
  const params = new URLSearchParams({
    search_terms: product.query,
    search_simple: "1",
    action: "process",
    json: "1",
    page_size: "24",
    fields: "product_name,image_front_url"
  });
  let lastError;

  for (const service of imageServices) {
    const controller = new AbortController();
    activeImageController = controller;
    const timeout = window.setTimeout(() => controller.abort(), 10000);

    try {
      const response = await fetch(`${service}/cgi/search.pl?${params}`, {
        headers: { Accept: "application/json" },
        signal: controller.signal
      });
      if (!response.ok) {
        throw new Error(`La búsqueda de imágenes respondió HTTP ${response.status}`);
      }

      const data = await response.json();
      const imageUrls = [...new Set((data.products || [])
        .filter(item =>
          item.image_front_url && isRelevantImage(product, item.product_name || "")
        )
        .map(item => item.image_front_url))];
      if (imageUrls.length > 0) {
        imageCache.set(product.id, imageUrls);
        return imageUrls;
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
  activeImageSearches += 1;
  lastImageRequestAt = Date.now();

  findProductImages(job.product)
    .then(imageUrls => {
      if (imageUrls.length === 0) {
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
  const imageCandidates = [product.image, product.imageUrl].filter(Boolean);
  let nextCandidate = 0;
  let remoteSearchQueued = false;
  let imageAccepted = false;

  const tryNextImage = () => {
    if (imageAccepted) {
      return;
    }

    if (nextCandidate < imageCandidates.length) {
      image.src = imageCandidates[nextCandidate];
      nextCandidate += 1;
      return;
    }

    if (remoteSearchQueued) {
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
    if (!hasWhiteImageBackground(image)) {
      tryNextImage();
      return;
    }
    imageAccepted = true;
    container.classList.add("has-image");
    placeholder.hidden = true;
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
  placeholder.style.setProperty("--pack-color", packageColors[product.category]);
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
        const product = products.find(item => item.id === card.dataset.productId);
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
