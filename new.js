const button = document.getElementById("reveal-btn"); //Returns a DOM object representing the button
const paragraph = document.getElementById("secret-text"); //Finds the paragraph element using its id

button.addEventListener("click", function () { //addEventListener attaches an event listener to the button
  paragraph.textContent = "JavaScript is running!"; //Replaces the text inside the <p> element
  button.textContent = "Done!"; //Changes the text inside the button
});

// Variable declared without let, var, or const
x = 10;
console.log("Non-strict x:", x);

function testNonStrict() {
  y = 20; // becomes global
}
testNonStrict();
console.log("Non-strict y:", y);

// Explanation:
// Variables without declaration become global
// This can cause bugs and conflicts

(function () { // Used to isolate strict mode
  "use strict"; // Enables strict mode inside this function only

  let a = 10;
  console.log("Strict a:", a);

  function testStrict() {
    let b = 20;
    console.log("Strict b:", b);
  }
  testStrict();

})();

// Explanation:
// a) Non-strict allows accidental globals
// b) Strict mode throws errors for undeclared variables
// c) Developers prefer strict mode for safety and cleaner code

//PERSONALIZED WELCOME SYSTEM
function welcomeUser(name = "Ali", isMember = false) { //Function declaration with default parameters
  if (isMember === true && name === "Ali") {
    console.log("Welcome back, VIP Guest!");
  } else if (isMember === true) {
    console.log(`Welcome back, VIP ${name}!`);
  } else {
    console.log(`Hello and welcome, ${name}!`);
  }
}

welcomeUser("Ali", true);
welcomeUser("Bob", false);
welcomeUser(undefined, true);
welcomeUser();

//GRADE CALCULATOR WITH FEEDBACK
function getGradeAndComment(score) {
  let grade;
  let comment;

  if (score >= 90) {
    grade = "A";
    comment = "Outstanding! Keep it up!";
  } else if (score >= 80) {
    grade = "B";
    comment = "Very good - room to reach A";
  } else if (score >= 70) {
    grade = "C";
    comment = "Good effort - aim higher next time";
  } else if (score >= 60) {
    grade = "D";
    comment = "Passing - but needs improvement";
  } else {
    grade = "F";
    comment = "You need to study more";
  }

  return { grade, comment };
}

// Test cases
console.log(getGradeAndComment(95));
console.log(getGradeAndComment(85));
console.log(getGradeAndComment(72));
console.log(getGradeAndComment(60));
console.log(getGradeAndComment(45));
