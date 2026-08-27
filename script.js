const budgetInput = document.querySelector("#budget");
const budgetRange = document.querySelector("#budgetRange");
const viewsOut = document.querySelector("#viewsOut");
const postsOut = document.querySelector("#postsOut");
const cpmOut = document.querySelector("#cpmOut");

const formatter = new Intl.NumberFormat("en-IN");

function updateCalculator(value) {
  const budget = Math.max(10000, Math.min(1000000, Number(value) || 100000));
  const views = Math.round((budget / 100) * 1000);
  const posts = Math.max(10, Math.round(views / 8333));
  const cpm = Math.round((budget / views) * 1000);

  budgetInput.value = budget;
  budgetRange.value = budget;
  viewsOut.textContent = formatter.format(views);
  postsOut.textContent = formatter.format(posts);
  cpmOut.textContent = `₹${formatter.format(cpm)}`;
}

if (budgetInput && budgetRange) {
  budgetInput.addEventListener("input", (event) => updateCalculator(event.target.value));
  budgetRange.addEventListener("input", (event) => updateCalculator(event.target.value));
  updateCalculator(100000);
}

document.querySelectorAll("form").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const note = form.querySelector(".form-note");
    note.textContent =
      form.id === "clipperForm"
        ? "Application noted. Clip8 will review your profile for verification."
        : "Demo request noted. Clip8 will contact you at hello@clip8.in.";
    form.reset();
    if (budgetInput) {
      updateCalculator(budgetInput.value);
    }
  });
});
