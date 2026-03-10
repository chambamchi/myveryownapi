require('dotenv').config()
const port = process.env.PORT;
const app = require("./app")


app.listener(port, () => {
    console.log(`Example app listening on port ${port}`);

});