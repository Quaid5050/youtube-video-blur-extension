// Background service worker for the extension
chrome.runtime.onInstalled.addListener(function() {
  // Set default state to enabled
  chrome.storage.sync.set({ blueVideoEnabled: true });
});

// Listen for messages from content script or popup
chrome.runtime.onMessage.addListener(function(request, sender, sendResponse) {
  if (request.action === 'getState') {
    chrome.storage.sync.get(['blueVideoEnabled'], function(result) {
      sendResponse({ enabled: result.blueVideoEnabled !== false });
    });
    return true; // Will respond asynchronously
  }
});

