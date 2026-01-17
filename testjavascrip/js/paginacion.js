let currentPage = 1;
const PAGE_SIZE = 6;
let lastFilteredProducts = []; // para recordar el resultado con filtros

function renderProductsPage(products, page = 1) {
  const start = (page - 1) * PAGE_SIZE;
  const end = start + PAGE_SIZE;
  const slice = products.slice(start, end);

  productsContainer.innerHTML = "";
  slice.forEach((p) => productsContainer.appendChild(createProductCard(p)));

  renderPaginationControls(products.length, page);
}

function renderPaginationControls(totalItems, page) {
  const totalPages = Math.ceil(totalItems / PAGE_SIZE) || 1;
  let pagination = document.getElementById("pagination");
  if (!pagination) {
    pagination = document.createElement("div");
    pagination.id = "pagination";
    pagination.className = "pagination";
    productsContainer.parentElement.appendChild(pagination);
  }

  pagination.innerHTML = `
    <button id="prev-page" ${page <= 1 ? "disabled" : ""}>Anterior</button>
    <span>Página ${page} de ${totalPages}</span>
    <button id="next-page" ${
      page >= totalPages ? "disabled" : ""
    }>Siguiente</button>
  `;

  document.getElementById("prev-page").onclick = () => {
    if (currentPage > 1) {
      currentPage--;
      renderProductsPage(lastFilteredProducts, currentPage);
    }
  };
  document.getElementById("next-page").onclick = () => {
    if (page < totalPages) {
      currentPage++;
      renderProductsPage(lastFilteredProducts, currentPage);
    }
  };
}