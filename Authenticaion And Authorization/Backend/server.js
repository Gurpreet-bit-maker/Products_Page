let express = require("express");
let mongoose = require("mongoose");
let app = express();
let jwt = require("jsonwebtoken");
let cookieParser = require("cookie-parser");

require("dotenv").config();
let cors = require("cors");

async function main() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("connected with DataBase 👍");
  } catch (error) {
    console.log(error);
  }
}
main();

app.use(cookieParser());
app.use(express.json());
app.use(
  cors({
    origin: true,
    credentials: true,
  }),
);


app.get("/user/find", async (req, res) => {
  let { email } = req.body;
  try {
    let token = await jwt.sign({ email: email }, process.env.JWT_SECRET, {
      expiresIn: "1h",
    });
    let otherToken = await jwt.sign({email: email}, process.env.JWT_SECRET, {expiresIn: "7d"});

    if (!token) {
      return res.status(401).send("token not genrated");
    }

    console.log(token);
    console.log(otherToken);

    res.send("token is genrated ");
  } catch (error) {
    console.log(error);
  }
});



let authRoute = (req, res, next) => {
  try {
    let userData = req.headers["token-1"];

    console.log(userData);
  } catch (error) {
    console.log(error);
  }
};

app.get("/user/profile", authRoute, (req, res) => {
  try {
    res.send("access data");
  } catch (error) {
    console.log(error);
  }
});
app.listen(3000, () => {
  console.log("listining server on 3000...");
});
