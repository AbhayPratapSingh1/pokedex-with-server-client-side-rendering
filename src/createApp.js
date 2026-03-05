import { Hono } from "hono"
import { serveStatic } from "hono/deno"
import { logger } from "hono/logger"
import { isValidPokemonTypeRequest } from "./validations.js"

const categoriesPokemonWithTypes = (allPokemon) => {
  const pokemonWithTypes = {}
  for (const pokemon of allPokemon) {
    for (const type of pokemon.types) {
      pokemonWithTypes[type] = pokemonWithTypes[type] || [];
      pokemonWithTypes[type].push(pokemon)
    }
  }
  pokemonWithTypes["all"] = allPokemon;

  return pokemonWithTypes;
}

const getFilterdPokemon = (pokemon, offset, count, type) => {
  const filtered = pokemon[type].slice(offset, offset + count)
  const isDone = (offset + count) >= pokemon[type].length
  return { pokemon: filtered, done: isDone }
}

const parseParamse = (req) => {
  const count = +(req.queries('count') || [30])[0];
  const offset = +(req.queries('offset') || [0])[0];
  const type = (req.queries('type') || ["all"])[0];
  return { type, offset, count }
}

const fetchNPokemon = (c, pokemon) => {
  const { count, offset, type } = parseParamse(c.req)

  const filteredPokemon = getFilterdPokemon(pokemon, offset, count, type);
  return c.json(filteredPokemon)
}

const allPokemonData = async () => {
  return await Deno.readTextFile("./pokemon/pokemon.json").then(data => JSON.parse(data))
}

const allPokemonType = async () => {
  return await Deno.readTextFile("./pokemon/types.json").then(data => JSON.parse(data))
}

export const createApp = async () => {
  const pokemon = await allPokemonData()
  const types = await allPokemonType()
  const pokemonWithCaterogry = categoriesPokemonWithTypes(pokemon)

  const app = new Hono()

  app.use(logger())

  app.use("/pokemons", (c, next) => isValidPokemonTypeRequest(c, next, pokemonWithCaterogry))
  app.get("/pokemons", (c) => fetchNPokemon(c, pokemonWithCaterogry))

  app.get("/pokemon/types", (c) => c.json(types));
  app.get("*", serveStatic({ root: "public" }));

  return app
}
