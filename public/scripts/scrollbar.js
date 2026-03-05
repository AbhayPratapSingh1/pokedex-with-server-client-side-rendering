import { renderElement } from "./renderElements.js";
import { capitalize } from "./utilities.js";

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
