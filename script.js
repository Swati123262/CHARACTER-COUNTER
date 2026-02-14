const textarea = document.getElementById("textarea");
const count = document.getElementById("count");
const progress = document.querySelector(".progress");

const maxLength = textarea.getAttribute("maxlength");

textarea.addEventListener("input", () => {

  let currentLength = textarea.value.length;
  count.textContent = currentLength;
  
let percentage = (currentLength / maxLength) * 100;
  progress.style.width = percentage + "%";

  // Color change logic
  if (percentage < 50) {
    progress.style.background = "#00ffcc";  // Green
  } 
  else if (percentage < 80) {
    progress.style.background = "#ffcc00";  // Yellow
  } 
  else {
    progress.style.background = "#ff4444";  // Red
  }
  
});
