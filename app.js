"use strict";

(function () {
  const CATEGORY_COLORS = {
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

  const PRODUCTS = [
    // Almacén
    {
      id: "arroz-largo-fino",
      name: "Arroz largo fino",
      category: "Almacén",
      detail: "Un básico para tus comidas.",
      emoji: "🍚",
      image: "https://images.openfoodfacts.net/images/products/779/004/900/1019/front_es.4.400.jpg"
    },
    {
      id: "fideos-spaghetti",
      name: "Fideos spaghetti",
      category: "Almacén",
      detail: "Clásicos para cualquier receta.",
      emoji: "🍝",
      image: "https://images.openfoodfacts.net/images/products/807/680/951/3731/front_es.4.400.jpg"
    },
    {
      id: "aceite-girasol",
      name: "Aceite de girasol",
      category: "Almacén",
      detail: "Un esencial de la cocina.",
      emoji: "🌻",
      image: "https://alberdisa.vteximg.com.br/arquivos/ids/179652/ACEITE.png?v=638602975804930000"
    },
    { id: "harina-00", name: "Harina 00", category: "Almacén", detail: "Para cocinar y preparar tus recetas.", emoji: "🌾" },
    {
      id: "harina-000",
      name: "Harina 000",
      category: "Almacén",
      detail: "Ideal para panes, pizzas y masas.",
      emoji: "🌾",
      image: "https://images.openfoodfacts.net/images/products/779/007/001/1056/front_es.4.400.jpg"
    },
    {
      id: "harina-0000",
      name: "Harina 0000",
      category: "Almacén",
      detail: "Para repostería y preparaciones suaves.",
      emoji: "🌾",
      image: "https://images.openfoodfacts.net/images/products/779/007/001/1063/front_es.4.400.jpg"
    },
    { id: "levadura", name: "Levadura seca", category: "Almacén", detail: "Para panes, pizzas y otras recetas.", emoji: "🍞" },
    { id: "azucar", name: "Azúcar", category: "Almacén", detail: "Para bebidas, postres y más.", emoji: "🧂" },
    { id: "lentejas", name: "Lentejas", category: "Almacén", detail: "Una opción rica para tus comidas.", emoji: "🫘" },
    { id: "pure-tomate", name: "Puré de tomate", category: "Almacén", detail: "Ideal para salsas y guisos.", emoji: "🍅" },
    { id: "sal-fina", name: "Sal fina", category: "Almacén", detail: "Un infaltable de la alacena.", emoji: "🧂" },

    // Desayuno y merienda
    { id: "dulce-de-leche", name: "Dulce de leche", category: "Desayuno y merienda", detail: "Para untar y compartir.", emoji: "🫙" },
    { id: "yerba-mate", name: "Yerba mate", category: "Desayuno y merienda", detail: "Para compartir en cualquier momento.", emoji: "🧉" },
    { id: "cafe-molido", name: "Café molido", category: "Desayuno y merienda", detail: "Una pausa para disfrutar.", emoji: "☕" },
    { id: "te-negro", name: "Té", category: "Desayuno y merienda", detail: "Una infusión para cualquier momento.", emoji: "🫖" },
    { id: "galletitas-dulces", name: "Galletitas dulces", category: "Desayuno y merienda", detail: "Para acompañar el mate o el café.", emoji: "🍪" },
    { id: "tostadas", name: "Tostadas", category: "Desayuno y merienda", detail: "Un clásico para el desayuno.", emoji: "🍞" },

    // Bebidas
    {
      id: "agua-mineral",
      name: "Agua mineral",
      category: "Bebidas",
      detail: "Consultá las opciones disponibles.",
      emoji: "💧",
      image: "https://acdn-us.mitiendanube.com/stores/006/038/294/products/agua-mineral-glaciar-sin-gas-500ml-pack-x-12un-9c409bd92e4a165ec717894042324813-1024-1024.webp"
    },
    { id: "gaseosa-cola", name: "Gaseosa cola", category: "Bebidas", detail: "Una opción para compartir.", emoji: "🥤" },
    { id: "jugo-naranja", name: "Jugo de naranja", category: "Bebidas", detail: "Para acompañar tus comidas.", emoji: "🍊" },
    { id: "soda", name: "Soda", category: "Bebidas", detail: "Ideal para la mesa de todos los días.", emoji: "🫧" },
    { id: "bebida-isotonica", name: "Bebida isotónica", category: "Bebidas", detail: "Consultá sabores disponibles.", emoji: "⚡" },
    { id: "leche-chocolatada", name: "Leche chocolatada", category: "Bebidas", detail: "Una opción rica para la merienda.", emoji: "🍫" },

    // Bebidas energéticas
    { id: "monster-original", name: "Monster Energy Original", category: "Bebidas energéticas", detail: "Sabor original.", emoji: "⚡" },
    { id: "monster-zero", name: "Monster Energy Zero Sugar", category: "Bebidas energéticas", detail: "Versión sin azúcar.", emoji: "⚡" },
    { id: "monster-ultra", name: "Monster Ultra", category: "Bebidas energéticas", detail: "Sabor Ultra, sin azúcar.", emoji: "⚡" },
    { id: "monster-mango-loco", name: "Monster Mango Loco", category: "Bebidas energéticas", detail: "Sabor mango.", emoji: "🥭" },
    { id: "monster-pipeline-punch", name: "Monster Pipeline Punch", category: "Bebidas energéticas", detail: "Sabor frutal.", emoji: "🍹" },
    { id: "monster-pacific-punch", name: "Monster Pacific Punch", category: "Bebidas energéticas", detail: "Sabor punch frutal.", emoji: "🍹" },
    { id: "monster-ultra-paradise", name: "Monster Ultra Paradise", category: "Bebidas energéticas", detail: "Sabor cítrico y frutal.", emoji: "🌿" },
    { id: "monster-ultra-watermelon", name: "Monster Ultra Watermelon", category: "Bebidas energéticas", detail: "Sabor sandía.", emoji: "🍉" },
    { id: "monster-ultra-violet", name: "Monster Ultra Violet", category: "Bebidas energéticas", detail: "Sabor frutal.", emoji: "🍇" },
    { id: "monster-fiesta-mango", name: "Monster Ultra Fiesta Mango", category: "Bebidas energéticas", detail: "Sabor mango, sin azúcar.", emoji: "🥭" },
    { id: "monster-peachy-keen", name: "Monster Ultra Peachy Keen", category: "Bebidas energéticas", detail: "Sabor durazno.", emoji: "🍑" },
    { id: "monster-ultra-rosa", name: "Monster Ultra Rosa", category: "Bebidas energéticas", detail: "Sabor frutal, sin azúcar.", emoji: "🌸" },
    { id: "monster-ultra-gold", name: "Monster Ultra Gold", category: "Bebidas energéticas", detail: "Sabor tropical.", emoji: "🍍" },
    { id: "monster-ultra-sunrise", name: "Monster Ultra Sunrise", category: "Bebidas energéticas", detail: "Sabor cítrico.", emoji: "🍊" },
    { id: "monster-strawberry-dreams", name: "Monster Ultra Strawberry Dreams", category: "Bebidas energéticas", detail: "Sabor frutilla.", emoji: "🍓" },
    { id: "monster-khaotic", name: "Monster Khaotic", category: "Bebidas energéticas", detail: "Sabor frutal.", emoji: "⚡" },
    { id: "monster-ultra-blue", name: "Monster Ultra Blue", category: "Bebidas energéticas", detail: "Sabor frutal, sin azúcar.", emoji: "⚡" },
    { id: "monster-ultra-red", name: "Monster Ultra Red", category: "Bebidas energéticas", detail: "Sabor frutal, sin azúcar.", emoji: "⚡" },
    { id: "monster-ultra-black", name: "Monster Ultra Black", category: "Bebidas energéticas", detail: "Sabor cereza, sin azúcar.", emoji: "🍒" },
    { id: "monster-lewis-hamilton", name: "Monster Lewis Hamilton", category: "Bebidas energéticas", detail: "Edición Lewis Hamilton.", emoji: "⚡" },
    { id: "monster-rehab-peach-tea", name: "Monster Rehab Peach Tea", category: "Bebidas energéticas", detail: "Té sabor durazno.", emoji: "🍑" },

    // Bebidas en polvo
    { id: "tang-limon", name: "Tang en polvo sabor limón", category: "Bebidas en polvo", detail: "Preparado para bebida sabor limón.", emoji: "🍋" },

    // Lácteos y frescos
    { id: "leche-entera", name: "Leche entera", category: "Lácteos y frescos", detail: "Consultá marcas y presentaciones.", emoji: "🥛" },
    { id: "yogur-bebible", name: "Yogur bebible", category: "Lácteos y frescos", detail: "Consultá los sabores disponibles.", emoji: "🥛" },
    { id: "queso-cremoso", name: "Queso cremoso", category: "Lácteos y frescos", detail: "Para tus comidas y picadas.", emoji: "🧀" },
    {
      id: "manteca",
      name: "Manteca",
      category: "Lácteos y frescos",
      detail: "Para cocinar o acompañar tus tostadas.",
      emoji: "🧈",
      image: "https://images.openfoodfacts.net/images/products/841/029/713/2209/front_en.79.400.jpg"
    },
    { id: "queso-rallado", name: "Queso rallado", category: "Lácteos y frescos", detail: "Un toque para pastas y comidas.", emoji: "🧀" },
    { id: "huevos", name: "Huevos", category: "Lácteos y frescos", detail: "Un ingrediente para muchas recetas.", emoji: "🥚" },

    // Verduras
    { id: "tomate", name: "Tomate", category: "Verduras", detail: "Verdura fresca para tus comidas.", emoji: "🍅" },
    { id: "papa", name: "Papa", category: "Verduras", detail: "Un básico para cocinar.", emoji: "🥔" },
    { id: "cebolla", name: "Cebolla", category: "Verduras", detail: "Para sumar sabor a tus recetas.", emoji: "🧅" },
    { id: "zanahoria", name: "Zanahoria", category: "Verduras", detail: "Fresca y versátil para tus comidas.", emoji: "🥕" },
    { id: "lechuga", name: "Lechuga", category: "Verduras", detail: "Ideal para ensaladas.", emoji: "🥬" },
    { id: "morron", name: "Morrón", category: "Verduras", detail: "Consultá colores disponibles.", emoji: "🫑" },
    { id: "zapallo", name: "Zapallo", category: "Verduras", detail: "Para sopas, purés y guisos.", emoji: "🎃" },
    { id: "ajo", name: "Ajo", category: "Verduras", detail: "Un toque de sabor para cocinar.", emoji: "🧄" },
    { id: "pepino", name: "Pepino", category: "Verduras", detail: "Fresco para ensaladas.", emoji: "🥒" },
    { id: "berenjena", name: "Berenjena", category: "Verduras", detail: "Para preparar distintas comidas.", emoji: "🍆" },
    { id: "acelga", name: "Acelga", category: "Verduras", detail: "Una opción para tartas y salteados.", emoji: "🥬" },
    { id: "espinaca", name: "Espinaca", category: "Verduras", detail: "Para ensaladas y preparaciones.", emoji: "🥬" },
    { id: "zucchini", name: "Zucchini", category: "Verduras", detail: "Versátil para cocinar.", emoji: "🥒" },
    {
      id: "brocoli",
      name: "Brócoli",
      category: "Verduras",
      detail: "Para acompañar tus comidas.",
      emoji: "🥦",
      image: "https://images.openfoodfacts.net/images/products/000/002/409/8977/front_es.5.400.jpg"
    },
    { id: "batata", name: "Batata", category: "Verduras", detail: "Para preparar al horno o en puré.", emoji: "🍠" },

    // Comidas rápidas
    { id: "ramen-jamon-queso", name: "Ramen Arcor jamón y queso", category: "Comidas rápidas", detail: "Sopa instantánea sabor jamón y queso.", emoji: "🍜" },
    { id: "ramen-pollo", name: "Ramen sabor pollo", category: "Comidas rápidas", detail: "Sopa instantánea sabor pollo.", emoji: "🍜" },
    { id: "ramen-carne", name: "Ramen sabor carne", category: "Comidas rápidas", detail: "Sopa instantánea sabor carne.", emoji: "🍜" },
    { id: "ramen-verduras", name: "Ramen sabor verduras", category: "Comidas rápidas", detail: "Sopa instantánea sabor verduras.", emoji: "🍜" },
    { id: "ramen-picante", name: "Ramen picante", category: "Comidas rápidas", detail: "Sopa instantánea con sabor picante.", emoji: "🍜" },

    // Limpieza
    { id: "detergente", name: "Detergente", category: "Limpieza", detail: "Para la limpieza de tu cocina.", emoji: "🧴" },
    { id: "jabon-ropa", name: "Jabón para ropa", category: "Limpieza", detail: "Consultá las presentaciones disponibles.", emoji: "🧼" },
    { id: "lavandina", name: "Lavandina", category: "Limpieza", detail: "Un producto esencial para el hogar.", emoji: "🧴" },
    { id: "limpiador-pisos", name: "Limpiador de pisos", category: "Limpieza", detail: "Para mantener tus ambientes limpios.", emoji: "🧹" },
    { id: "suavizante", name: "Suavizante", category: "Limpieza", detail: "Para el cuidado de la ropa.", emoji: "🫧" },
    { id: "esponja-cocina", name: "Esponja de cocina", category: "Limpieza", detail: "Para lavar tus utensilios.", emoji: "🧽" },

    // Higiene personal
    { id: "shampoo", name: "Shampoo", category: "Higiene personal", detail: "Consultá marcas y variedades.", emoji: "🧴" },
    { id: "acondicionador", name: "Acondicionador", category: "Higiene personal", detail: "Para completar tu rutina de cuidado.", emoji: "🧴" },
    { id: "jabon-tocador", name: "Jabón de tocador", category: "Higiene personal", detail: "Para el cuidado diario.", emoji: "🧼" },
    { id: "pasta-dental", name: "Pasta dental", category: "Higiene personal", detail: "Un esencial de higiene personal.", emoji: "🪥" },
    { id: "papel-higienico", name: "Papel higiénico", category: "Higiene personal", detail: "Consultá las presentaciones.", emoji: "🧻" },
    { id: "desodorante", name: "Desodorante", category: "Higiene personal", detail: "Consultá las opciones disponibles.", emoji: "🧴" },

    // Golosinas y snacks
    { id: "papas-fritas", name: "Papas fritas", category: "Golosinas y snacks", detail: "Un snack para compartir.", emoji: "🍟" },
    { id: "alfajor", name: "Alfajor", category: "Golosinas y snacks", detail: "Un clásico para darse un gusto.", emoji: "🍫" },
    { id: "beldent-chicles", name: "Chicles Beldent", category: "Golosinas y snacks", detail: "Chicles para llevar con vos.", emoji: "🍬" },
    { id: "chocolate-arcor", name: "Chocolate Arcor", category: "Golosinas y snacks", detail: "Un chocolate para disfrutar.", emoji: "🍫" },
    { id: "chocolate", name: "Chocolate", category: "Golosinas y snacks", detail: "Para disfrutar en cualquier momento.", emoji: "🍫" },
    { id: "caramelos", name: "Caramelos", category: "Golosinas y snacks", detail: "Consultá variedades disponibles.", emoji: "🍬" },
    { id: "mani-salado", name: "Maní salado", category: "Golosinas y snacks", detail: "Para la picada o un snack.", emoji: "🥜" },
    { id: "bizcochos", name: "Bizcochos", category: "Golosinas y snacks", detail: "Para acompañar unos mates.", emoji: "🥐" },

    // Enlatados y conservas
    { id: "atun-lata", name: "Atún en lata", category: "Enlatados y conservas", detail: "Práctico para ensaladas y comidas.", emoji: "🐟" },
    { id: "choclo-lata", name: "Choclo en lata", category: "Enlatados y conservas", detail: "Para ensaladas, tartas y guarniciones.", emoji: "🌽" },
    { id: "arvejas-lata", name: "Arvejas en lata", category: "Enlatados y conservas", detail: "Un acompañamiento fácil y rico.", emoji: "🫛" },
    { id: "duraznos-almibar", name: "Duraznos en almíbar", category: "Enlatados y conservas", detail: "Para postres y meriendas.", emoji: "🍑" }
  ];

  function normalizeText(value) {
    return String(value || "")
      .toLocaleLowerCase("es")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  function initCatalog() {
    const searchInput = document.querySelector("#search");
    const categoryContainer = document.querySelector("#categories");
    const productContainer = document.querySelector("#products");
    const totalLabel = document.querySelector("#total");

    if (!categoryContainer || !productContainer) {
      console.error("No se encontraron #categories o #products en el HTML.");
      return;
    }

    const CATEGORIES = ["Todos", ...new Set(PRODUCTS.map(item => item.category))];
    let activeCategory = "Todos";

    function activateFallback(container, placeholder) {
      container.classList.remove("has-image");
      placeholder.hidden = false;
      placeholder.classList.add("image-fallback");
      const note = placeholder.querySelector(".placeholder-note");
      if (note) {
        note.textContent = "Imagen ilustrativa";
      }
    }

    function createProductCard(product) {
      const card = document.createElement("article");
      card.className = "product-card";
      card.dataset.productId = product.id;

      const imageBox = document.createElement("div");
      imageBox.className = "product-image";

      const placeholder = document.createElement("span");
      placeholder.className = "image-placeholder";
      placeholder.style.setProperty("--pack-color", CATEGORY_COLORS[product.category] || "#d9d9d9");

      const emojiEl = document.createElement("span");
      emojiEl.className = "placeholder-emoji";
      emojiEl.textContent = product.emoji;

      const captionEl = document.createElement("span");
      captionEl.className = "placeholder-caption";
      captionEl.textContent = product.name;

      const noteEl = document.createElement("span");
      noteEl.className = "placeholder-note";
      noteEl.textContent = product.image ? "Cargando..." : "Imagen ilustrativa";

      placeholder.append(emojiEl, captionEl, noteEl);

      const imageEl = document.createElement("img");
      imageEl.className = "product-photo";
      imageEl.alt = `Foto de referencia de ${product.name}`;
      imageEl.loading = "lazy";

      const badgeEl = document.createElement("span");
      badgeEl.className = "product-category";
      badgeEl.textContent = product.category;

      imageBox.append(placeholder, imageEl, badgeEl);

      if (product.image) {
        imageEl.addEventListener("load", () => {
          imageBox.classList.add("has-image");
          placeholder.hidden = true;
        });
        imageEl.addEventListener("error", () => {
          activateFallback(imageBox, placeholder);
        });
        imageEl.src = product.image;
      } else {
        activateFallback(imageBox, placeholder);
      }

      const infoBox = document.createElement("div");
      infoBox.className = "product-info";

      const brandEl = document.createElement("p");
      brandEl.className = "product-brand";
      brandEl.textContent = product.category.toLocaleUpperCase("es");

      const titleEl = document.createElement("h3");
      titleEl.textContent = product.name;

      const detailEl = document.createElement("p");
      detailEl.className = "product-detail";
      detailEl.textContent = product.detail;

      const footerEl = document.createElement("div");
      footerEl.className = "product-footer";

      const priceEl = document.createElement("span");
      priceEl.textContent = "Precio: consultar";

      const linkEl = document.createElement("a");
      linkEl.href = "#contacto";
      linkEl.textContent = "Consultar";

      footerEl.append(priceEl, linkEl);
      infoBox.append(brandEl, titleEl, detailEl, footerEl);
      card.append(imageBox, infoBox);

      return card;
    }

    function renderCategoryButtons() {
      categoryContainer.replaceChildren();
      CATEGORIES.forEach(category => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "category-button";
        button.textContent = category;
        button.dataset.category = category;
        button.setAttribute("aria-pressed", String(category === activeCategory));
        categoryContainer.appendChild(button);
      });
    }

    function renderProducts() {
      const queryText = searchInput ? searchInput.value.trim() : "";
      const terms = normalizeText(queryText).split(/\s+/).filter(Boolean);

      const filtered = PRODUCTS.filter(product => {
        const matchesCategory = activeCategory === "Todos" || product.category === activeCategory;
        const searchable = normalizeText(`${product.name} ${product.category} ${product.detail}`);
        const matchesTerms = terms.every(term => searchable.includes(term));
        return matchesCategory && matchesTerms;
      });

      if (totalLabel) {
        totalLabel.textContent = `${filtered.length} productos`;
      }

      productContainer.replaceChildren();

      if (filtered.length === 0) {
        const emptyEl = document.createElement("p");
        emptyEl.className = "empty-state";
        emptyEl.textContent = "No encontramos productos con esa búsqueda.";
        productContainer.appendChild(emptyEl);
        return;
      }

      const fragment = document.createDocumentFragment();
      filtered.forEach(product => {
        fragment.appendChild(createProductCard(product));
      });
      productContainer.appendChild(fragment);
    }

    renderCategoryButtons();
    renderProducts();

    if (searchInput) {
      searchInput.addEventListener("input", renderProducts);
    }

    categoryContainer.addEventListener("click", event => {
      const button = event.target.closest("button[data-category]");
      if (!button) return;

      activeCategory = button.dataset.category;
      categoryContainer.querySelectorAll("button[data-category]").forEach(btn => {
        btn.setAttribute("aria-pressed", String(btn.dataset.category === activeCategory));
      });
      renderProducts();
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initCatalog);
  } else {
    initCatalog();
  }
})();
