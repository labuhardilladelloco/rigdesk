(() => {
  const links = [...document.querySelectorAll("#screens .shot-preview")];
  if (!links.length || typeof window.HTMLDialogElement?.prototype.showModal !== "function") return;
  const lang = document.documentElement.lang;
  const text = {
    en: { label: "Screenshot viewer", close: "Close viewer", prev: "Previous image", next: "Next image" },
    es: { label: "Visor de capturas", close: "Cerrar visor", prev: "Imagen anterior", next: "Imagen siguiente" },
    de: { label: "Screenshot-Ansicht", close: "Ansicht schließen", prev: "Vorheriges Bild", next: "Nächstes Bild" }
  }[lang] || { close: "Close", prev: "Previous image", next: "Next image" };

  const dialog = document.createElement("dialog");
  dialog.className = "viewer";
  dialog.setAttribute("aria-label", text.label || "Screenshot viewer");
  dialog.innerHTML =
    '<button type="button" class="viewer-close"></button>' +
    '<button type="button" class="viewer-nav viewer-prev">‹</button>' +
    '<figure><img alt=""><figcaption></figcaption></figure>' +
    '<button type="button" class="viewer-nav viewer-next">›</button>';
  document.body.append(dialog);
  const img = dialog.querySelector("img");
  const caption = dialog.querySelector("figcaption");
  const close = dialog.querySelector(".viewer-close");
  const prev = dialog.querySelector(".viewer-prev");
  const next = dialog.querySelector(".viewer-next");
  close.textContent = "×";
  close.setAttribute("aria-label", text.close);
  prev.setAttribute("aria-label", text.prev);
  next.setAttribute("aria-label", text.next);

  let index = 0;
  let opener = null;
  const show = i => {
    index = (i + links.length) % links.length;
    const source = links[index].querySelector("img");
    img.src = links[index].href;
    img.alt = source.alt;
    caption.textContent = source.alt;
  };
  links.forEach((link, i) => link.addEventListener("click", event => {
    if (event.button > 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || dialog.open) return;
    event.preventDefault();
    opener = link;
    show(i);
    dialog.showModal();
    close.focus();
  }));
  close.addEventListener("click", () => dialog.close());
  prev.addEventListener("click", () => show(index - 1));
  next.addEventListener("click", () => show(index + 1));
  dialog.addEventListener("click", event => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener("keydown", event => {
    if (event.key === "ArrowLeft") show(index - 1);
    else if (event.key === "ArrowRight") show(index + 1);
  });
  dialog.addEventListener("close", () => {
    img.removeAttribute("src");
    opener?.focus({ preventScroll: true });
    opener = null;
  });
})();
