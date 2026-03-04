import { renderElement } from "./renderElements.js";
import { renderScollBar } from "./scrollbar.js";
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

const fetchPokemon = (count = 30, offset = 0, type = "all") => {

  return fetch(`/pokemons?type=${type}&offset=${offset}&count=${count}`)
    .then((data) => data.json())
}


const handleInfinityScroll = (pokemonHandler) => {



  const cardsHolder = document.querySelector("#cards")

  cardsHolder.addEventListener("scroll", (e) => {
    if (pokemonHandler.isDone) {
      return;
    }
    const fromBottom = e.target.scrollHeight - e.target.scrollTop
    const isNotLoading = !pokemonHandler.isFetching
    if (fromBottom < 3 * window.innerHeight && isNotLoading) {
      fetchNextPokemons(pokemonHandler)
    }
  })
}

const fetchNextPokemons = (pokemonHandler) => {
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

const pokemonFetchHandler = () => {
  return {
    addedCount: 0,
    pokemons: [],
    fetchCount: 30,
    isFetching: false,
    isDone: false,
    reset() {
      this.addedCount = 0;
      this.pokemons = [];
      this.fetchCount = 30;
      this.isFetching = false;
      this.isDone = false;
    },
    clearPokemonCards() {
      const cards = document.querySelector("#cards")
      cards.replaceChildren()
    }
  }
}

const createFilter = () => {
  return {
    type: "fire",
  }
}

window.onload = () => {

  const pokemonHandler = pokemonFetchHandler()
  const filter = createFilter()
  fetchNextPokemons(pokemonHandler)
  handleInfinityScroll(pokemonHandler)
  renderScollBar(pokemonHandler)
}
