chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === "PROFILE_DATA") {
    console.log(" [background.js] Received profile JSON:", message.data);

    fetch("http://localhost:3000/profiles", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(message.data),
    })
      .then(async (res) => {
        const text = await res.text();
        console.log(" [background.js] Response status:", res.status);
        console.log(" [background.js] Raw response body:", text);
        return text ? JSON.parse(text) : {};
      })
      .then((savedProfile) => {
        console.log(" [background.js] Saved to backend:", savedProfile);
        sendResponse({ status: "success", data: savedProfile });
      })
      .catch((err) => {
        console.error(" [background.js] Error saving to backend:", err);
        sendResponse({ status: "error", error: err.toString() });
      });

    return true;
  }
});
