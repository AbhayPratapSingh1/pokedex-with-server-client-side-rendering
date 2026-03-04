const TO_SHOW = [
  "weight",
  "base exp",
  "hp",
  "attack",
  "defense",
  "speed",
];

const getImage = (id) =>
  `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;

const fetchSinglePokemon = async (url) => {
  const details = await fetch(url).then((data) => data.json());
  return parseData(details);
};

const parseStats = (stats) => {
  const pokemonStat = {};
  for (const stat of stats) {
    if (TO_SHOW.includes(stat.stat.name)) {
      pokemonStat[stat.stat.name] = stat.base_stat;
    }
  }
  return pokemonStat;
};

const parseData = (data) => {
  const parsedData = {
    id: data.id,
    name: data.name,
    types: data.types.map((each) => each.type.name),
    imageSrc: getImage(data.id),
    stats: parseStats(data.stats),
  };

  parsedData.stats.height = data.height;
  parsedData.stats.weight = data.weight;
  parsedData.stats["base exp"] = data.base_experience;

  return parsedData;
};

const getAllBasicPokemonDetails = async () => {
  return await fetch(`https://pokeapi.co/api/v2/pokemon?limit=10000`)
    .then((data) => data.json())
    .then((data) => data.results);
};

const main = async () => {
  const allPokemons = await getAllBasicPokemonDetails();

  const pokemons = [];
  for (const { url } of allPokemons) {
    pokemons.push(fetchSinglePokemon(url));
  }
  const pokemonDetails = await Promise.all(pokemons);

  Deno.writeTextFileSync(
    "./pokemon/pokemon.json",
    JSON.stringify(pokemonDetails),
  );
};

main();
