// Set the saved theme before the stylesheet and body are parsed (#405).
try {
  if (localStorage.getItem("theme") === "light") {
    document.documentElement.dataset.theme = "light";
  }
} catch {
  // Storage can be blocked. Dark is the default.
}
