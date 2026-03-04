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
