function removeAds() {
  // Remove video overlay ads and banners
  const adSelectors = [
    ".ytp-ad-module",
    ".video-ads",
    ".ytp-ad-player-overlay",
    ".ytp-ad-overlay-container",
    "ytd-promoted-sparkles-text-search-renderer",
    "ytd-display-ad-renderer",
    "#player-ads"
  ];

  adSelectors.forEach(sel => {
    document.querySelectorAll(sel).forEach(el => el.remove());
  });

  // If YouTube tries to play an ad video, skip it
  const video = document.querySelector("video");
  if (video && video.duration > 0 && video.currentTime < 2) {
    const adOverlay = document.querySelector(".ytp-ad-text");
    if (adOverlay) {
      console.log("Skipping YouTube ad...");
      video.currentTime = video.duration; // Skip to end
    }
  }
}

// Run periodically to catch dynamically inserted ads
setInterval(removeAds, 1000);
