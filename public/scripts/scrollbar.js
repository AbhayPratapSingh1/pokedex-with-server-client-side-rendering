// import { renderElement } from "./renderElements";
// import { capitalize } from "./utilities"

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
  return ["dark", "water", "fire", "grass", "poison", "ice", "fly"]
}

export const renderScollBar = () => {
  const sideBar = document.querySelector(".side-bar");

  fetchPokemonTypes().then((types) => {
    const typesButtonTemplates = types.map(type => [
      "div", { class: `${type.toLowerCase()}-bar`, href: "grass.html" },
      ["p", { class: "bar" }, capitalize(type)]
    ])
    const typesButtonElements = typesButtonTemplates.map(renderElement)
    sideBar.append(...typesButtonElements)
  })
}
