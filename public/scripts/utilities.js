import { renderElement } from "./renderElements.js";

export const capitalize = (name) => {
  if (!name || name.length === 0) {
    return "";
  }
  const text = name.toString()
  return text[0].toUpperCase() + text.slice(1);
};

const createStats = (stats) => {
  return Object.entries(stats).map(([stat, value]) => {
    return [
      "p", { class: "field" },
      ["span", { class: "property" }, capitalize(stat)],
      ["span", { class: "prop-detail" }, capitalize(value)],
    ]
  })
}

const createPokemonCard = ({ name, imageSrc, types, stats }) => {
  return [
    "section", { class: "card" },
    [
      "div", { class: "image-container" },
      ["img", { class: "poke-image", src: imageSrc, alt: capitalize(name) }]
    ],
    [
      "div", { class: "description" },
      [
        "div", { class: "heading" },
        ["p", { class: "name" }, capitalize(name)],
        ["div", { class: "poke-type" }, ...types.map(createType)]
      ],
      [
        "div", { class: "details" },
        ["div", {}, ...createStats(stats)]
      ]
    ]
  ]
}

const createType = (type) => {
  return ["div", { class: `pokemon-type bg-${type.toLowerCase()}` }, capitalize(type)]
}


const fetchPokemon = (count = 30, offset = 0, type = "all") => {

  return fetch(`/pokemons?type=${type}&offset=${offset}&count=${count}`)
    .then((data) => data.json())
}


export const fetchNextPokemons = (pokemonHandler) => {
  const cardsHolder = document.querySelector("#cards")
  pokemonHandler.isFetching = true
  const count = pokemonHandler.fetchCount
  const offset = pokemonHandler.addedCount

  fetchPokemon(count, offset, pokemonHandler.type).then(({ pokemon: allPokemon, done }) => {

    pokemonHandler.isDone = done
    const cards = allPokemon.map(createPokemonCard);
    const cardsElements = cards.map(renderElement)
    cardsHolder.append(...cardsElements);
    pokemonHandler.addedCount += allPokemon.length;
    pokemonHandler.isFetching = false
  })
}
