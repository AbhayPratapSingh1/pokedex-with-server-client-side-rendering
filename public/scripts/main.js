import { renderElement } from "./renderElements.js";
import { capitalize } from "./utilities.js";


const createStats = (stats) => {
  return Object.entries(stats).map(([stat, value]) => {
    return [
      "p", { class: "field" },
      ["span", { class: "property" }, capitalize(stat)],
      ["span", { class: "prop-detail" }, capitalize(value)],
    ]
  })
}

const createType = (type) => {
  return ["div", { class: `pokemon-type bg-${type.toLowerCase()}` }, capitalize(type)]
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

const fetchPokemon = ({ count, offset }) => {
  return fetch("/pokemons", {
    method: "POST",
    body: JSON.stringify({ count, offset }),
    headers: {
      "Content-Type": "application/json"
    }
  }).then((data) => data.json())
}

window.onload = () => {
  const cardsHolder = document.querySelector("#cards")

  fetchPokemon({ count: 30, offset: 0 }).then(allPokemon => {
    const cards = allPokemon.map(createPokemonCard);
    const cardsElements = cards.map(renderElement)
    cardsHolder.append(...cardsElements);
  })
}
