console.log("Background worker running");

// Example: Listen for messages from popup/content
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  console.log("Message received in background:", message);
  sendResponse({ status: "ok" });
});
