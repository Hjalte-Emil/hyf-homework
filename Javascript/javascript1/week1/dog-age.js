const dogYearOfBirth = 2017;
const dogYearFuture = 2027;
const dogYear = dogYearFuture - dogYearOfBirth;
const shouldShowResultInDogYears = true; // boolean

let dogAge;

if (shouldShowResultInDogYears) {
    dogAge = `Your dog will be ${dogYear * 7} dog years old in ${dogYearFuture}`;
} else {
    dogAge = `Your dog will be ${dogYear} human years old in ${dogYearFuture}`;
}

console.log(dogAge);