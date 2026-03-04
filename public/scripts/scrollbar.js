export const capitalize = (name) => {
  if (!name || name.length === 0) {
    return "";
  }
  const text = name.toString()
  return text[0].toUpperCase() + text.slice(1);
};

const createElement = (tag, attrs) => {
  const element = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs)) {
    element.setAttribute(key, value)
  }
  return element
}

export const renderElement = ([tag, attrs, ...content]) => {
  const element = createElement(tag, attrs)

  if (content.length === 0) {
    return element;
  }

  if (typeof content[0] === "string") {
    element.textContent = content
    return element
  }

  const childs = content.map(renderElement)
  element.append(...childs)

  return element
}


const fetchPokemonTypes = async () => {
  return fetch("/pokemon/types").then(data => data.json())
}

export const renderScollBar = (pokemonHandler) => {
  const sideBar = document.querySelector(".side-bar");

  fetchPokemonTypes().then((types) => {
    const allOptionTemplate = [
      "div", { class: `all-bar`, id: "all" },
      ["p", { class: "bar" }, "All"]
    ]
    const allElement = renderElement(allOptionTemplate)
    const typesButtonTemplates = types.map(type => [
      "div", { class: `${type.toLowerCase()}-bar`, id: type.toLowerCase() },
      ["p", { class: "bar" }, capitalize(type)]
    ])

    const typesButtonElements = typesButtonTemplates.map(renderElement)
    typesButtonElements.forEach(element => {
      element.addEventListener("click", (e) => {
        console.log("reseting ");
        pokemonHandler.clearPokemonCards()
        pokemonHandler.type = element.id;
        pokemonHandler.reset();
      })
    });
    sideBar.append(allElement, ...typesButtonElements)
  })
}
