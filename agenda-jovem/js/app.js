(() => {
  const eventGrid = document.querySelector("#event-grid");
  const searchInput = document.querySelector("#event-search");
  const categoryFilter = document.querySelector("#category-filter");
  const emptyMessage = document.querySelector("#empty-message");
  const menuToggle = document.querySelector(".menu-toggle");
  const navigation = document.querySelector("#main-navigation");

  const agendaData = window.AGENDA_DADOS || {};
  const events = [
    ...(Array.isArray(agendaData.encontros) ? agendaData.encontros : []),
    ...(Array.isArray(agendaData.convites) ? agendaData.convites : [])
  ];

  function normalizeText(value) {
    return String(value || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLocaleLowerCase("pt-PT");
  }

  function createTextElement(tagName, className, text) {
    const element = document.createElement(tagName);
    element.className = className;
    element.textContent = text;
    return element;
  }

  function createEventCard(event) {
    const article = document.createElement("article");
    article.className = "event-card";

    const topLine = document.createElement("div");
    topLine.className = "event-topline";
    topLine.append(
      createTextElement("span", "event-category", event.categoria),
      createTextElement("span", "event-status", event.estado || "Informação")
    );

    article.append(
      topLine,
      createTextElement("h3", "", event.titulo),
      createTextElement("p", "event-date", event.dataTexto || "Data a confirmar")
    );

    if (event.tipo) {
      article.append(createTextElement("p", "event-type", event.tipo));
    }

    article.append(createTextElement("p", "event-description", event.descricao || ""));

    const meta = document.createElement("div");
    meta.className = "event-meta";
    meta.append(
      createTextElement("p", "", `Local: ${event.local || "A confirmar"}`),
      createTextElement("p", "", `Organização: ${event.organizador || "A confirmar"}`)
    );
    article.append(meta);

    const eventLinks = Array.isArray(event.links) && event.links.length
      ? event.links
      : event.url ? [{ texto: event.urlTexto || "Saber mais", url: event.url }] : [];

    const linksContainer = document.createElement("div");
    linksContainer.className = "event-links";

    eventLinks.forEach((eventLink) => {
      if (!eventLink || !eventLink.url) return;

      const link = document.createElement("a");
      link.className = "event-link";
      link.href = eventLink.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = eventLink.texto || "Saber mais";
      linksContainer.append(link);
    });

    if (linksContainer.childElementCount) article.append(linksContainer);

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
        event.tipo,
        event.descricao,
        event.estado
      ].join(" "));

      return searchableContent.includes(searchTerm)
        && (selectedCategory === "all" || event.categoria === selectedCategory);
    });

    eventGrid.replaceChildren(...filteredEvents.map(createEventCard));
    emptyMessage.hidden = filteredEvents.length > 0;
    eventGrid.setAttribute("aria-busy", "false");
  }

  function setupNavigation() {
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
  }

  searchInput.addEventListener("input", renderEvents);
  categoryFilter.addEventListener("change", renderEvents);

  document.querySelectorAll("[data-category-link]").forEach((link) => {
    link.addEventListener("click", () => {
      categoryFilter.value = link.dataset.categoryLink;
      renderEvents();
    });
  });

  setupNavigation();

  if (events.length) {
    renderEvents();
  } else {
    eventGrid.setAttribute("aria-busy", "false");
    eventGrid.replaceChildren(createTextElement(
      "p",
      "loading-message",
      "Ainda não há conteúdos publicados nesta área."
    ));
  }
})();
