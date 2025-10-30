// create a function to extract first name from full name

// name = "Sweta Kumari"
// OUTPUT = "Sweta"

// first split the string with " "
// get the first element of the array
// then print 

 function extractFirstName(name){
  const splitedName = name.split(" ");
  const firstName = splitedName[0];
  console.log(firstName);
 }

// extractFirstName("Sweta Kumari");


// Extract first name of these all names and print like 
// Sweta, Ritesh, ....

const names = [
  { name: "Sweta Kumari" },
  { name: "Ritesh Kumar" },
  { name: "Aarav Sharma" },
  { name: "Isha Patel" },
  { name: "Rohan Mehta" },
  { name: "Ananya Singh" },
  { name: "Karan Verma" },
  { name: "Sneha Reddy" },
  { name: "Vikram Chopra" },
  { name: "Neha Gupta" }
];

 const firstNames = names.map(person => {return person.name.split(" ")[0]});
 console.log(firstNames);