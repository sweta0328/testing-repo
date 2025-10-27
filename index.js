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

extractFirstName("Sweta Kumari");