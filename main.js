// const students = [
//   { name: "Quincy", percent: 96 },
//   { name: "Jason", percent: 84 },
//   { name: "Alexis", percent: 100 },
//   { name: "Sam", percent: 65 },
//   { name: "Katie", percent: 90 },
//   { name: "Anna", percent: 75 },
// ];
// function GetNamesByGrade(students, grade) {
//   return students
//     .filter((student) => {
//       let studentGrade;
//       if (student.percent >= 85) {
//         studentGrade = 5;
//       } else if (student.percent >= 70) {
//         studentGrade = 4;
//       } else if (student.percent >= 60) {
//         studentGrade = 3;
//       } else {
//         studentGrade = 2;
//       }
//       return studentGrade === grade;
//     })
//     .map((student) => student.name);
// }
// console.log(GetNamesByGrade(students, 5));

// ====================================================================================

// let sonlar = [1, 2, 3, 4, 5];
// let SonlarningKvadiratlari = sonlar.map((son) => son ** 2);
// console.log(SonlarningKvadiratlari);

// =====================================================================================

// let sozlar = ["rashidbek", "ozodbek", "boburjon", "xurshid"];

// let BoshHarflari = sozlar
//   .splice(" ")
//   .map((suz) => suz[0].toUpperCase())
//   .join("");
// console.log(BoshHarflari);

// ========================================================================================

// let people = [
//   { name: "John", age: 13 },
//   { name: "Mark", age: 56 },
//   { name: "Rachel", age: 45 },
//   { name: "Nate", age: 67 },
//   { name: "Jeniffer", age: 65 },
// ];

// let age = people.map((ages) => ages.age);

// let minage = Math.min(...age);
// let maxage = Math.max(...age);

// let a = maxage - minage;
// console.log(`eng yoshi kichigi ${minage}`);
// console.log(`eng yoshi kottasi  ${maxage}`);
// console.log(`ikkalasi orasidagi farqi ${a}`);

// ========================================================================================

// let sonlar = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// let JuftSonlar = sonlar.filter((juftson) => {
//   if (juftson % 2 === 0) return juftson;
// });

// let toqsonlar = sonlar.filter((toqson) => {
//   if (toqson % 2 !== 0) return toqson;
// });
// console.log(JuftSonlar);
// console.log(toqsonlar);

// =============================================================================================

let products = [
  {
    id: 6,
    name: "Smarthpone",
    price: 12000,
    rating: 4.5,
    discount: 20,
  },
  {
    id: 2,
    name: "Acer",
    price: 10000,
    rating: 4.3,
    discount: 10,
  },
  {
    id: 1,
    name: "Mac book",
    price: 17000,
    rating: 4.7,
    discount: 40,
  },
  {
    id: 4,
    name: "HP",
    price: 21000,
    rating: 4.1,
    discount: 30,
  },
  {
    id: 5,
    name: "Dell",
    price: 35000,
    rating: 4.9,
    discount: 30,
  },
];

// let NewRating = [...products].sort((a, b) => b.rating - a.rating);
// let bestProduct = NewRating[0];
// console.log(NewRating);

// ============================================================================================================

// let Newprice = [...products].sort((a, b) => a.price - b.price);
// let bestProduct = Newprice[0];
// console.log(Newprice);

// ===============================================================================================================

// let ProductsNames = products.map((products) => products.name);
// console.log(ProductsNames);

// ================================================================================================================

// let product = products.find((abs) => abs.id === 5);
// console.log(`name: ${product.name}`);

// ===============================================================================================================

// let product = products.filter((abs) => abs.id !== 4);

// console.log("Oldin:", products.length, "ta mahsulot");
// console.log("xozir esa:", product.length, "ta mahsulot");
// console.log(product);

// =============================================================================================================================

// function boshJoyBormi(str) {
//   return str.split("").some((char) => char === " ");
// }
// console.log(boshJoyBormi("Men Abdulaziz Programmerman"));

// ==============================================================================================================================
