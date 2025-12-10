// 1. Initializing Personal Info
///////////////////////////////////////////////////////////////////////////////////////////////
let firstName = "Vahe";
let lastName = "Ohanyan";
let birthYear = 2004;
let currentYear = 2025;
let isStudent = true;
let hobbies = ["Playing Chess", "Watching Movies", "Hiking"];
let contact = {
  email: "ohanyanv703",
  phone: "+37477500099",
  city: "Yerevan",
};
let ageString = "25";
let ageNumber = 25;

////////////////////////////////////////////////////////////////////////////////
// 2. Log Personal Information
////////////////////////////////////////////////////////////////////////////////
console.log(
  `Hi, my name is ${firstName} ${lastName}.I live in ${contact.city}.`
);
console.log(
  `I am ${currentYear - birthYear} years old and currently ${
    isStudent ? "a student" : "not a student"
  }.`
);

//////////////////////////////////////////////////////////////////////////////////////
// 3. Type Comparsion
//////////////////////////////////////////////////////////////////////////////////////
console.log(ageNumber == ageString);
console.log(ageNumber === ageString);
console.log(typeof ageNumber, typeof ageString);

////////////////////////////////////////////////////////////////////////////////////////
// 4. Score and Grade
/////////////////////////////////////////////////////////////////////////////////////////
let score = 92;
let grade;
if (score >= 90 && score <= 100) {
  grade = "A";
} else if (score >= 80 && score <= 89) {
  grade = "B";
} else if (score >= 70 && score <= 79) {
  grade = "C";
} else if (score >= 60 && score <= 69) {
  grade = "D";
} else {
  grade = "F";
}
/////////////////////////////////////////////////////////////////////
// 5. Switch Cases on Grade
/////////////////////////////////////////////////////////////////////
switch (grade) {
  case "A":
    console.log("excellent work!");
    break;
  case "B":
    console.log("Good job!");
    break;
  case "C":
    console.log("Keep improving.");
    break
  case "D":
    console.log("Try harder.");
    break;
  case "F":
    console.log("Needs serious effort.");
    break
}

//////////////////////////////////////////////////////////////////
// 6. Ternary Operation on grade
grade === "A" || grade === "B" || grade === "C"
  ? console.log("You passed.")
  : console.log("You failed.");
