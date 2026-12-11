"use strict";

(function () {
  var CATEGORY_COLORS = {
    "Almacen": "#e6c45b",
    "Desayuno y merienda": "#c98b45",
    "Bebidas": "#64a9cc",
    "Bebidas energeticas": "#58c472",
    "Bebidas en polvo": "#e5b94c",
    "Lacteos y frescos": "#e4d7a1",
    "Verduras": "#6ab05c",
    "Comidas rapidas": "#e07a5f",
    "Limpieza": "#64b99c",
    "Higiene personal": "#c38bb9",
    "Golosinas y snacks": "#d58456",
    "Enlatados y conservas": "#91a84e"
  };

  var BASE_IMAGENES = "img/";

  /*
    Respaldo con URLs directas por nombre exacto del producto.
    Primero se prueban las rutas locales y luego la URL de respaldo;
    si ninguna carga, se muestra el placeholder con el emoji de la tarjeta.
  */
  var IMAGENES_RESPALDO = {
    // Ejemplos:
    // "Arroz largo fino": "https://...",
    // "Yerba mate": "https://...",
    // "Detergente": "https://..."
  };

  var PRODUCTS = [
    { id: "arroz-largo-fino", name: "Arroz largo fino", category: "Almacen", detail: "Un basico para tus comidas.", emoji: "🍚" },
    { id: "fideos-spaghetti", name: "Fideos spaghetti", category: "Almacen", detail: "Clasicos para cualquier receta.", emoji: "🍝" },
    { id: "aceite-girasol", name: "Aceite de girasol", category: "Almacen", detail: "Un esencial de la cocina.", emoji: "🌻" },
    { id: "harina-00", name: "Harina 00", category: "Almacen", detail: "Para cocinar y preparar tus recetas.", emoji: "🌾" },
    { id: "harina-000", name: "Harina 000", category: "Almacen", detail: "Ideal para panes, pizzas y masas.", emoji: "🌾" },
    { id: "harina-0000", name: "Harina 0000", category: "Almacen", detail: "Para reposteria y preparaciones suaves.", emoji: "🌾" },
    { id: "levadura", name: "Levadura seca", category: "Almacen", detail: "Para panes, pizzas y otras recetas.", emoji: "🍞" },
    { id: "azucar", name: "Azucar", category: "Almacen", detail: "Para bebidas, postres y mas.", emoji: "🧂" },
    { id: "lentejas", name: "Lentejas", category: "Almacen", detail: "Una opcion rica para tus comidas.", emoji: "🫘" },
    { id: "pure-tomate", name: "Pure de tomate", category: "Almacen", detail: "Ideal para salsas y guisos.", emoji: "🍅" },
    { id: "sal-fina", name: "Sal fina", category: "Almacen", detail: "Un infaltable de la alacena.", emoji: "🧂" },

    { id: "dulce-de-leche", name: "Dulce de leche", category: "Desayuno y merienda", detail: "Para untar y compartir.", emoji: "🍯" },
    { id: "yerba-mate", name: "Yerba mate", category: "Desayuno y merienda", detail: "Para compartir en cualquier momento.", emoji: "🧉" },
    { id: "cafe-molido", name: "Cafe molido", category: "Desayuno y merienda", detail: "Una pausa para disfrutar.", emoji: "☕" },
    { id: "te-negro", name: "Te", category: "Desayuno y merienda", detail: "Una infusion para cualquier momento.", emoji: "🍵" },
    { id: "galletitas-dulces", name: "Galletitas dulces", category: "Desayuno y merienda", detail: "Para acompañar el mate o el cafe.", emoji: "🍪" },
    { id: "tostadas", name: "Tostadas", category: "Desayuno y merienda", detail: "Un clasico para el desayuno.", emoji: "🍞" },

    { id: "agua-mineral", name: "Agua mineral", category: "Bebidas", detail: "Consulta las opciones disponibles.", emoji: "💧" },
    { id: "gaseosa-cola", name: "Gaseosa cola", category: "Bebidas", detail: "Una opcion para compartir.", emoji: "🥤" },
    { id: "jugo-naranja", name: "Jugo de naranja", category: "Bebidas", detail: "Para acompañar tus comidas.", emoji: "🍊" },
    { id: "soda", name: "Soda", category: "Bebidas", detail: "Ideal para la mesa de todos los dias.", emoji: "🫧" },
    { id: "bebida-isotonica", name: "Bebida isotonica", category: "Bebidas", detail: "Consulta sabores disponibles.", emoji: "⚡" },
    { id: "leche-chocolatada", name: "Leche chocolatada", category: "Bebidas", detail: "Una opcion rica para la merienda.", emoji: "🍫" },

    { id: "monster-original", name: "Monster Energy Original", category: "Bebidas energeticas", detail: "Sabor original.", emoji: "⚡" },
    { id: "monster-zero", name: "Monster Energy Zero Sugar", category: "Bebidas energeticas", detail: "Version sin azucar.", emoji: "⚡" },
    { id: "monster-ultra", name: "Monster Ultra", category: "Bebidas energeticas", detail: "Sabor Ultra, sin azucar.", emoji: "⚡" },
    { id: "monster-mango-loco", name: "Monster Mango Loco", category: "Bebidas energeticas", detail: "Sabor mango.", emoji: "🥭" },
    { id: "monster-pipeline-punch", name: "Monster Pipeline Punch", category: "Bebidas energeticas", detail: "Sabor frutal.", emoji: "🍹" },
    { id: "monster-pacific-punch", name: "Monster Pacific Punch", category: "Bebidas energeticas", detail: "Sabor punch frutal.", emoji: "🍹" },
    { id: "monster-ultra-paradise", name: "Monster Ultra Paradise", category: "Bebidas energeticas", detail: "Sabor citrico y frutal.", emoji: "🌿" },
    { id: "monster-ultra-watermelon", name: "Monster Ultra Watermelon", category: "Bebidas energeticas", detail: "Sabor sandia.", emoji: "🍉" },
    { id: "monster-ultra-violet", name: "Monster Ultra Violet", category: "Bebidas energeticas", detail: "Sabor frutal.", emoji: "🍇" },
    { id: "monster-fiesta-mango", name: "Monster Ultra Fiesta Mango", category: "Bebidas energeticas", detail: "Sabor mango, sin azucar.", emoji: "🥭" },
    { id: "monster-peachy-keen", name: "Monster Ultra Peachy Keen", category: "Bebidas energeticas", detail: "Sabor durazno.", emoji: "🍑" },
    { id: "monster-ultra-rosa", name: "Monster Ultra Rosa", category: "Bebidas energeticas", detail: "Sabor frutal, sin azucar.", emoji: "🌸" },
    { id: "monster-ultra-gold", name: "Monster Ultra Gold", category: "Bebidas energeticas", detail: "Sabor tropical.", emoji: "🍍" },
    { id: "monster-ultra-sunrise", name: "Monster Ultra Sunrise", category: "Bebidas energeticas", detail: "Sabor citrico.", emoji: "🍊" },
    { id: "monster-strawberry-dreams", name: "Monster Ultra Strawberry Dreams", category: "Bebidas energeticas", detail: "Sabor frutilla.", emoji: "🍓" },
    { id: "monster-khaotic", name: "Monster Khaotic", category: "Bebidas energeticas", detail: "Sabor frutal.", emoji: "⚡" },
    { id: "monster-ultra-blue", name: "Monster Ultra Blue", category: "Bebidas energeticas", detail: "Sabor frutal, sin azucar.", emoji: "⚡" },
    { id: "monster-ultra-red", name: "Monster Ultra Red", category: "Bebidas energeticas", detail: "Sabor frutal, sin azucar.", emoji: "⚡" },
    { id: "monster-ultra-black", name: "Monster Ultra Black", category: "Bebidas energeticas", detail: "Sabor cereza, sin azucar.", emoji: "🍒" },
    { id: "monster-lewis-hamilton", name: "Monster Lewis Hamilton", category: "Bebidas energeticas", detail: "Edicion Lewis Hamilton.", emoji: "⚡" },
    { id: "monster-rehab-peach-tea", name: "Monster Rehab Peach Tea", category: "Bebidas energeticas", detail: "Te sabor durazno.", emoji: "🍑" },

    { id: "tang-limon", name: "Tang en polvo sabor limon", category: "Bebidas en polvo", detail: "Preparado para bebida sabor limon.", emoji: "🍋" },

    { id: "leche-entera", name: "Leche entera", category: "Lacteos y frescos", detail: "Consulta marcas y presentaciones.", emoji: "🥛" },
    { id: "yogur-bebible", name: "Yogur bebible", category: "Lacteos y frescos", detail: "Consulta los sabores disponibles.", emoji: "🥛" },
    { id: "queso-cremoso", name: "Queso cremoso", category: "Lacteos y frescos", detail: "Para tus comidas y picadas.", emoji: "🧀" },
    { id: "manteca", name: "Manteca", category: "Lacteos y frescos", detail: "Para cocinar o acompañar tus tostadas.", emoji: "🧈" },
    { id: "queso-rallado", name: "Queso rallado", category: "Lacteos y frescos", detail: "Un toque para pastas y comidas.", emoji: "🧀" },
    { id: "huevos", name: "Huevos", category: "Lacteos y frescos", detail: "Un ingrediente para muchas recetas.", emoji: "🥚" },

    { id: "tomate", name: "Tomate", category: "Verduras", detail: "Verdura fresca para tus comidas.", emoji: "🍅" },
    { id: "papa", name: "Papa", category: "Verduras", detail: "Un basico para cocinar.", emoji: "🥔" },
    { id: "cebolla", name: "Cebolla", category: "Verduras", detail: "Para sumar sabor a tus recetas.", emoji: "🧅" },
    { id: "zanahoria", name: "Zanahoria", category: "Verduras", detail: "Fresca y versatil para tus comidas.", emoji: "🥕" },
    { id: "lechuga", name: "Lechuga", category: "Verduras", detail: "Ideal para ensaladas.", emoji: "🥬" },
    { id: "morron", name: "Morron", category: "Verduras", detail: "Consulta colores disponibles.", emoji: "🫑" },
    { id: "zapallo", name: "Zapallo", category: "Verduras", detail: "Para sopas, pures y guisos.", emoji: "🎃" },
    { id: "ajo", name: "Ajo", category: "Verduras", detail: "Un toque de sabor para cocinar.", emoji: "🧄" },
    { id: "pepino", name: "Pepino", category: "Verduras", detail: "Fresco para ensaladas.", emoji: "🥒" },
    { id: "berenjena", name: "Berenjena", category: "Verduras", detail: "Para preparar distintas comidas.", emoji: "🍆" },
    { id: "acelga", name: "Acelga", category: "Verduras", detail: "Una opcion para tartas y salteados.", emoji: "🥬" },
    { id: "espinaca", name: "Espinaca", category: "Verduras", detail: "Para ensaladas y preparaciones.", emoji: "🥬" },
    { id: "zucchini", name: "Zucchini", category: "Verduras", detail: "Versatil para cocinar.", emoji: "🥒" },
    { id: "brocoli", name: "Brocoli", category: "Verduras", detail: "Para acompañar tus comidas.", emoji: "🥦" },
    { id: "batata", name: "Batata", category: "Verduras", detail: "Para preparar al horno o en pure.", emoji: "🍠" },

    { id: "ramen-jamon-queso", name: "Ramen Arcor jamon y queso", category: "Comidas rapidas", detail: "Sopa instantanea sabor jamon y queso.", emoji: "🍜" },
    { id: "ramen-pollo", name: "Ramen sabor pollo", category: "Comidas rapidas", detail: "Sopa instantanea sabor pollo.", emoji: "🍜" },
    { id: "ramen-carne", name: "Ramen sabor carne", category: "Comidas rapidas", detail: "Sopa instantanea sabor carne.", emoji: "🍜" },
    { id: "ramen-verduras", name: "Ramen sabor verduras", category: "Comidas rapidas", detail: "Sopa instantanea sabor verduras.", emoji: "🍜" },
    { id: "ramen-picante", name: "Ramen picante", category: "Comidas rapidas", detail: "Sopa instantanea con sabor picante.", emoji: "🍜" },

    { id: "detergente", name: "Detergente", category: "Limpieza", detail: "Para la limpieza de tu cocina.", emoji: "🧴" },
    { id: "jabon-ropa", name: "Jabon para ropa", category: "Limpieza", detail: "Consulta las presentaciones disponibles.", emoji: "🧼" },
    { id: "lavandina", name: "Lavandina", category: "Limpieza", detail: "Un producto esencial para el hogar.", emoji: "🧴" },
    { id: "limpiador-pisos", name: "Limpiador de pisos", category: "Limpieza", detail: "Para mantener tus ambientes limpios.", emoji: "🧹" },
    { id: "suavizante", name: "Suavizante", category: "Limpieza", detail: "Para el cuidado de la ropa.", emoji: "🫧" },
    { id: "esponja-cocina", name: "Esponja de cocina", category: "Limpieza", detail: "Para lavar tus utensilios.", emoji: "🧽" },

    { id: "shampoo", name: "Shampoo", category: "Higiene personal", detail: "Consulta marcas y variedades.", emoji: "🧴" },
    { id: "acondicionador", name: "Acondicionador", category: "Higiene personal", detail: "Para completar tu rutina de cuidado.", emoji: "🧴" },
    { id: "jabon-tocador", name: "Jabon de tocador", category: "Higiene personal", detail: "Para el cuidado diario.", emoji: "🧼" },
    { id: "pasta-dental", name: "Pasta dental", category: "Higiene personal", detail: "Un esencial de higiene personal.", emoji: "🪥" },
    { id: "papel-higienico", name: "Papel higienico", category: "Higiene personal", detail: "Consulta las presentaciones.", emoji: "🧻" },
    { id: "desodorante", name: "Desodorante", category: "Higiene personal", detail: "Consulta las opciones disponibles.", emoji: "🧴" },

    { id: "papas-fritas", name: "Papas fritas", category: "Golosinas y snacks", detail: "Un snack para compartir.", emoji: "🍟" },
    { id: "alfajor", name: "Alfajor", category: "Golosinas y snacks", detail: "Un clasico para darse un gusto.", emoji: "🍫" },
    { id: "beldent-chicles", name: "Chicles Beldent", category: "Golosinas y snacks", detail: "Chicles para llevar con vos.", emoji: "🍬" },
    { id: "chocolate-arcor", name: "Chocolate Arcor", category: "Golosinas y snacks", detail: "Un chocolate para disfrutar.", emoji: "🍫" },
    { id: "chocolate", name: "Chocolate", category: "Golosinas y snacks", detail: "Para disfrutar en cualquier momento.", emoji: "🍫" },
    { id: "caramelos", name: "Caramelos", category: "Golosinas y snacks", detail: "Consulta variedades disponibles.", emoji: "🍬" },
    { id: "mani-salado", name: "Mani salado", category: "Golosinas y snacks", detail: "Para la picada o un snack.", emoji: "🥜" },
    { id: "bizcochos", name: "Bizcochos", category: "Golosinas y snacks", detail: "Para acompañar unos mates.", emoji: "🥐" },

    { id: "atun-lata", name: "Atun en lata", category: "Enlatados y conservas", detail: "Practico para ensaladas y comidas.", emoji: "🐟" },
    { id: "choclo-lata", name: "Choclo en lata", category: "Enlatados y conservas", detail: "Para ensaladas, tartas y guarniciones.", emoji: "🌽" },
    { id: "arvejas-lata", name: "Arvejas en lata", category: "Enlatados y conservas", detail: "Un acompañamiento facil y rico.", emoji: "🫛" },
    { id: "duraznos-almibar", name: "Duraznos en almibar", category: "Enlatados y conservas", detail: "Para postres y meriendas.", emoji: "🍑" }
  ];

  function normalizeText(value) {
    return String(value || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .trim()
      .replace(/\s+/g, " ");
  }

  function slugCategoria(categoria) {
    return normalizeText(categoria)
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
  }

  function obtenerCandidatosImagen(product) {
    var carpeta = slugCategoria(product.category);
    var base = product.id;
    var candidatos = [
      BASE_IMAGENES + carpeta + "/" + base + ".jpg",
      BASE_IMAGENES + carpeta + "/" + base + ".webp",
      BASE_IMAGENES + carpeta + "/" + base + ".png",
      BASE_IMAGENES + base + ".jpg",
      BASE_IMAGENES + base + ".webp",
      BASE_IMAGENES + base + ".png"
    ];

    if (product.image) {
      candidatos.push(product.image);
    }

    if (IMAGENES_RESPALDO[product.name]) {
      candidatos.push(IMAGENES_RESPALDO[product.name]);
    }

    return candidatos.filter(function (url, index, arr) {
      return Boolean(url) && arr.indexOf(url) === index;
    });
  }

  function buildCard(product) {
    var card = document.createElement("article");
    card.className = "product-card";
    card.setAttribute("data-product-id", product.id);

    var imageBox = document.createElement("div");
    imageBox.className = "product-image";

    var placeholder = document.createElement("span");
    placeholder.className = "image-placeholder image-fallback";
    placeholder.style.setProperty("--pack-color", CATEGORY_COLORS[product.category] || "#d9d9d9");

    var emojiEl = document.createElement("span");
    emojiEl.className = "placeholder-emoji";
    emojiEl.textContent = product.emoji;

    var captionEl = document.createElement("span");
    captionEl.className = "placeholder-caption";
    captionEl.textContent = product.name;

    var noteEl = document.createElement("span");
    noteEl.className = "placeholder-note";
    noteEl.textContent = "Imagen ilustrativa";

    placeholder.appendChild(emojiEl);
    placeholder.appendChild(captionEl);
    placeholder.appendChild(noteEl);

    var candidatos = obtenerCandidatosImagen(product);
    var indiceCandidato = 0;

    var photoEl = document.createElement("img");
    photoEl.className = "product-photo";
    photoEl.alt = product.name;
    photoEl.loading = "lazy";

    function mostrarFallbackFinal() {
      photoEl.onload = null;
      photoEl.onerror = null;
      photoEl.remove();
      placeholder.hidden = false;
      imageBox.classList.remove("has-image");
    }

    if (candidatos.length > 0) {
      photoEl.onload = function () {
        placeholder.hidden = true;
        imageBox.classList.add("has-image");
      };

      photoEl.onerror = function () {
        indiceCandidato += 1;
        if (indiceCandidato < candidatos.length) {
          photoEl.src = candidatos[indiceCandidato];
          return;
        }
        mostrarFallbackFinal();
      };

      photoEl.src = candidatos[indiceCandidato];
    } else {
      mostrarFallbackFinal();
    }

    var badgeEl = document.createElement("span");
    badgeEl.className = "product-category";
    badgeEl.textContent = product.category;

    imageBox.appendChild(placeholder);
    imageBox.appendChild(photoEl);
    imageBox.appendChild(badgeEl);

    var infoBox = document.createElement("div");
    infoBox.className = "product-info";

    var brandEl = document.createElement("p");
    brandEl.className = "product-brand";
    brandEl.textContent = product.category.toUpperCase();

    var titleEl = document.createElement("h3");
    titleEl.textContent = product.name;

    var detailEl = document.createElement("p");
    detailEl.className = "product-detail";
    detailEl.textContent = product.detail;

    var footerEl = document.createElement("div");
    footerEl.className = "product-footer";

    var priceEl = document.createElement("span");
    priceEl.textContent = "Precio: consultar";

    var linkEl = document.createElement("a");
    linkEl.href = "#contacto";
    linkEl.textContent = "Consultar";

    footerEl.appendChild(priceEl);
    footerEl.appendChild(linkEl);

    infoBox.appendChild(brandEl);
    infoBox.appendChild(titleEl);
    infoBox.appendChild(detailEl);
    infoBox.appendChild(footerEl);

    card.appendChild(imageBox);
    card.appendChild(infoBox);

    return card;
  }

  function run() {
    var searchInput = document.querySelector("#search");
    var categoryContainer = document.querySelector("#categories");
    var productContainer = document.querySelector("#products");
    var totalLabel = document.querySelector("#total");

    if (!categoryContainer || !productContainer) {
      return;
    }

    var categories = ["Todos"];
    for (var i = 0; i < PRODUCTS.length; i += 1) {
      if (categories.indexOf(PRODUCTS[i].category) === -1) {
        categories.push(PRODUCTS[i].category);
      }
    }

    var activeCategory = "Todos";

    function renderCategories() {
      categoryContainer.innerHTML = "";
      for (var i = 0; i < categories.length; i += 1) {
        var cat = categories[i];
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "category-button";
        btn.textContent = cat;
        btn.setAttribute("data-category", cat);
        btn.setAttribute("aria-pressed", cat === activeCategory ? "true" : "false");
        categoryContainer.appendChild(btn);
      }
    }

    function renderList() {
      var rawQuery = searchInput ? searchInput.value : "";
      var terms = normalizeText(rawQuery).split(/\s+/).filter(Boolean);

      var list = PRODUCTS.filter(function (item) {
        var catOk = activeCategory === "Todos" || item.category === activeCategory;
        var hay = normalizeText(item.name + " " + item.category + " " + item.detail);
        var textOk = terms.every(function (t) {
          return hay.indexOf(t) !== -1;
        });
        return catOk && textOk;
      });

      if (totalLabel) {
        totalLabel.textContent = list.length + " productos";
      }

      productContainer.innerHTML = "";

      if (list.length === 0) {
        var empty = document.createElement("p");
        empty.className = "empty-state";
        empty.textContent = "No encontramos productos con esa busqueda.";
        productContainer.appendChild(empty);
        return;
      }

      var frag = document.createDocumentFragment();
      for (var i = 0; i < list.length; i += 1) {
        frag.appendChild(buildCard(list[i]));
      }
      productContainer.appendChild(frag);
    }

    renderCategories();
    renderList();

    if (searchInput) {
      searchInput.addEventListener("input", renderList);
    }

    categoryContainer.addEventListener("click", function (ev) {
      var target = ev.target;
      var btn = target && target.closest ? target.closest("button[data-category]") : null;
      if (!btn) {
        return;
      }
      activeCategory = btn.getAttribute("data-category");
      renderCategories();
      renderList();
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", run);
  } else {
    run();
  }
})();
