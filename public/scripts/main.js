
import { renderScollBar } from "./scrollbar.js";
import { fetchNextPokemons } from "./utilities.js";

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

const pokemonFetchHandler = () => {
  return {
    addedCount: 0,
    pokemons: [],
    fetchCount: 30,
    isFetching: false,
    isDone: false,
    type: "all",
    reset() {
      this.addedCount = 0;
      this.pokemons = [];
      this.fetchCount = 30;
      this.isFetching = false;
      this.isDone = false;
      const cards = document.querySelector("#cards")
      cards.replaceChildren()
    },

  }
}


window.onload = () => {
  const pokemonHandler = pokemonFetchHandler()
  fetchNextPokemons(pokemonHandler)
  handleInfinityScroll(pokemonHandler)
  renderScollBar(pokemonHandler, fetchNextPokemons)
}
