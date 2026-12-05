
function searchJobs() {
    let search = document.getElementById("search")
        .value.toLowerCase().trim();

    let job = document.getElementById("jobs")
        .nextElementSibling;

    while (job && job.tagName === "P") {
        let text = job.textContent.toLowerCase();

        job.style.display = text.includes(search)
            ? "" : "none";

        job = job.nextElementSibling;
    }
}
