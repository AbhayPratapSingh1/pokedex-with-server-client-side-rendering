import { capitalize, cardsTag } from "./utility.js";

const createTypeTemplate = (types) => {
  return types.map((type) => {
    return `<div class="pokemon-type bg-${type.toLowerCase()}">
              <p>${capitalize(type)}</p>
            </div>
            `;
  }).join("");
};

const TO_SHOW = [
  "weight",
  "base exp",
  "hp",
  "attack",
  "defense",
  "speed",
];

const createStats = (stats) => {
  return TO_SHOW.map((stat) => {
    if (stat in stats) {
      return `<tr class="field">
        <td class="property">${capitalize(stat)}</td>
        <td class="prop-detail">${stats[stat]}</td>
      </tr>`;
    }
    return "";
  }).join("\n");
};

const createCardTemplate = (name, imageSrc, types, stats) => {
  return `
     <div class="card">
      <div class="poke-ball">
        <div class="poke-ball-center"></div>
        <div class="poke-ball-upper"></div>
        <div class="poke-ball-below"></div>
      </div>
      <div class="image-container">
        <img class="poke-image"
          src="${imageSrc}"
          alt="${capitalize(name)}">
      </div>
      <div class="description">
        <div class="heading">
          <p class="name">
            ${capitalize(name)}
          </p>
          <div class="poke-type">
          ${createTypeTemplate(types)}
          </div>
        </div>

        <table class="details">
            <tbody>
              ${createStats(stats)}
            </tbody>
          </table>
        
        <div class="details">
          
        </div>
      </div>
    </div>`;
};

const createCards = (pokemonDetails) => {
  const cards = pokemonDetails.map(({ name, imageSrc, types, stats }) =>
    createCardTemplate(name, imageSrc, types, stats)
  ).join("");
  return cardsTag(cards, "cards");
};

const addToHTMLTemplate = (data, sideBar, title, page = "all") => {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <title>${title}</title>
  <link rel="stylesheet" href="css/style.css">
  <style>
    .${page}-bar .bar{
      background: var(--theme-${page});
      color: white;
    }
  </style>
</head>

<body>
  <div class="main-box">
  ${sideBar}
${data}
</div
</body>
</html>`;
};

const createSideBar = (types) => {
  const data = types.map(({ name, link }) => {
    return `<a class="${name.toLowerCase()}-bar" href="${link.toLowerCase()}.html">
        <div class="bar">${capitalize(name)}</div>
      </a>
    `;
  });

  return `<div class="side-bar">
        ${data.join("")}
    </div>
  `;
};

const savePage = (path, data) => {
  Deno.writeTextFileSync(path, data);
};

const getTypesWithLink = (types) => {
  const typesWithLinks = types.map((type) => ({ name: type, link: type }));
  typesWithLinks.unshift({ name: "all", link: "index" });
  return typesWithLinks;
};

const createSinglePage = (pokemons, types, savingPath, type) => {
  const cards = createCards(pokemons);
  const typesWithLinks = getTypesWithLink(types);
  const sideBar = createSideBar(typesWithLinks);
  const htmlPage = addToHTMLTemplate(cards, sideBar, "Pokemon", type);
  savePage(savingPath, htmlPage);
};

const generatAllPages = async () => {
  const types = await Deno.readTextFile("./pokemon/types.json")
    .then((data) => JSON.parse(data));

  const pokemons = await Deno.readTextFile("./pokemon/pokemons.json")
    .then((data) => JSON.parse(data));

  createSinglePage(pokemons, types, `./index.html`, "all");

  types.forEach((type) => {
    createSinglePage(
      pokemons.filter((each) => each.types.includes(type)),
      types,
      `./${type}.html`,
      type,
    );
  });
};

generatAllPages();
