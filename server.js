// 📌 Dependencias principales
const express = require("express");   // Framework para manejar rutas y servidor HTTP
const cors = require("cors");         // Middleware para habilitar CORS (solicitudes desde otros dominios)
const youtubedl = require("youtube-dl-exec"); // Wrapper de youtube-dl para obtener info/descargar videos
const path = require("path");         // Utilidad de Node.js para manejar rutas del sistema
const fs = require("fs");             // Módulo para trabajar con el sistema de archivos (guardar/eliminar archivos)

// Inicializamos la app de Express
const app = express();
const PORT = 3000; // Puerto donde se ejecutará el servidor

// 📌 Middlewares
app.use(cors()); 
app.use(express.static(path.join(__dirname, "public"))); 
// ↑ Sirve los archivos estáticos (index.html, style.css, app.js) desde la carpeta /public

// ===============================================================
// 📌 RUTA: /info
// Objetivo: obtener información de un video de YouTube
// - Recibe la URL como query param (?url=...)
// - Ejecuta youtube-dl para obtener metadatos en JSON
// - Devuelve título, miniatura y lista de formatos
// ===============================================================
app.get("/info", async (req, res) => {
  const videoURL = req.query.url; // URL recibida desde el cliente
  if (!videoURL) return res.status(400).send("Falta la URL");

  try {
    // Ejecutamos youtube-dl con parámetros para devolver solo metadata
    const info = await youtubedl(videoURL, {
      dumpSingleJson: true,       // Respuesta en formato JSON
      noCheckCertificates: true,  // Evita errores con certificados SSL
      noWarnings: true,           // Suprime warnings
      preferFreeFormats: true,    // Prefiere formatos libres
      youtubeSkipDashManifest: true, // Evita problemas con streams DASH
      ffmpegLocation: "C:\\ffmpeg-7.1.1-full_build\\bin", // ⚠️ Ruta local a FFmpeg (cambiar en VPS/Linux)
    });

    // Respuesta simplificada para el frontend
    res.json({
      title: info.title,
      thumbnail: info.thumbnail,
      formats: info.formats, // Lista de calidades disponibles
    });
  } catch (err) {
    console.error("❌ Error en /info:", err);
    res.status(500).send("Error al obtener la información del video");
  }
});

// ===============================================================
// 📌 RUTA: /download
// Objetivo: descargar un video o extraer el audio en mp3
// - Recibe parámetros: url, format, title, quality
// - Usa youtube-dl para descargar con la configuración adecuada
// - Devuelve el archivo al navegador como descarga
// ===============================================================
app.get("/download", async (req, res) => {
  // Parámetros desde el frontend
  const videoURL = req.query.url;
  const format = req.query.format || "mp4"; // mp4 (video) o mp3 (solo audio)
  const title = req.query.title || "video";
  const quality = req.query.quality || "best"; // calidad por defecto: mejor disponible

  if (!videoURL) {
    return res.status(400).send("Falta la URL");
  }

  try {
    console.log("⬇️ Descargando:", videoURL, "->", format, "calidad:", quality);

    // Limpiamos el título para evitar caracteres inválidos en el archivo
    const safeTitle = title.replace(/[^\w\s-]/g, "").trim();
    const outputFile = path.join(__dirname, `${safeTitle}.${format}`);

    // Configuración base
    let options = {
      output: outputFile, // Archivo temporal de salida
      ffmpegLocation: "C:\\ffmpeg-7.1.1-full_build\\bin", // ⚠️ Cambiar ruta en VPS
    };

    if (format === "mp3") {
      // 🔊 Solo extraer audio
      options.extractAudio = true;
      options.audioFormat = "mp3";
    } else {
      // 🎥 Descargar video + audio
      options.format = "best[ext=mp4]+bestaudio[ext=m4a]/best"; // mejor video+audio en MP4
      options.mergeOutputFormat = "mp4"; 
      options.postprocessorArgs = ["-c:v", "copy", "-c:a", "aac"]; // Mantiene calidad y compatibilidad
    }

    // Ejecutamos la descarga con youtube-dl
    await youtubedl(videoURL, options);

    // Enviamos el archivo como descarga al navegador
    res.download(outputFile, `${safeTitle}.${format}`, (err) => {
      if (err) console.error("❌ Error enviando archivo:", err);

      // Eliminamos archivo temporal después de enviarlo
      if (fs.existsSync(outputFile)) fs.unlinkSync(outputFile);
    });
  } catch (err) {
    console.error("❌ Error en /download:", err);
    res.status(500).send(`Error al descargar el video: ${err.message}`);
  }
});

// ===============================================================
// 📌 Servidor en ejecución
// ===============================================================
app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});
