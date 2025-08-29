// /import axios from "axios";
// const axios = require("axios");
fetch("http://localhost:3000/items")
  .then(function (response) {
    // handle success
    console.log(response);
  })
  .catch(function (error) {
    // handle error
    console.log(error);
  });
// Want to use async/await? Add the `async` keyword to your outer function/method.
// async function getUser() {
//   try {
//     const response = await axios.get('/user?ID=12345');
//     console.log(response);
//   } catch (error) {
//     console.error(error);
//   }

// let characters: ["silo", "gwala", "masuku"];
// // console.log(characters[0])
// characters = data;
// console.log([1])

let characters: any[];
async function fetchData() {
  const response = await fetch("http://localhost:3000/items");
  const sec_response = await response.json();
  //console.log(sec_response);
  characters = sec_response;
  console.log(characters[5]);
}
fetchData();
