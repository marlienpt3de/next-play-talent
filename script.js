document.getElementById("signupForm").addEventListener("submit", function(e) {
  e.preventDefault();

  // Save signup state
  localStorage.setItem("isSignedUp", "true");
  localStorage.setItem("hasPaid", "true");

  // Redirect after signup/payment
  window.location.href = "dashboard.html";
});
const sportSelect = document.getElementById("sport");
const otherSportWrapper = document.getElementById("otherSportWrapper");
const otherSportInput = document.getElementById("otherSport");

sportSelect.addEventListener("change", () => {
  if (sportSelect.value === "other") {
    otherSportWrapper.style.display = "block";
    otherSportInput.required = true;
  } else {
    otherSportWrapper.style.display = "none";
    otherSportInput.required = false;
    otherSportInput.value = "";
  }
});
