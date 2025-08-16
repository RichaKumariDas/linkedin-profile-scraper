(function () {
  console.log("[content.js] Loaded on:", window.location.href);

  function scrapeProfile() {
    try {
      const name =
        document.querySelector("h1.text-heading-xlarge")?.innerText?.trim() ||
        document.querySelector(".pv-text-details__left-panel h1")?.innerText?.trim() ||
        "";

      const bioLine =
        document.querySelector(".text-body-medium.break-words")?.innerText?.trim() ||
        document.querySelector(".pv-text-details__left-panel .text-body-medium")?.innerText?.trim() ||
        "";

      const location =
        document.querySelector("span.text-body-small.inline")?.innerText?.trim() ||
        document.querySelector(".pv-text-details__left-panel .text-body-small")?.innerText?.trim() ||
        "";

      const about =
        document.querySelector("#about")?.nextElementSibling?.innerText?.trim() ||
        "";

      const followerEl = [...document.querySelectorAll("span")].find(el =>
        el.innerText?.includes("followers")
      );
      const followerCount = followerEl
        ? parseInt(followerEl.innerText.replace(/[^\d]/g, ""), 10)
        : 0;

      const connectionEl = [...document.querySelectorAll("span")].find(el =>
        el.innerText?.includes("connections")
      );
      const connectionCount = connectionEl
        ? parseInt(connectionEl.innerText.replace(/[^\d]/g, ""), 10)
        : 0;

      return {
        name,
        bio: bioLine,   
        location,
        about,
        followerCount,
        connectionCount,
        url: window.location.href,
      };
    } catch (err) {
      console.error(" [content.js] Error scraping profile:", err);
      return {};
    }
  }

  function waitAndScrape(retries = 10) {   
    const data = scrapeProfile();

    if (!data.name && retries > 0) {
      console.warn(" [content.js] Name not found, retrying...", retries);
      setTimeout(() => waitAndScrape(retries - 1), 1500);
      return;
    }

    console.log(" [content.js] Sending profile data:", data);

    chrome.runtime.sendMessage({ type: "PROFILE_DATA", data }, (response) => {
      if (chrome.runtime.lastError) {
        console.error("[content.js] Message error:", chrome.runtime.lastError.message);
      } else {
        console.log("[content.js] Response from background:", response);
      }
    });
  }

  setTimeout(() => waitAndScrape(), 2000);
})();
