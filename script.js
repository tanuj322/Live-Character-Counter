const textarea = document.getElementById("message");
const count = document.getElementById("count");
const max = 150;

textarea.addEventListener("input", () => {
    const length = textarea.value.length;
    count.textContent = `${length}/${max}`;

    // Color feedback
    if (length > 120 && length < max) {
        count.className = "count warn";
    } else if (length === max) {
        count.className = "count danger";
    } else {
        count.className = "count";
    }
});
