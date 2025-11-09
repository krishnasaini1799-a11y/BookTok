// script.js — DOMContentLoaded-safe, debug-friendly

document.addEventListener("DOMContentLoaded", () => {
  let books = [];
  let currentIndex = 0;
  const feed = document.getElementById("bookfeed");

  function showError(msg) {
    if (!feed) return console.error(msg);
    feed.innerHTML = `
      <section class="book-slide" style="background:#111; display:flex; align-items:center; justify-content:center;">
        <div class="summary-box" style="width:70%">
          <h2>Oops — something broke</h2>
          <p>${msg}</p>
          <p style="font-size:0.9rem; opacity:0.8">Open DevTools Console for details.</p>
        </div>
      </section>
    `;
    console.error(msg);
  }

  // function toEmbedSpotify(url) {
  //   if (!url) return "";
  //   try {
  //     const u = new URL(url);
  //     if (u.pathname.startsWith("/embed/")) return url;
  //     const parts = u.pathname.split("/").filter(Boolean);
  //     if (parts.length >= 2) {
  //       const kind = parts[0];
  //       const id = parts[1].split("?")[0];
  //       return `https://open.spotify.com/embed/${kind}/${id}`;
  //     }
  //     return url;
  //   } catch (err) {
  //     return url;
  //   }
  // }

  async function loadBooks() {
    try {
      const res = await fetch("books.json", { cache: "no-store" });
      if (!res.ok) {
        showError(`Failed to load books.json — status ${res.status}`);
        return;
      }
      books = await res.json();
      if (!Array.isArray(books) || books.length === 0) {
        showError("books.json is empty or malformed (expected an array).");
        return;
      }
      generateSlides();
    } catch (err) {
      showError("Network or parse error while loading books.json.");
      console.error(err);
    }
  }

  function generateSlides() {


    if (!feed) return;
    feed.innerHTML = "";
    const shuffled = books.slice().sort(() => Math.random() - 0.5);

    shuffled.forEach((book, i) => {
  const title = book.title || "Untitled";
  const summary = book.summary || "No summary provided.";
  const cover = book.cover || "";

  const slide = document.createElement("section");
  slide.className = "book-slide";
  slide.style.backgroundImage = cover ? `url('${cover}')` : "linear-gradient(#222,#111)";
  slide.setAttribute("data-index", i);

  const safeTitle = title.replace(/</g, "&lt;");
  const safeSummary = summary.replace(/</g, "&lt;");

 slide.innerHTML = `
  <div class="summary-box">
    <h2>${safeTitle}</h2>
    <p>${safeSummary}</p>
  </div>

  <div class="action-panel">
    <button class="action-btn like"><i class="fa-solid fa-thumbs-up"></i></button>
    <button class="action-btn dislike"><i class="fa-solid fa-thumbs-down"></i></button>
    <button class="action-btn share"><i class="fa-solid fa-share-nodes"></i></button>
    <button class="action-btn save"><i class="fa-solid fa-bookmark"></i></button>
  </div>

`;




      feed.appendChild(slide);
    });

    // ensure first slide visible
    const first = feed.querySelector(".book-slide");
    if (first) first.scrollIntoView({ behavior: "auto", block: "start" });
    currentIndex = 0;
  }

  // keyboard nav (keeps index in sync)
  window.addEventListener("keydown", (e) => {
    if (!feed) return;
    const slides = Array.from(feed.querySelectorAll(".book-slide"));
    if (!slides.length) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      currentIndex = Math.min(slides.length - 1, currentIndex + 1);
      slides[currentIndex].scrollIntoView({ behavior: "smooth", block: "start" });
    }
    if (e.key === "ArrowUp") {
      e.preventDefault();
      currentIndex = Math.max(0, currentIndex - 1);
      slides[currentIndex].scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });

  // touch swipe nav
  let touchStartY = 0;
  feed.addEventListener("touchstart", (e) => (touchStartY = e.changedTouches[0].screenY));
  feed.addEventListener("touchend", (e) => {
    const touchEndY = e.changedTouches[0].screenY;
    const delta = touchStartY - touchEndY;
    const threshold = 40;
    const slides = Array.from(feed.querySelectorAll(".book-slide"));
    if (!slides.length) return;
    if (delta > threshold) {
      currentIndex = Math.min(slides.length - 1, currentIndex + 1);
      slides[currentIndex].scrollIntoView({ behavior: "smooth", block: "start" });
    } else if (delta < -threshold) {
      currentIndex = Math.max(0, currentIndex - 1);
      slides[currentIndex].scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });

  loadBooks();


  // GLOBAL CLICK HANDLER for all dynamically generated buttons
document.addEventListener("click", (e) => {
  const likeBtn = e.target.closest(".like");
  const dislikeBtn = e.target.closest(".dislike");
  const shareBtn = e.target.closest(".share");

  // ❤️ like button toggle
  if (likeBtn) {
    likeBtn.classList.toggle("liked");
    // optional: make sure only one is active
    const siblingDislike = likeBtn.closest(".action-panel")?.querySelector(".dislike");
    if (siblingDislike) siblingDislike.classList.remove("disliked");
  }

  // 💀 dislike button toggle
  if (dislikeBtn) {
    dislikeBtn.classList.toggle("disliked");
    const siblingLike = dislikeBtn.closest(".action-panel")?.querySelector(".like");
    if (siblingLike) siblingLike.classList.remove("liked");
  }

  // 📤 share button copies summary
  if (shareBtn) {
    const slide = shareBtn.closest(".book-slide");
    if (!slide) return;
    const title = slide.querySelector("h2")?.innerText.trim() || "Untitled";
    const summary = slide.querySelector("p")?.innerText.trim() || "";
    const textToCopy = `📖 ${title}\n\n${summary}`;

    navigator.clipboard.writeText(textToCopy)
      .then(() => {
        // quick feedback
        shareBtn.style.color = "#4fe0b0";
        shareBtn.style.transform = "scale(1.2)";
        setTimeout(() => {
          shareBtn.style.color = "";
          shareBtn.style.transform = "";
        }, 500);
      })
      .catch(err => console.error("Clipboard copy failed:", err));
  }
});

});

// bubble hover thingy
// const bubble = document.querySelector('.music-bubble');
// bubble.addEventListener('click', () => {
//   bubble.classList.toggle('active');
// });



