// Content script to apply blue filter to YouTube videos
(function() {
  'use strict';

  let isEnabled = false;
  const styleId = 'youtube-blue-video-style';

  // Function to apply blue filter
  function applyBlueFilter() {
    // Remove existing style if any
    removeBlueFilter();

    if (!isEnabled) return;

    // Create style element
    const style = document.createElement('style');
    style.id = styleId;
    style.textContent = `
      /* Target the video element and apply blue filter */
      video.video-stream,
      video.html5-main-video,
      .html5-video-container video,
      #movie_player video {
        filter: sepia(100%) saturate(200%) hue-rotate(180deg) brightness(0.9) !important;
        -webkit-filter: sepia(100%) saturate(200%) hue-rotate(180deg) brightness(0.9) !important;
      }
    `;
    document.head.appendChild(style);
  }

  // Function to remove blue filter
  function removeBlueFilter() {
    const existingStyle = document.getElementById(styleId);
    if (existingStyle) {
      existingStyle.remove();
    }
  }

  // Load saved state
  chrome.storage.sync.get(['blueVideoEnabled'], function(result) {
    isEnabled = result.blueVideoEnabled !== false; // Default to enabled
    applyBlueFilter();
  });

  // Listen for changes from popup
  chrome.storage.onChanged.addListener(function(changes, areaName) {
    if (changes.blueVideoEnabled) {
      isEnabled = changes.blueVideoEnabled.newValue;
      applyBlueFilter();
    }
  });

  // Listen for messages from popup
  chrome.runtime.onMessage.addListener(function(request, sender, sendResponse) {
    if (request.action === 'toggleBlueFilter') {
      isEnabled = request.enabled;
      applyBlueFilter();
    }
  });

  // Watch for dynamically loaded videos (YouTube is a SPA)
  const observer = new MutationObserver(function(mutations) {
    if (isEnabled) {
      applyBlueFilter();
    }
  });

  // Start observing when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function() {
      observer.observe(document.body, {
        childList: true,
        subtree: true
      });
      applyBlueFilter();
    });
  } else {
    observer.observe(document.body, {
      childList: true,
      subtree: true
    });
    applyBlueFilter();
  }
})();

