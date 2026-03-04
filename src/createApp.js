import { Hono } from "hono"
import { serveStatic } from "hono/deno"
import { logger } from "hono/logger"


const fetchNPokemon = async (c, pokemon) => {
  const { count, offset } = await c.req.json();
  return c.json(pokemon.slice(offset, offset + count))
}

export const createApp = async () => {
  const pokemon = await Deno.readTextFile("./pokemon/pokemon.json").then(data => JSON.parse(data))
  const types = await Deno.readTextFile("./pokemon/types.json").then(data => JSON.parse(data))
  const app = new Hono()

  app.use(logger())
  app.post("/pokemons", (c) => fetchNPokemon(c, pokemon))

  app.get("/pokemon/types", (c) => c.json(types));
  app.get("*", serveStatic({ root: "public" }));
  return app
}
