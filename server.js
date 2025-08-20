const express = require("express");
const cors = require("cors");
const youtubedl = require("youtube-dl-exec"); // usamos yt-dlp
const path = require("path");
const fs = require("fs");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.static(path.join(__dirname, "public"))); // sirve index.html, style.css, app.js

// Ruta para obtener información del video
app.get("/info", async (req, res) => {
  const videoURL = req.query.url;
  if (!videoURL) return res.status(400).send("Falta la URL");

  try {
    const info = await youtubedl(videoURL, {
      dumpSingleJson: true,
      noCheckCertificates: true,
      noWarnings: true,
      preferFreeFormats: true,
      youtubeSkipDashManifest: true,
      ffmpegLocation: "C:\\ffmpeg-7.1.1-full_build\\bin",
    });

    res.json({
      title: info.title,
      thumbnail: info.thumbnail,
      formats: info.formats,
    });
  } catch (err) {
    console.error("❌ Error en /info:", err);
    res.status(500).send("Error al obtener la información del video");
  }
});

// Ruta para descargar video o audio
app.get("/download", async (req, res) => {
  const videoURL = req.query.url;
  const format = req.query.format || "mp4";
  const title = req.query.title || "video";
  const quality = req.query.quality || "best";

  if (!videoURL) {
    return res.status(400).send("Falta la URL");
  }

  try {
    console.log("📩 Descargando:", videoURL, "->", format, "calidad:", quality);

    const safeTitle = title.replace(/[^\w\s-]/g, "").trim();
    const outputFile = path.join(__dirname, `${safeTitle}.${format}`);

    let options = {
      output: outputFile,
      ffmpegLocation: "C:\\ffmpeg-7.1.1-full_build\\bin",
    };

    if (format === "mp3") {
      options.extractAudio = true;
      options.audioFormat = "mp3";
      // ⚠ NO usar mergeOutputFormat para mp3
    } else {
      // Video + audio compatible
      options.format = "best[ext=mp4]+bestaudio[ext=m4a]/best";
      options.mergeOutputFormat = "mp4";
      options.postprocessorArgs = ["-c:v", "copy", "-c:a", "aac"];
    }

    await youtubedl(videoURL, options);

    res.download(outputFile, `${safeTitle}.${format}`, (err) => {
      if (err) console.error("❌ Error enviando archivo:", err);
      if (fs.existsSync(outputFile)) fs.unlinkSync(outputFile);
    });
  } catch (err) {
    console.error("❌ Error en /download:", err);
    res.status(500).send(`Error al descargar el video: ${err.message}`);
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});
