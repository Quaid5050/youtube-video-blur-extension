// Content script to apply blue filter to YouTube videos and remove inline styles
(function () {
  "use strict";

  let isEnabled = false;
  const styleId = "youtube-blue-video-style";
  const videoStyleMap = new WeakMap(); // Store original styles for each video element

  // Function to get all video elements
  function getVideoElements() {
    return document.querySelectorAll(
      "video.video-stream, video.html5-main-video, .html5-video-container video, #movie_player video"
    );
  }

  // Function to store original inline styles
  function storeOriginalStyles(video) {
    if (!videoStyleMap.has(video)) {
      const originalStyle = video.getAttribute("style") || "";
      videoStyleMap.set(video, originalStyle);
    }
  }

  // Function to remove inline styles from video
  function removeInlineStyles(video) {
    storeOriginalStyles(video);

    // Remove width, height, left, top from inline style
    const currentStyle = video.getAttribute("style") || "";
    if (!currentStyle) return;

    // Parse and remove specific style properties
    const styleObj = {};
    currentStyle.split(";").forEach((rule) => {
      const [prop, value] = rule.split(":").map((s) => s.trim());
      if (
        prop &&
        value &&
        !["width", "height", "left", "top"].includes(prop.toLowerCase())
      ) {
        styleObj[prop] = value;
      }
    });

    // Rebuild style string without width, height, left, top
    const newStyle = Object.entries(styleObj)
      .map(([prop, value]) => `${prop}: ${value}`)
      .join("; ");

    if (newStyle) {
      video.setAttribute("style", newStyle);
    } else {
      video.removeAttribute("style");
    }
  }

  // Function to restore original inline styles
  function restoreInlineStyles(video) {
    const originalStyle = videoStyleMap.get(video);
    if (originalStyle !== undefined) {
      if (originalStyle) {
        video.setAttribute("style", originalStyle);
      } else {
        video.removeAttribute("style");
      }
    }
  }

  // Function to apply blue filter and remove inline styles
  function applyBlueFilter() {
    // Remove existing style if any
    removeBlueFilter();

    const videos = getVideoElements();

    if (isEnabled) {
      // Apply YouTube blue tint directly to video - no blur, no overlay
      const style = document.createElement("style");
      style.id = styleId;
      style.textContent = `
        /* Apply YouTube blue tint directly to video using CSS filter - no blur */
        video.video-stream,
        video.html5-main-video,
        .html5-video-container video,
        #movie_player video {
          filter: sepia(20%) saturate(120%) hue-rotate(195deg) brightness(1.0) contrast(1.0) !important;
          -webkit-filter: sepia(20%) saturate(120%) hue-rotate(195deg) brightness(1.0) contrast(1.0) !important;
        }
        /* Ensure all text elements are not affected */
        ytd-video-primary-info-renderer,
        ytd-watch-metadata,
        .ytp-title,
        .ytp-chrome-top,
        h1.ytd-watch-metadata,
        h2.ytd-watch-metadata,
        .ytd-video-primary-info-renderer,
        #title,
        #container h1,
        #container h2,
        #container h3,
        .ytd-video-primary-info-renderer *,
        .ytd-watch-metadata * {
          filter: none !important;
          -webkit-filter: none !important;
        }
      `;
      document.head.appendChild(style);

      // Remove inline styles from all videos
      videos.forEach((video) => {
        removeInlineStyles(video);
      });
    } else {
      // Restore original inline styles
      videos.forEach((video) => {
        restoreInlineStyles(video);
      });
    }
  }

  // Function to remove blue filter
  function removeBlueFilter() {
    const existingStyle = document.getElementById(styleId);
    if (existingStyle) {
      existingStyle.remove();
    }
  }

  // Process videos when enabled/disabled
  function processVideos() {
    applyBlueFilter();
  }

  // Load saved state
  chrome.storage.sync.get(["blueVideoEnabled"], function (result) {
    isEnabled = result.blueVideoEnabled !== false; // Default to enabled
    processVideos();
  });

  // Listen for changes from popup
  chrome.storage.onChanged.addListener(function (changes, areaName) {
    if (changes.blueVideoEnabled) {
      isEnabled = changes.blueVideoEnabled.newValue;
      processVideos();
    }
  });

  // Listen for messages from popup
  chrome.runtime.onMessage.addListener(function (
    request,
    sender,
    sendResponse
  ) {
    if (request.action === "toggleBlueFilter") {
      isEnabled = request.enabled;
      processVideos();
    }
  });

  // Watch for dynamically loaded videos (YouTube is a SPA)
  const observer = new MutationObserver(function (mutations) {
    // Check if new video elements were added
    const hasNewVideos = mutations.some((mutation) => {
      return Array.from(mutation.addedNodes).some((node) => {
        if (node.nodeType === 1) {
          // Element node
          return node.tagName === "VIDEO" || node.querySelector("video");
        }
        return false;
      });
    });

    if (hasNewVideos) {
      // Small delay to ensure video elements are fully initialized
      setTimeout(() => {
        processVideos();
      }, 100);
    }
  });

  // Start observing when DOM is ready
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      observer.observe(document.body, {
        childList: true,
        subtree: true,
      });
      processVideos();
    });
  } else {
    observer.observe(document.body, {
      childList: true,
      subtree: true,
    });
    processVideos();
  }

  // Also process videos periodically to catch any that might be missed
  setInterval(() => {
    if (isEnabled) {
      processVideos();
    }
  }, 1000);
})();
