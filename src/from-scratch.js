// find
const getUserById = (users, id) => { 
  return users.find((element) => element.id === id)
};

// findIndex
const getIndexOfApple = (food) => {
  return food.findIndex((element) => element.name === "apple")
 };

// reduce
const getSquaredTotal = (arr) => {
  return arr.reduce((accumulator, current) => {
    return accumulator + current * current;
  }, 0);
};

// every
const hasOnlyEvenNumbers = (arr) => {
  if (arr.length === 0) return false; 
  return arr.every((num) => num % 2 === 0);
};


// some
const anyGreaterThan10 = (arr) => {
  return arr.some(num => num > 10);
};

// Use your judgement to decide which array method to use!
const roundAll = (arr) => arr.map((n) => Math.round(n));

const onlyStrings = (arr) => arr.filter((v) => typeof v === "string");

const stringsToLength = (arr) => arr.map((s) => s.length);

const totalGreaterThanGiven = (arr, n) =>
  arr.reduce((sum, x) => sum + x, 0) > n;

const numberOfLongWords = (words) => words.filter((w) => w.length > 4).length;

const numberOfCharacters = (str) => {
  const counts = {};
  for (const ch of str) counts[ch] = (counts[ch] || 0) + 1;
  return counts;
};

const removeJerkFromCompany = (people) => {
  const i = people.findIndex((p) => p.personality === "jerk");
  if (i !== -1) people.splice(i, 1);
};

const chosenCoordinates = (coords, target) =>
  coords.find(([a, b]) => a + b === target);

// Sorting Functions
const sortWords = (words) => [...words].sort();

const sortNumbers = (nums) => [...nums].sort((a, b) => a - b);

const sortNumbersBetter = (nums, isDescending = false) =>
  [...nums].sort((a, b) => (isDescending ? b - a : a - b));

const sortUsersByOrder = (users) =>
  [...users].sort((a, b) => a.order - b.order);

const sortUsersByName = (users) =>
  [...users].sort((a, b) => (a.name > b.name ? 1 : a.name < b.name ? -1 : 0));

module.exports = {
  getUserById,
  getSquaredTotal,
  hasOnlyEvenNumbers,
  getIndexOfApple,
  numberOfCharacters,
  anyGreaterThan10,
  roundAll,
  removeJerkFromCompany,
  onlyStrings,
  chosenCoordinates,
  stringsToLength,
  totalGreaterThanGiven,
  numberOfLongWords,
  sortWords,
  sortNumbers,
  sortNumbersBetter,
  sortUsersByOrder,
  sortUsersByName,
};
