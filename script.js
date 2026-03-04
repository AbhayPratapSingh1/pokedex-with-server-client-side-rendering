const capitalize = (name) => {
  if (!name || name.length === 0) {
    return "";
  }
  const text = name.toString()
  return text[0].toUpperCase() + text.slice(1);
};

const createElement = (tag, attrs) => {
  const element = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs)) {
    element.setAttribute(key, value)
  }
  return element
}

const renderElement = ([tag, attrs, ...content]) => {
  const element = createElement(tag, attrs)

  if (content.length === 0) {
    return element;
  }

  if (typeof content[0] === "string") {
    element.textContent = content
    return element
  }

  const childs = content.map(renderElement)
  element.append(...childs)

  return element
}

const createStats = (stats) => {
  return Object.entries(stats).map(([stat, value]) => {
    return [
      "tr", { class: "field" },
      ["td", { class: "property" }, capitalize(stat)],
      ["td", { class: "prop-detail" }, capitalize(value)],
    ]
  })
}

const createStatTable = (stats) => {
  return [
    "table", { class: "details" },
    ["tbody", {}, ...createStats(stats)]
  ]
}

const createTypes = (types) => {
  const dt = types.map(type => (
    ["div", { class: `pokemon-type bg-${type.toLowerCase()}` }, capitalize(type)]
  ))
  return dt
}

const createHeading = (name, types) => {
  return [
    "div", { class: "heading" },
    ["p", { class: "name" }, capitalize(name)],
    ["div", { class: "poke-type" }, ...createTypes(types)]
  ]
}

const createDescription = (name, types, stats) => {
  return [
    "div", { class: "description" },
    createHeading(name, types),
    createStatTable(stats)
  ]
}

const createPokemonImageContainer = (imageSrc, name) => {
  return [
    "div", { class: "image-container" },
    ["img", { class: "poke-image", src: imageSrc, alt: capitalize(name) }]
  ]
}

const createPokemonCard = ({ name, imageSrc, types, stats }) => {
  return [
    "section", { class: "card" },
    createPokemonImageContainer(imageSrc, name),
    createDescription(name, types, stats)
  ]
}

const fetchPokemon = ({ count, offset }) => {
  return fetch("/pokemon/pokemons.json").then((data) => data.json()).then(data => data.slice(0, 151))
}

const renderPokemonCards = (toDraw, allPokemon) => {
  const cards = allPokemon.map(pokemon => createPokemonCard(pokemon))
  toDraw.append(...(cards.map(renderElement)));
}

window.onload = () => {
  const cardsHolder = document.querySelector("#cards")

  fetchPokemon({ count: 30, offset: 0 }).then(allPokemon => {
    renderPokemonCards(cardsHolder, allPokemon);
  })
}
