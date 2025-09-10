// part1

console.log("First message");

setTimeout(() => {
  console.log("Second message (after 2 seconds)");
}, 2000);

console.log("Third message");

// part2
fetch("https://api.adviceslip.com/advice")
  .then(response => response.json()) 
  .then(data => {
    console.log("Here's your advice:", data.slip.advice);
  })
  .catch(error => {
    console.error("Error fetching advice:", error);
  });

  // dog api

  fetch("https://dog.ceo/api/breeds/image/random")
  .then(response => response.json())
  .then(data => {
    console.log("Random Dog Image URL:", data.message);
  })
  .catch(error => console.error(error));

  // Bored API – Random activity
fetch("https://www.boredapi.com/api/activity")
  .then(response => response.json())
  .then(data => {
    console.log("Try this activity:", data.activity);
  })
  .catch(error => console.error(error));

// Quotable API – Random quote
fetch("https://api.quotable.io/random")
  .then(response => response.json())
  .then(data => {
    console.log(`Quote: "${data.content}" — ${data.author}`);
  })
  .catch(error => console.error(error));

  //part3
  async function getQuote() {
  try {
    const response = await fetch("https://api.quotable.io/random");
    const data = await response.json();
    console.log(`Quote: "${data.content}" — ${data.author}`);
  } catch (error) {
    console.error("Error fetching quote:", error);
  }
}

getQuote();

