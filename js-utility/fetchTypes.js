const main = async () => {
  const pokemons = await Deno.readTextFile("./pokemon/pokemons.json")
    .then((data) => JSON.parse(data));
  const types = [];
  for (const pokemon of pokemons) {
    for (const type of pokemon.types) {
      if (!(types.includes(type))) {
        types.push(type);
      }
    }
  }
  Deno.writeTextFile("./pokemon/types.json", JSON.stringify(types));
  return;
};

main();
