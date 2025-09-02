document.getElementById("contactForm").addEventListener("submit", function(event) {
  event.preventDefault();
  let name = document.getElementById("name").value;
  let query = document.getElementById("query").value;

  if (name && query) {
    alert("Thank you " + name + "! Your query has been submitted.");
    document.getElementById("contactForm").reset();
  } else {
    alert("Please fill out all fields.");
  }
});