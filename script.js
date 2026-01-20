document.getElementById("appointForm").addEventListener("submit", function (e) {
  e.preventDefault();
  document.getElementById("msg").style.display = "block";
});
// Get the rocket element
const rocket = document.getElementById("rocket");

// Add click event to scroll to the top
rocket.addEventListener("click", function () {
  window.scrollTo({
    top: 0,
    behavior: "smooth", // Smooth scroll
  });
});
