let videoInfo = null;

async function getInfo() {
  const url = document.getElementById("url").value;
  if (!url) {
    alert("Por favor ingresa un enlace de YouTube");
    return;
  }

  document.getElementById("status").innerText = "Obteniendo información...";

  try {
    const res = await fetch(`/info?url=${encodeURIComponent(url)}`);
    if (!res.ok) throw new Error("Error al obtener información");

    videoInfo = await res.json();

    document.getElementById("videoTitle").innerText = videoInfo.title;
    document.getElementById("thumbnail").src = videoInfo.thumbnail;

    const qualitySelect = document.getElementById("quality");
    qualitySelect.innerHTML = "";

    // llenar calidades disponibles (solo video)
    videoInfo.formats
      .filter(f => f.ext === "mp4" && f.height) // solo videos mp4
      .sort((a, b) => b.height - a.height)      // ordenar por calidad
      .forEach(f => {
        const option = document.createElement("option");
        option.value = f.format_id;
        option.textContent = `${f.height}p`;
        qualitySelect.appendChild(option);
      });

    document.getElementById("preview").classList.remove("hidden");
    document.getElementById("status").innerText = "";
  } catch (err) {
    console.error(err);
    document.getElementById("status").innerText = "❌ Error al obtener la información del video";
  }
}

function downloadVideo() {
  if (!videoInfo) {
    alert("Primero debes obtener la información del video.");
    return;
  }

  const url = document.getElementById("url").value;
  const format = document.getElementById("format").value;
  const quality = document.getElementById("quality").value;
  const title = videoInfo.title;

  document.getElementById("status").innerText = "Descargando...";

  window.location.href = `/download?url=${encodeURIComponent(url)}&format=${format}&quality=${quality}&title=${encodeURIComponent(title)}`;
}
