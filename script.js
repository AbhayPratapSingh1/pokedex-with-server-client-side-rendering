const simple = [
  "div", { class: "class-1 class-2", id: "id1" },
  "Hello"
]
const nested = [
  "section", { class: "class-1 class-2", id: "id1" },
  [
    ["div", { class: "class-3 class-4", id: "id2" }, "text:1"],
  ]
]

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
  console.log(typeof content, content);

  if (typeof content === "string") {
    element.textContent = content
    return element
  }

  const childs = content.map(renderElement)
  element.append(...childs)
  return element
}

window.onload = () => {

  console.log("heres")
}
