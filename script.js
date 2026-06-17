// ===== Configuration =====
// Replace this with your deployed Cloudflare Worker URL (see README for deployment steps).
const WORKER_URL = "https://clipshansi.amirfeqhi.workers.dev/random-video";

// ===== DOM references =====
const luckyBtn = document.getElementById("luckyBtn");
const btnLabel = luckyBtn.querySelector(".btn-label");
const resultArea = document.getElementById("resultArea");

const DEFAULT_LABEL = "یه کلیپ شانسی بده";
const LOADING_LABEL = "در حال انتخاب…";

luckyBtn.addEventListener("click", fetchRandomVideo);

async function fetchRandomVideo() {
  setLoadingState();

  try {
    const response = await fetch(WORKER_URL);
    const data = await response.json();

    if (!response.ok || data.error) {
      showError(data.error || "مشکلی پیش اومد. دوباره امتحان کن.");
      return;
    }

    if (!data.videoId) {
      showError("ویدیویی پیدا نشد. یه بار دیگه امتحان کن.");
      return;
    }

    showVideo(data.videoId, data.title);
  } catch (err) {
    showError("اتصال برقرار نشد. اینترنتت رو چک کن و دوباره تلاش کن.");
  } finally {
    setIdleState();
  }
}

function setLoadingState() {
  luckyBtn.disabled = true;
  luckyBtn.classList.add("is-loading");
  btnLabel.textContent = LOADING_LABEL;

  resultArea.innerHTML = `
    <div class="status-box">
      <div class="spinner" role="status" aria-label="در حال بارگذاری"></div>
      <p class="status-text">یه کلیپ شانسی داره انتخاب می‌شه…</p>
    </div>
  `;
}

function setIdleState() {
  luckyBtn.disabled = false;
  luckyBtn.classList.remove("is-loading");
  btnLabel.textContent = DEFAULT_LABEL;
}

function showVideo(videoId, title) {
  const safeTitle = title ? escapeHtml(title) : "";
  resultArea.innerHTML = `
    <div class="video-wrap">
      <iframe
        src="https://www.youtube.com/embed/${encodeURIComponent(videoId)}?autoplay=1&rel=0"
        title="${safeTitle || "ویدیوی یوتیوب"}"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowfullscreen
      ></iframe>
    </div>
    ${safeTitle ? `<p class="video-title">${safeTitle}</p>` : ""}
  `;
}

function showError(message) {
  resultArea.innerHTML = `
    <div class="status-box error">
      <p class="status-text error-text">${escapeHtml(message)}</p>
      <button class="retry-btn" type="button" id="retryBtn">دوباره امتحان کن</button>
    </div>
  `;
  const retryBtn = document.getElementById("retryBtn");
  if (retryBtn) {
    retryBtn.addEventListener("click", fetchRandomVideo);
  }
}

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}
