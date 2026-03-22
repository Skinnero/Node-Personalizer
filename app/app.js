const fs = require('fs');

const genders = ['M', 'F'];
const maleNames = ["Jan", "Piotr", "Michał", "Tomasz", "Paweł"]
const femaleNames = ["Anna", "Katarzyna", "Agnieszka", "Magdalena", "Natalia"]
const lastNames = ["Kamiński", "Lewandowski", "Zieliński", "Szymański", "Woźniak"]
const minAge = 18
const maxAge = 78
const people = []

const randChoice = function (arr) {
  const arrLength = arr.length - 1
  return arr.at(Math.round(Math.random() * arrLength));
}

for (let i = 0; i < 20; i++) {
  let person = {}
  person.gender = randChoice(genders)
  if (person.gender === 'M') {
    person.firstName = randChoice(maleNames)
  } else {
    person.firstName = randChoice(femaleNames)
  }
  person.lastName = randChoice(lastNames)
  person.age = Math.floor(Math.random() * (maxAge - minAge - 1)) + minAge
  people.push(person)
}

fs.writeFile('people.json', JSON.stringify(people), (err) => {
  if (err) throw err("Something went wrong")
  console.log("File has been successfully generated! Check people.json")
})