// Global variable where the video information will be stored once retrieved
let videoInfo = null;

/**
 * 📌 Function: getInfo()
 * Fetches video information from the backend (Node.js).
 * - Validates that the user has entered a YouTube link.
 * - Calls the /info route on the server with the video URL.
 * - Displays video title and thumbnail in the UI.
 */
async function getInfo() {
  const url = document.getElementById("url").value;

  // If no URL is entered, show alert and stop execution
  if (!url) {
    alert("Please enter a YouTube link");
    return;
  }

  // Show status message
  document.getElementById("status").innerText = "Fetching video information...";

  try {
    // Make request to the server (/info route)
    const res = await fetch(`/info?url=${encodeURIComponent(url)}`);

    // If the response is invalid, throw an error
    if (!res.ok) throw new Error("Failed to fetch video information");

    // Convert response to JSON and save it to videoInfo
    videoInfo = await res.json();

    // Update UI with video information
    document.getElementById("videoTitle").innerText = videoInfo.title;
    document.getElementById("thumbnail").src = videoInfo.thumbnail;

    // Show preview section
    document.getElementById("preview").classList.remove("hidden");

    // Clear status message
    document.getElementById("status").innerText = "";
  } catch (err) {
    // If an error occurs, log it and display message in UI
    console.error(err);
    document.getElementById("status").innerText = "Error fetching video information";
  }
}

/**
 * 📌 Function: downloadVideo()
 * Starts the video download from the backend.
 * - Verifies that video info has been retrieved.
 * - Builds the download URL with parameters.
 * - Redirects the browser to the /download route to trigger the download.
 */
function downloadVideo() {
  // Validate that video info has already been fetched
  if (!videoInfo) {
    alert("You must first fetch the video information.");
    return;
  }

  // Get values from UI
  const url = document.getElementById("url").value;
  const format = document.getElementById("format").value;
  const title = videoInfo.title;

  // Show status message
  document.getElementById("status").innerText = "Downloading...";

  // Redirect to backend with necessary parameters
  // This triggers the download in the browser
  window.location.href = `/download?url=${encodeURIComponent(url)}&format=${format}&title=${encodeURIComponent(title)}`;
}
