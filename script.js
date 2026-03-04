const capitalize = (name) => {
  if (typeof name === "number") {
    return name + ""
  }
  if (name.length === 0) {
    return "";
  }

  return name[0].toUpperCase() + name.slice(1);
};

const multichild = [
  "section", { class: "class-1 class-2", id: "id1" },
  [
    ["div", { class: "class-1 class-22", id: "id2" }, "text-1"],
    ["div", { class: "class-1 class-32", id: "id3" }, "text-2"],
    ["div", { class: "class-1 class-32", id: "id4" }, "text-3"],
  ]
]

const renderElement = ([tag, attrs, content]) => {

  const element = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs)) {
    element.setAttribute(key, value)
  }

  if (!content) {
    return element
  }

  if (typeof content === "string") {
    element.textContent = content
    return element
  }

  const childs = content.map(renderElement)
  element.append(...childs)
  return element
}

const createStats = (stats) => {
  return Object.entries(stats).map(([stat, value]) => {
    return [
      "tr", { class: "field" },
      [
        [
          "td", { class: "property" },
          capitalize(stat)
        ],
        [
          "td", { class: "prop-detail" },
          capitalize(value)
        ],
      ]
    ]
  })
}

const createStatTable = (stats) => {
  return [
    "table", { class: "details" },
    [
      [
        "tbody", {},
        [
          ...createStats(stats)
        ]
      ]
    ]
  ]
}

const createTypes = (types) => {

  const dt = types.map(type => ["div", { class: `pokemon-type bg-${type.toLowerCase()}` }, capitalize(type)])

  return dt
}

const createHeading = (name, types) => {
  return [
    "div", { class: "heading" },
    [
      [
        "p", { class: "name" },
        capitalize(name)
      ],
      [
        "div", { class: "poke-type" },
        createTypes(types)
      ]
    ]
  ]
}

const createDescription = (name, types, stats) => {
  return [
    "div", { class: "description" },
    [
      createHeading(name, types),
      createStatTable(stats)
    ]
  ]
}

const createPokemonImageContainer = (imageSrc, name) => {
  return [

    "div", { class: "image-container" },
    [
      [
        "img", { class: "poke-image", src: imageSrc, alt: capitalize(name) },
        ""
      ]
    ]
  ]
}

const createPokemonCard = ({ name, imageSrc, types, stats }) => {
  console.log([name, imageSrc, types, stats]);

  return [
    "section", { class: "card" },
    [
      createPokemonImageContainer(imageSrc, name),
      createDescription(name, types, stats)
    ]
  ]
}

const renderPokemon = () => {
  fetch("/pokemon/pokemons.json").then((data) => data.json()).then((data) => {
    const body = document.querySelector("body")
    const cards = data.slice(1260).map(pokemon => createPokemonCard(pokemon))
    const cardsHolder = [
      "div", { class: "cards" },
      cards
    ]
    body.append(renderElement(cardsHolder));
  })
}

window.onload = () => {

  const body = document.querySelector("body")

  renderPokemon()
}
