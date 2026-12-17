const root = document.documentElement;
const releasedClass = "mouse-selection-released";

window.addEventListener("pointerdown", (event) => {
  if (event.pointerType === "mouse" && event.button === 0) {
    root.classList.remove(releasedClass);
  }
}, true);

window.addEventListener("pointerup", (event) => {
  if (event.pointerType === "mouse" && event.button === 0) {
    root.classList.add(releasedClass);
  }
}, true);

window.addEventListener("pointercancel", (event) => {
  if (event.pointerType === "mouse") root.classList.add(releasedClass);
}, true);

window.addEventListener("blur", () => root.classList.add(releasedClass));

window.addEventListener("keydown", (event) => {
  const extendsSelection = event.shiftKey && /^(Arrow\w+|Home|End|PageUp|PageDown)$/.test(event.key);
  const selectsAll = (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "a";
  if (extendsSelection || selectsAll) root.classList.remove(releasedClass);
});
