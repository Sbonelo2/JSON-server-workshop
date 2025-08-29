import axios from "axios";

axios
  .get("http://localhost:3000/meta")
  .then(function (response) {
    // handle success
    console.log(response);
  })
  .catch(function (error) {
    // handle error
    console.log(error);
  });


