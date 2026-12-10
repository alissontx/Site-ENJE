const agendaScriptUrl = document.currentScript.src;
const eventGrid = document.querySelector("#event-grid");
const searchInput = document.querySelector("#event-search");
const categoryFilter = document.querySelector("#category-filter");
const emptyMessage = document.querySelector("#empty-message");
const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#main-navigation");

let events = [];

function normalizeText(value) {
  return String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("pt-PT");
}

function createEventCard(event) {
  const article = document.createElement("article");
  article.className = "event-card";

  const topLine = document.createElement("div");
  topLine.className = "event-topline";

  const category = document.createElement("span");
  category.className = "event-category";
  category.textContent = event.categoria;

  const status = document.createElement("span");
  status.className = "event-status";
  status.textContent = event.estado;

  topLine.append(category, status);

  const title = document.createElement("h3");
  title.textContent = event.titulo;

  const date = document.createElement("p");
  date.className = "event-date";
  date.textContent = event.dataTexto || "Data a confirmar";

  const description = document.createElement("p");
  description.className = "event-description";
  description.textContent = event.descricao;

  const meta = document.createElement("div");
  meta.className = "event-meta";

  const location = document.createElement("p");
  location.textContent = `Local: ${event.local || "A confirmar"}`;

  const organizer = document.createElement("p");
  organizer.textContent = `Organização: ${event.organizador || "A confirmar"}`;

  meta.append(location, organizer);
  article.append(topLine, title, date, description, meta);

  const eventLinks = Array.isArray(event.links) && event.links.length
    ? event.links
    : event.url ? [{ texto: event.urlTexto || "Saber mais", url: event.url }] : [];

  if (eventLinks.length) {
    const linksContainer = document.createElement("div");
    linksContainer.className = "event-links";

    eventLinks.forEach((eventLink) => {
      const link = document.createElement("a");
      link.className = "event-link";
      link.href = eventLink.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = eventLink.texto || "Saber mais";
      linksContainer.append(link);
    });

    article.append(linksContainer);
  }

  return article;
}

function renderEvents() {
  const searchTerm = normalizeText(searchInput.value.trim());
  const selectedCategory = categoryFilter.value;

  const filteredEvents = events.filter((event) => {
    const searchableContent = normalizeText([
      event.titulo,
      event.dataTexto,
      event.local,
      event.organizador,
      event.categoria,
      event.descricao,
      event.estado
    ].join(" "));

    const matchesSearch = searchableContent.includes(searchTerm);
    const matchesCategory = selectedCategory === "all" || event.categoria === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  eventGrid.replaceChildren(...filteredEvents.map(createEventCard));
  emptyMessage.hidden = filteredEvents.length > 0;
}

async function loadEvents() {
  try {
    const dataUrl = new URL("../dados/eventos.json", agendaScriptUrl);
    const response = await fetch(dataUrl, { cache: "no-cache" });

    if (!response.ok) {
      throw new Error(`Pedido dos eventos falhou (${response.status}).`);
    }

    const data = await response.json();

    if (!Array.isArray(data)) {
      throw new Error("O ficheiro de eventos não contém uma lista válida.");
    }

    events = data.filter((event) => event && typeof event === "object")
      .map((event) => ({
        ...event,
        categoria: event.categoria === "Encontro" ? "Encontros" : event.categoria
      }));

    eventGrid.setAttribute("aria-busy", "false");
    renderEvents();
  } catch (error) {
    eventGrid.setAttribute("aria-busy", "false");
    emptyMessage.hidden = true;
    const message = document.createElement("p");
    message.className = "loading-message";
    message.textContent = "Não foi possível carregar os eventos. Verifique se o ficheiro agenda-jovem/dados/eventos.json foi publicado no GitHub Pages.";
    eventGrid.replaceChildren(message);
    console.error("Erro ao carregar a Agenda Jovem:", error);
  }
}

searchInput.addEventListener("input", renderEvents);
categoryFilter.addEventListener("change", renderEvents);

document.querySelectorAll("[data-category-link]").forEach((link) => {
  link.addEventListener("click", () => {
    categoryFilter.value = link.dataset.categoryLink;
    renderEvents();
  });
});

menuToggle.addEventListener("click", () => {
  const isOpen = navigation.classList.toggle("is-open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "Fechar" : "Menu";
});

navigation.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navigation.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "Menu";
  });
});

loadEvents();
