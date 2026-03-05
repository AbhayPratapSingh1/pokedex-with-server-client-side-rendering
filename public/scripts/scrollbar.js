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


const fetchPokemonTypes = async () => {
  return fetch("/pokemon/types").then(data => data.json())
}
const addEventListenerToSideBar = (pokemonHandler, fetchNextPokemons) => {
  const sidebar = document.querySelector(".side-bar");
  sidebar.addEventListener("click", (e) => {
    const targeted = e.target.closest("button")

    const previous = document.querySelector(`#${pokemonHandler.type}`)

    previous.classList.remove(`bg-${previous.id}`, "selected")
    targeted.classList.add(`bg-${targeted.id}`, "selected")

    pokemonHandler.type = targeted.id;
    pokemonHandler.reset();

    fetchNextPokemons(pokemonHandler)
  })
}

const sideBarTemplates = (types) => {
  const allOptionTemplate = [
    "button", { class: `all-bar bg-all selected`, id: "all" },
    ["p", { class: "bar" }, "All"]
  ]
  const typesButtonTemplates = types.map(type => [
    "button", { class: `${type.toLowerCase()}-bar`, id: type.toLowerCase() },
    ["p", { class: "bar" }, capitalize(type)]
  ])

  return [allOptionTemplate, ...typesButtonTemplates]
}

const createSideBarElements = (sideBarTemplates) => {
  const elements = sideBarTemplates.map(renderElement)
  return elements
}

const addSideBarEventListners = (pokemonHandler, fetchNextPokemons) => {
  addEventListenerToSideBar(pokemonHandler, fetchNextPokemons)
}

const renderSideBarElements = (elements) => {
  const sideBar = document.querySelector(".side-bar");
  sideBar.append(...elements);
}

export const renderScollBar = (pokemonHandler, fetchNextPokemons) => {
  fetchPokemonTypes()
    .then(sideBarTemplates)
    .then(createSideBarElements)
    .then(renderSideBarElements)
    .then(() => addSideBarEventListners(pokemonHandler, fetchNextPokemons))
}
