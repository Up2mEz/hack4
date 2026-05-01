const monthNames = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const form = document.getElementById("planner-form");
const destinationSelect = document.getElementById("destination");
const monthSelect = document.getElementById("month");
const styleSelect = document.getElementById("style");
const originInput = document.getElementById("origin");
const budgetSelect = document.getElementById("budget");
const cityGrid = document.getElementById("city-grid");
const resultSection = document.getElementById("result");
const resultGrid = document.getElementById("result-grid");
const loadingIndicator = document.getElementById("loading-indicator");
const submitButton = document.getElementById("submit-button");
const promptButtons = Array.from(document.querySelectorAll(".prompt-chip"));
const formStatus = document.getElementById("form-status");
const plannerPanel = document.getElementById("planner-panel");

let destinationCatalog = [];
let isCatalogReady = false;

function clearElement(element) {
  while (element.firstChild) {
    element.removeChild(element.firstChild);
  }
}

function createElement(tagName, className, text) {
  const element = document.createElement(tagName);
  if (className) {
    element.className = className;
  }
  if (text !== undefined) {
    element.textContent = text;
  }
  return element;
}

function createMetricPill(text) {
  return createElement("span", "metric-pill", text);
}

function createCard(title, wide = false) {
  const card = createElement("article", wide ? "result-card wide" : "result-card");
  card.appendChild(createElement("h3", "", title));
  return card;
}

function createList(items, valueGetter) {
  const list = createElement("ul", "activity-list");
  items.forEach((item) => {
    const listItem = createElement("li");
    const strong = createElement("span", "list-strong", valueGetter(item).title);
    const detail = document.createTextNode(valueGetter(item).detail);
    listItem.appendChild(strong);
    listItem.appendChild(detail);
    list.appendChild(listItem);
  });
  return list;
}

function createTransportList(items) {
  const list = createElement("ul", "transport-list");
  items.forEach((item) => {
    const listItem = createElement("li");
    listItem.appendChild(createElement("span", "list-strong", item.mode));
    listItem.appendChild(document.createTextNode(item.detail));
    list.appendChild(listItem);
  });
  return list;
}

function createItineraryList(items) {
  const list = createElement("ul", "itinerary-list");
  items.forEach((item) => {
    const listItem = createElement("li");
    listItem.appendChild(createElement("span", "list-strong", item.slot));
    listItem.appendChild(document.createTextNode(item.plan));
    list.appendChild(listItem);
  });
  return list;
}

function appendMetricRow(parent, values) {
  const row = createElement("div", "metric-row");
  values.forEach((value) => row.appendChild(createMetricPill(value)));
  parent.appendChild(row);
}

function setCatalogInteractivity(ready) {
  isCatalogReady = ready;
  submitButton.disabled = !ready;
  promptButtons.forEach((button) => {
    button.disabled = !ready;
  });
}

function setBusyState(isBusy) {
  loadingIndicator.classList.toggle("hidden", !isBusy);
  submitButton.disabled = isBusy || !isCatalogReady;
  submitButton.textContent = isBusy ? "Checking..." : "Check crowd level";
}

function updateFormStatus(message, isError = false) {
  formStatus.textContent = message;
  formStatus.classList.toggle("error", isError);
}

function populateMonthOptions() {
  monthNames.forEach((name, index) => {
    const option = document.createElement("option");
    option.value = String(index + 1);
    option.textContent = name;
    if (index + 1 === 11) {
      option.selected = true;
    }
    monthSelect.appendChild(option);
  });
}

function scoreClass(score) {
  if (score >= 70) return "score-high";
  if (score >= 45) return "score-medium";
  return "score-low";
}

function scrollToPlanner() {
  plannerPanel.scrollIntoView({ behavior: "smooth", block: "start" });
}

function scrollToResult() {
  resultSection.scrollIntoView({ behavior: "smooth", block: "start" });
}

function renderCityCards(cities) {
  clearElement(cityGrid);

  cities.forEach((city) => {
    const card = createElement("article", "city-card");
    const top = createElement("div", "city-card-top");
    const textWrap = createElement("div");
    textWrap.appendChild(createElement("h3", "", city.name));
    textWrap.appendChild(createElement("p", "card-meta", city.region));
    top.appendChild(textWrap);
    top.appendChild(createElement("span", "tag", city.persona));

    const summary = createElement("p", "card-meta", city.summary);
    const metrics = createElement("div", "metric-row");
    metrics.appendChild(createMetricPill(`Best months: ${city.bestMonths.join(", ")}`));
    metrics.appendChild(createMetricPill(`From ${city.budgetRange.mid} / day`));

    const button = createElement("button", "secondary-button city-select", "Use this destination");
    button.type = "button";
    button.dataset.city = city.name;
    button.addEventListener("click", () => {
      destinationSelect.value = city.name;
      scrollToPlanner();
    });

    card.appendChild(top);
    card.appendChild(summary);
    card.appendChild(metrics);
    card.appendChild(button);
    cityGrid.appendChild(card);
  });
}

function renderInsightCard(data) {
  const card = createCard(`${data.destination} in ${data.monthName}`, true);
  const header = createElement("div", "insight-head");
  const headerCopy = createElement("div");
  headerCopy.appendChild(createElement("p", "big-copy", data.summary));

  const badge = createElement("div", `score-badge ${scoreClass(data.crowdScore)}`);
  badge.appendChild(createElement("strong", "", String(data.crowdScore)));
  badge.appendChild(createElement("span", "", data.crowdLabel));

  header.appendChild(headerCopy);
  header.appendChild(badge);
  card.appendChild(header);
  appendMetricRow(card, [
    `Style: ${data.styleLabel}`,
    `Budget: ${data.cost.estimate}`,
    `Best for: ${data.destinationPersona}`,
  ]);
  return card;
}

function renderReasonsCard(data) {
  const card = createCard("Why this crowd level?");
  appendMetricRow(card, data.reasons);
  card.appendChild(
    createElement(
      "p",
      "card-meta",
      "The prototype combines seasonality, destination popularity, style fit, and calmer backup options instead of using AI text alone."
    )
  );
  return card;
}

function renderAlternativeCard(data) {
  if (!data.alternative) {
    const card = createCard("Good news");
    card.appendChild(
      createElement(
        "p",
        "big-copy",
        `${data.destination} already looks like a comfortable choice for ${data.monthName}. You likely do not need a backup city unless you want a different travel style.`
      )
    );
    return card;
  }

  const card = createCard("Quieter alternative");
  card.appendChild(
    createElement(
      "p",
      "big-copy",
      `Try ${data.alternative.name} instead. It keeps a similar travel mood while avoiding some of the seasonal pressure in ${data.monthName}.`
    )
  );
  appendMetricRow(card, [
    data.alternative.why,
    `Mood: ${data.alternative.persona}`,
    `Match: ${data.alternative.matchReason}`,
  ]);

  const action = createElement("button", "secondary-button inline-action", `Switch to ${data.alternative.name}`);
  action.type = "button";
  action.addEventListener("click", () => {
    destinationSelect.value = data.alternative.name;
    form.requestSubmit();
  });
  card.appendChild(action);
  return card;
}

function renderResult(data) {
  clearElement(resultGrid);
  resultGrid.appendChild(renderInsightCard(data));
  resultGrid.appendChild(renderReasonsCard(data));
  resultGrid.appendChild(renderAlternativeCard(data));

  const transportCard = createCard("Getting there");
  transportCard.appendChild(createTransportList(data.transport));
  resultGrid.appendChild(transportCard);

  const activitiesCard = createCard("Top activities");
  activitiesCard.appendChild(createList(data.activities, (item) => item));
  resultGrid.appendChild(activitiesCard);

  const itineraryCard = createCard("Suggested 2-day schedule", true);
  itineraryCard.appendChild(createItineraryList(data.itinerary));
  resultGrid.appendChild(itineraryCard);

  resultSection.classList.remove("hidden");
  scrollToResult();
}

function renderError(message) {
  clearElement(resultGrid);
  const card = createCard("Something went wrong", true);
  card.appendChild(
    createElement(
      "p",
      "big-copy",
      `${message} You can still browse the destination cards below and try again in a moment.`
    )
  );
  resultGrid.appendChild(card);
  resultSection.classList.remove("hidden");
}

async function fetchCatalog() {
  updateFormStatus("Loading destinations...");
  const response = await fetch("/api/agent?catalog=1");
  if (!response.ok) {
    throw new Error("Unable to load destination catalog.");
  }

  const data = await response.json();
  destinationCatalog = data.destinations;
  clearElement(destinationSelect);

  destinationCatalog.forEach((city) => {
    const option = document.createElement("option");
    option.value = city.name;
    option.textContent = city.name;
    destinationSelect.appendChild(option);
  });

  renderCityCards(destinationCatalog);
  setCatalogInteractivity(true);
  updateFormStatus("Ready. Choose a city and month to estimate crowds.");
}

async function submitPlanner(event) {
  event.preventDefault();

  if (!isCatalogReady) {
    updateFormStatus("Please wait until destinations finish loading.", true);
    return;
  }

  setBusyState(true);
  updateFormStatus("Calculating a crowd estimate and backup plan...");

  try {
    const payload = {
      destination: destinationSelect.value,
      month: Number(monthSelect.value),
      style: styleSelect.value,
      origin: originInput.value.trim() || "Bangkok",
      budget: budgetSelect.value,
    };

    const response = await fetch("/api/agent", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error("The AI trip agent could not process your request.");
    }

    const data = await response.json();
    renderResult(data);
    updateFormStatus(`Result ready for ${data.destination} in ${data.monthName}.`);
  } catch (error) {
    renderError(error.message);
    updateFormStatus("We could not generate a recommendation just now.", true);
  } finally {
    setBusyState(false);
  }
}

function bindPromptChips() {
  promptButtons.forEach((button) => {
    button.addEventListener("click", () => {
      if (!isCatalogReady) {
        return;
      }

      destinationSelect.value = button.dataset.city;
      monthSelect.value = button.dataset.month;
      styleSelect.value = button.dataset.style;
      form.requestSubmit();
    });
  });
}

async function init() {
  populateMonthOptions();
  bindPromptChips();
  form.addEventListener("submit", submitPlanner);
  setCatalogInteractivity(false);

  try {
    await fetchCatalog();
  } catch (error) {
    updateFormStatus("Destination catalog unavailable. Refresh or redeploy the API.", true);
    clearElement(cityGrid);
    const card = createElement("article", "result-card wide");
    card.appendChild(createElement("h3", "", "Catalog unavailable"));
    card.appendChild(createElement("p", "big-copy", error.message));
    cityGrid.appendChild(card);
  }
}

init();
