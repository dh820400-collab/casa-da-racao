const menuToggle = document.querySelector("#menuToggle");
const mainNav = document.querySelector("#mainNav");

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

mainNav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Filtro simples do catálogo
const filterButtons = document.querySelectorAll(".filter");
const productCards = document.querySelectorAll(".product-card");

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    filterButtons.forEach(item => item.classList.remove("active"));
    button.classList.add("active");

    const category = button.dataset.category;
    productCards.forEach(card => {
      card.hidden = category !== "todos" && card.dataset.category !== category;
    });
  });
});

// Demonstração de seleção de produtos (não é um carrinho real)
const selectedProducts = [];
const cartStatus = document.querySelector("#cartStatus");

document.querySelectorAll(".add-button").forEach(button => {
  button.addEventListener("click", () => {
    selectedProducts.push(button.dataset.name);
    document.getElementbyid(`cart-count`).textContent = selectedProducts.length;
    cartStatus.textContent = `${selectedProducts.length} produto(s) selecionado(s): ${selectedProducts.join(", ")}.`;
  });
});
