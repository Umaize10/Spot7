// Spot 7 data loader
async function loadJSON(path) {
  try {
    const res = await fetch(path);
    if (!res.ok) throw new Error(res.status);
    return await res.json();
  } catch (e) {
    console.error("Failed to load", path, e);
    return null;
  }
}

function showError(containerId, msg) {
  const el = document.getElementById(containerId);
  if (el) el.innerHTML = `<p class="error">${msg || "Data could not be loaded."}</p>`;
}
