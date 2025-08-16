const btn = document.getElementById("scrapeBtn");
const statusEl = document.getElementById("status");

const profiles = [
  "https://www.linkedin.com/in/richadas02/",
  "https://www.linkedin.com/in/clomdy/",
  "https://www.linkedin.com/in/sharmakripa/",
];

btn.addEventListener("click", () => {
  statusEl.textContent = "Opening and scraping LinkedIn profiles...";

  profiles.forEach((url) => {
    chrome.tabs.create({ url, active: false }, (tab) => {
      const tabId = tab.id;

      const listener = (updatedTabId, changeInfo) => {
        if (updatedTabId === tabId && changeInfo.status === "complete") {
          chrome.scripting.executeScript(
            { target: { tabId }, files: ["content.js"] },
            () => {
              console.log("🚀 [popup.js] Injected content.js into:", url);
              chrome.tabs.onUpdated.removeListener(listener);

              setTimeout(() => chrome.tabs.remove(tabId), 5000);
            }
          );
        }
      };

      chrome.tabs.onUpdated.addListener(listener);
    });
  });

  statusEl.textContent = "All profiles opened. Scraping in progress!";
});
