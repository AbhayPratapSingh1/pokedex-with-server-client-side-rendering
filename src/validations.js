
export const isValidPokemonTypeRequest = (c, next, pokemonCategories) => {
  const type = (c.req.queries('type') || ["all"])[0]
  if (type in pokemonCategories) {
    return next()
  }

  return c.text("Bad Request", 400)
}