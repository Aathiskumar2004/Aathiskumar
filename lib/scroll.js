export function scrollToSection(id, updateUrl = true) {
  if (typeof window === "undefined") return;

  if (id === "home") {
    window.scrollTo({ top: 0, behavior: "smooth" });
    document.documentElement.scrollTo({ top: 0, behavior: "smooth" });
    document.body.scrollTo({ top: 0, behavior: "smooth" });
  } else {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  if (updateUrl) {
    const targetPath = id === "home" ? "/" : `/${id}`;
    if (window.location.pathname !== targetPath) {
      window.requestAnimationFrame(() => {
        window.history.replaceState(null, "", targetPath);
      });
    }
  }
}
