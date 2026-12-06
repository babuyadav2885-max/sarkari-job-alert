
function searchJobs() {
  const input = document.getElementById("search");
  const heading = document.getElementById("jobs");

  if (!input || !heading) return;

  const search = input.value.toLowerCase().trim();

  function filter(job) {
    const text = job.textContent.toLowerCase();
    job.style.display = text.includes(search)
      ? "" : "none";
  }

  let job = heading.nextElementSibling;

  while (job) {
    if (job.id === "liveJobs") {
      job.querySelectorAll(".job-update")
        .forEach(filter);
    } else if (job.tagName === "P") {
      filter(job);
    } else {
      break;
    }

    job = job.nextElementSibling;
  }
}

const liveJobsBox = document.getElementById("liveJobs");

if (liveJobsBox) {
  new MutationObserver(searchJobs).observe(
    liveJobsBox, { childList: true }
  );
}


