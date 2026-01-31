let stopAuto = false;

window.stopAutoConnect = () => {
  stopAuto = true;
  console.log(" Auto-connect stopped manually");
};

(async function autoConnect() {
  const delay = (ms) => new Promise(res => setTimeout(res, ms));

  let rounds = 0;

  while (rounds < 30 && !stopAuto) {
    rounds++;

    const connectButtons = [...document.querySelectorAll("button")]
      .filter(btn => btn.innerText.trim() === "Connect");

    for (const btn of connectButtons) {
      if (stopAuto) break;
      btn.scrollIntoView({ block: "center" });
      await delay(500);
      btn.click();
      await delay(1200);
    }

    const loadMoreBtn = [...document.querySelectorAll("button")]
      .find(btn => btn.innerText.toLowerCase().includes("load more"));

    if (loadMoreBtn && !stopAuto) {
      loadMoreBtn.click();
      await delay(3000);
    } else {
      window.scrollBy(0, window.innerHeight * 1.5);
      await delay(2000);
    }
  }

  console.log("Script finished or stopped");
})();
