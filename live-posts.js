import { db } from "./firebase-config.js";

import {
  collection,
  query,
  where,
  onSnapshot
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

const livePosts = document.getElementById("livePosts");

if (livePosts) {

  const postType = livePosts.dataset.postType;

  const labels = {
    "admit-card": "Download Admit Card",
    "result": "Check Result",
    "syllabus": "Download Syllabus",
    "answer-key": "Download Answer Key"
  };

  const q = query(
    collection(db, "jobs"),
    where("postType", "==", postType)
  );

  livePosts.textContent = "Loading...";

  onSnapshot(q, (snapshot) => {

    livePosts.replaceChildren();

    if (snapshot.empty) {
      livePosts.textContent = "No updates available.";
      return;
    }

    const posts = snapshot.docs.map(doc => doc.data());

    posts.sort((a, b) =>
      (b.createdAt?.seconds || 0) -
      (a.createdAt?.seconds || 0)
    );

    posts.forEach((post) => {

      const card = document.createElement("div");
      card.className = "job-update";

      const title = document.createElement("strong");
      title.textContent = post.title || "New Update";
      card.appendChild(title);

      const department = document.createElement("p");
      department.textContent =
        "Department: " + (post.department || "");
      card.appendChild(department);

      const addLink = (url, label) => {
        if (!url) return;

        try {
          const safeUrl = new URL(url);
          if (safeUrl.protocol !== "https:") return;

          const link = document.createElement("a");
          link.href = safeUrl.href;
          link.textContent = label;
          link.target = "_blank";
          link.rel = "noopener noreferrer";
          card.appendChild(link);
        } catch {
          return;
        }
      };

      addLink(post.notification, "Official Notification");
      addLink(post.applyLink, labels[postType] || "View Update");

      livePosts.appendChild(card);

    });

  }, () => {
    livePosts.textContent = "Unable to load updates.";
  });

}
