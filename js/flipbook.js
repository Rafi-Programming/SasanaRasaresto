// Replace the placeholder names, descriptions, categories, and prices with the verified menu.
const menuItems = [
  { category: "MENU CATEGORY", name: "Menu item name", description: "Add a short description when the menu is confirmed.", price: "Price to be confirmed", image: "https://images.unsplash.com/photo-1791269003813-714ce9e47d29?auto=format&fit=crop&w=1100&q=90", alt: "Indonesian-style rice and side dishes on a banana leaf" },
  { category: "MENU CATEGORY", name: "Menu item name", description: "Add a short description when the menu is confirmed.", price: "Price to be confirmed", image: "https://images.unsplash.com/photo-1709201761899-7b36ce377f86?auto=format&fit=crop&w=1100&q=90", alt: "Indonesian dishes served on a wooden table" },
  { category: "MENU CATEGORY", name: "Menu item name", description: "Add a short description when the menu is confirmed.", price: "Price to be confirmed", image: "https://images.unsplash.com/photo-1791269003813-714ce9e47d29?auto=format&fit=crop&w=1100&q=90", alt: "Traditional food presented on a banana leaf" },
  { category: "MENU CATEGORY", name: "Menu item name", description: "Add a short description when the menu is confirmed.", price: "Price to be confirmed", image: "https://images.unsplash.com/photo-1709201761899-7b36ce377f86?auto=format&fit=crop&w=1100&q=90", alt: "Traditional meal on a dining table" }
];

const book = document.querySelector(".book");
const dotContainer = document.querySelector(".page-dots");
if (book && dotContainer) {
  let active = 0;
  const photo = document.querySelector("#dish-image");
  function showPage(index, direction = "next") {
    active = (index + menuItems.length) % menuItems.length;
    const item = menuItems[active];
    book.classList.remove("turn", "turn-back");
    void book.offsetWidth;
    book.classList.add(direction === "previous" ? "turn-back" : "turn");
    photo.src = item.image;
    photo.alt = item.alt;
    document.querySelector("#dish-category").textContent = item.category;
    document.querySelector("#dish-name").textContent = item.name;
    document.querySelector("#dish-description").textContent = item.description;
    document.querySelector("#dish-price").textContent = item.price;
    dotContainer.querySelectorAll("button").forEach((dot, i) => {
      dot.classList.toggle("active", i === active);
      dot.setAttribute("aria-current", i === active ? "page" : "false");
    });
  }
  menuItems.forEach((_, i) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "page-dot";
    dot.setAttribute("aria-label", `Show menu page ${i + 1}`);
    dot.addEventListener("click", () => showPage(i, i < active ? "previous" : "next"));
    dotContainer.append(dot);
  });
  document.querySelectorAll("#book-next, .book-arrow.next").forEach(button => button.addEventListener("click", () => showPage(active + 1)));
  document.querySelectorAll("#book-prev, .book-arrow.prev").forEach(button => button.addEventListener("click", () => showPage(active - 1, "previous")));
  showPage(0);
}
