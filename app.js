const menuToggle = document.querySelector(".mobile-menu-toggle");
const navigation = document.querySelector(".primary-navigation");
const categoryToggle = document.querySelector(".nav-dropdown-toggle");
const categoryMenu = document.querySelector("#category-menu");
const searchToggle = document.querySelector(".search-toggle");
const searchPanel = document.querySelector("#search-panel");
const searchInput = document.querySelector("#site-search");
const productCards = [...document.querySelectorAll(".product-card")];
const emptySearch = document.querySelector("#empty-search");
const cartCount = document.querySelector(".cart-count");
const toast = document.querySelector("#toast");
let cartItems = 0;
let toastTimeout;

function showToast(message) {
  toast.textContent = message;
  toast.hidden = false;
  window.clearTimeout(toastTimeout);
  toastTimeout = window.setTimeout(() => {
    toast.hidden = true;
  }, 3600);
}

function closeNavigation() {
  navigation.classList.remove("is-open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open menu");
}

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Open menu" : "Close menu");
  navigation.classList.toggle("is-open", !isOpen);
});

navigation.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeNavigation);
});

categoryToggle.addEventListener("click", () => {
  const isOpen = categoryToggle.getAttribute("aria-expanded") === "true";
  categoryToggle.setAttribute("aria-expanded", String(!isOpen));
  categoryMenu.hidden = isOpen;
});

categoryMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    categoryToggle.setAttribute("aria-expanded", "false");
    categoryMenu.hidden = true;
    closeNavigation();
  });
});

function closeSearch() {
  searchPanel.hidden = true;
  searchToggle.setAttribute("aria-expanded", "false");
}

searchToggle.addEventListener("click", () => {
  const isOpen = searchToggle.getAttribute("aria-expanded") === "true";
  searchToggle.setAttribute("aria-expanded", String(!isOpen));
  searchPanel.hidden = isOpen;
  if (!isOpen) {
    searchInput.focus();
  }
});

document.querySelector(".search-close").addEventListener("click", closeSearch);

searchInput.addEventListener("input", () => {
  const query = searchInput.value.trim().toLocaleLowerCase();
  let visibleCount = 0;

  productCards.forEach((card) => {
    const matches = !query || `${card.dataset.product} ${card.textContent}`.toLocaleLowerCase().includes(query);
    card.hidden = !matches;
    if (matches) visibleCount += 1;
  });

  emptySearch.hidden = visibleCount > 0;
});

document.querySelectorAll("[data-scroll]").forEach((button) => {
  button.addEventListener("click", () => {
    const track = document.getElementById(button.dataset.scroll);
    const direction = Number(button.dataset.direction);
    const firstCard = track.querySelector(".product-card");
    const amount = firstCard ? firstCard.getBoundingClientRect().width + 18 : track.clientWidth * 0.8;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollBy({ left: amount * direction, behavior: reduceMotion ? "auto" : "smooth" });
  });
});

document.querySelectorAll("[data-add-to-cart]").forEach((button) => {
  button.addEventListener("click", () => {
    cartItems += 1;
    cartCount.textContent = String(cartItems);
    cartCount.setAttribute("aria-label", `${cartItems} sample ${cartItems === 1 ? "item" : "items"} in bag`);
    showToast(`${button.dataset.addToCart} added to your demo bag. No checkout is connected.`);
  });
});

document.querySelector(".cart-toggle").addEventListener("click", () => {
  const message = cartItems
    ? `Your demo bag has ${cartItems} sample ${cartItems === 1 ? "item" : "items"}. No checkout is connected.`
    : "This preview does not create a live shopping bag.";
  showToast(message);
});

const collectionContent = {
  school: {
    title: "Ready for a fresh start.",
    description: "Build a useful routine with learning materials, stationery and everyday carry essentials.",
    items: ["Books for learning", "Notebooks and writing tools", "Bags and everyday accessories"],
    image: "img/hero-workspace.jpg",
    alt: "Notebook, ruler and pen on a wooden desk"
  },
  workspace: {
    title: "A desk you want to return to.",
    description: "Bring books, note-taking tools and small everyday details into one considered workspace.",
    items: ["A good book within reach", "A journal for notes and plans", "Timepieces and desk essentials"],
    image: "img/notebook-writing.jpg",
    alt: "Writing in a notebook at a desk"
  },
  lifestyle: {
    title: "Make the everyday your own.",
    description: "A mix of useful accessories and thoughtful details for home and wherever the day takes you.",
    items: ["Everyday bags and accessories", "Clocks for home spaces", "Comfortable daily essentials"],
    image: "img/backpack.jpg",
    alt: "A canvas backpack beside a vehicle"
  }
};

const collectionTabs = [...document.querySelectorAll(".collection-tab")];
const collectionPanel = document.querySelector("#collection-panel");

function selectCollection(tab) {
  const collection = collectionContent[tab.dataset.collection];
  if (!collection) return;

  collectionTabs.forEach((item) => {
    const isActive = item === tab;
    item.classList.toggle("is-active", isActive);
    item.setAttribute("aria-selected", String(isActive));
    item.tabIndex = isActive ? 0 : -1;
  });

  collectionPanel.setAttribute("aria-labelledby", tab.id);
  collectionPanel.querySelector(".collection-copy h3").textContent = collection.title;
  collectionPanel.querySelector(".collection-copy > p:not(.eyebrow)").textContent = collection.description;
  collectionPanel.querySelectorAll(".collection-list li").forEach((item, index) => {
    item.textContent = collection.items[index];
  });
  const image = collectionPanel.querySelector(".collection-photo img");
  image.src = collection.image;
  image.alt = collection.alt;
}

collectionTabs.forEach((tab, index) => {
  tab.addEventListener("click", () => selectCollection(tab));
  tab.addEventListener("keydown", (event) => {
    let nextIndex;
    if (event.key === "ArrowRight") nextIndex = (index + 1) % collectionTabs.length;
    if (event.key === "ArrowLeft") nextIndex = (index - 1 + collectionTabs.length) % collectionTabs.length;
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = collectionTabs.length - 1;
    if (nextIndex !== undefined) {
      event.preventDefault();
      collectionTabs[nextIndex].focus();
      selectCollection(collectionTabs[nextIndex]);
    }
  });
});

const faqSearch = document.querySelector("#faq-search");
const faqItems = [...document.querySelectorAll(".faq-item")];
const faqEmpty = document.querySelector("#faq-empty");

faqSearch.addEventListener("input", () => {
  const query = faqSearch.value.trim().toLocaleLowerCase();
  let visibleCount = 0;

  faqItems.forEach((item) => {
    const matches = !query || `${item.dataset.faq} ${item.textContent}`.toLocaleLowerCase().includes(query);
    item.hidden = !matches;
    if (matches) visibleCount += 1;
  });

  faqEmpty.hidden = visibleCount > 0;
});

document.querySelector("#newsletter-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const message = document.querySelector("#newsletter-message");
  message.textContent = "This is a preview form; your email has not been stored or submitted.";
});

document.querySelector("#current-year").textContent = String(new Date().getFullYear());

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeSearch();
    categoryMenu.hidden = true;
    categoryToggle.setAttribute("aria-expanded", "false");
    closeNavigation();
  }
});
