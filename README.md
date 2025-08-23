# 🎬 YouTube Downloader

A simple web application to download **YouTube videos or audio** using **Node.js, Express, and youtube-dl-exec**.  
It allows you to fetch video information (title, thumbnail, available formats) and download it in **MP4 or MP3**.

## 🚀 Features
✔️ Fetch video information from YouTube (title, thumbnail, formats).  
✔️ Download as **video (MP4)** or **audio (MP3)**.  
✔️ Simple interface with **HTML, TailwinCSS, and JavaScript**.  
✔️ Backend powered by **Node.js + Express**.  
✔️ Handles temporary downloads and automatically removes files.  

## ⚙️ Installation

1. Clone this repository:
   
   ```bash
   git clone https://github.com/yourusername/youtube-downloader.git
   cd youtube-downloader
   
2. Install dependencies:

   ```bash
   npm install

3. Make sure you have **FFmpeg** installed on your system:

   * [Download FFmpeg](https://ffmpeg.org/download.html)
   * On Windows, set the path in `server.js`:

     ```js
     ffmpegLocation: "C:\\ffmpeg\\bin"
     ```

4. Start the server:

   ```bash
   node server.js
   ```

5. Open in your browser:

   ```
   http://localhost:3000
   ```

## 🖼️ Usage

1. Enter a YouTube link in the text field.
2. Click **Get Info** to see the video title and thumbnail.
3. Choose the format (**MP4 or MP3**).
4. Click **Download**.

## 📂 Project Structure

```
youtube-url-downloader/
│── node_modules/        # Node.js dependencies
│── public/              # Frontend files (HTML, CSS, JS)
│── package.json         # Project configuration
│── package-lock.json    # Dependency lock file
│── server.js            # Backend server with Express
```

## 🛠️ Technologies Used

* **Node.js + Express** → Backend server
* **youtube-dl-exec** → Video and audio downloading
* **FFmpeg** → Media conversion and processing
* **HTML, CSS, JavaScript** → Frontend interface

## 📸 Screenshots

<img width="436" height="372" alt="image" src="https://github.com/user-attachments/assets/70a40c54-f7e8-4032-8336-c30eae1d9dd2" />
<img width="554" height="725" alt="image" src="https://github.com/user-attachments/assets/664ac5f8-b143-4c04-80da-a8cbea9291d6" />


## ⚠️ Legal Notice

This project is for **educational purposes only**.
Downloading content from YouTube may be subject to legal restrictions and YouTube’s Terms of Service.
The author is **not responsible for any misuse** of this tool.

## 📬 Contact

If you have questions, suggestions, or feedback, feel free to reach out:

Email: mauriciourquiza0@gmail.com

Telegram: @Hadi151101
