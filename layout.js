async function loadHTML(targetId, file) {
  const res = await fetch(file);
  const html = await res.text();
  document.getElementById(targetId).innerHTML = html;
}

async function loadLayout(page) {
  // Load the base layout structure
  await loadHTML("app", "/partials/layout.html");

  // Load reusable navigation elements
  await loadHTML("top-bar", "/partials/top-bar.html")
  await loadHTML("main-sidebar", "/partials/sidebar-main.html");
  await loadHTML("sub-sidebar", "/partials/sidebar-sub.html");

  // Load page-specific content
  await loadHTML("page-content", `/pages/${page}.html`);
}

// auto-load home page if none specified
loadLayout("home");
