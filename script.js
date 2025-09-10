// Get elements
const dogBtn = document.getElementById("dogBtn");
const dogImage = document.getElementById("dogImage");

// Add event listener sa button
dogBtn.addEventListener("click", () => {
  fetch("https://dog.ceo/api/breeds/image/random")
    .then(response => response.json())
    .then(data => {
      dogImage.src = data.message; // palitan ang src ng <img>
    })
    .catch(error => {
      console.error("Error fetching dog image:", error);
    });
});
