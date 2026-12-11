// 1. En loadProductImage: si viene de product.imageUrl directa, aceptarla al cargar sin exigir fondo blanco puro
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
