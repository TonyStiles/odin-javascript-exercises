// const people = [
//       {
//         name: "Carly",
//         yearOfBirth: 1942,
//         yearOfDeath: 1970,
//       },
//       {
//         name: "Ray",
//         yearOfBirth: 1962,
//         yearOfDeath: 2011,
//       },
//       {
//         name: "Jane",
//         yearOfBirth: 1912,
//         yearOfDeath: 1941,
//       },

const findTheOldest = function(people) {
    let yearNow = new Date().getFullYear();
    people.sort((a,b) => ((b.yearOfDeath ?? yearNow) - b.yearOfBirth) - ((a.yearOfDeath ?? yearNow) - a.yearOfBirth) );
    console.log(people);
    return people[0];
};

// Do not edit below this line
module.exports = findTheOldest;
