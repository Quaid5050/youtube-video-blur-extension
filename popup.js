// Popup script to control the blue video feature
document.addEventListener('DOMContentLoaded', function() {
  const toggle = document.getElementById('toggle');
  const status = document.getElementById('status');

  // Load current state
  chrome.storage.sync.get(['blueVideoEnabled'], function(result) {
    const isEnabled = result.blueVideoEnabled !== false; // Default to enabled
    toggle.checked = isEnabled;
    updateStatus(isEnabled);
  });

  // Handle toggle change
  toggle.addEventListener('change', function() {
    const isEnabled = toggle.checked;
    chrome.storage.sync.set({ blueVideoEnabled: isEnabled }, function() {
      updateStatus(isEnabled);
      
      // Notify content script to update immediately
      chrome.tabs.query({ active: true, currentWindow: true }, function(tabs) {
        if (tabs[0] && tabs[0].url && tabs[0].url.includes('youtube.com')) {
          chrome.tabs.sendMessage(tabs[0].id, { 
            action: 'toggleBlueFilter', 
            enabled: isEnabled 
          });
        }
      });
    });
  });

  function updateStatus(isEnabled) {
    if (isEnabled) {
      status.textContent = 'Active';
      status.className = 'status-text';
    } else {
      status.textContent = 'Inactive';
      status.className = 'status-text off';
    }
  }
});

