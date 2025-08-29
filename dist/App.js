"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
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
let characters;
function fetchData() {
    return __awaiter(this, void 0, void 0, function* () {
        const response = yield fetch("http://localhost:3000/items");
        const sec_response = yield response.json();
        //console.log(sec_response);
        characters = sec_response;
        console.log(characters[5]);
    });
}
fetchData();
