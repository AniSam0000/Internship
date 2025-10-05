// 1. Find the button element in the HTML using its ID.
const myButton = document.getElementById("alertButton");

// 2. Add an "event listener" that waits for a 'click'.
myButton.addEventListener("click", function () {
  // 3. When the button is clicked, show an alert message.
  alert("Yay! You clicked the button! 🎉");
});
