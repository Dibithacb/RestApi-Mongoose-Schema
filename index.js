const express = require("express");
const postRouter = require("./routes/postRouter");
const app = express();

app.use(express.json());

const mongoose = require("mongoose");

main()
  .then(() => console.log("DB Connected......"))
  .catch((err) => console.log(err));

async function main() {
  await mongoose.connect(
    "mongodb+srv://dibitha123_db_user:BqpaqeEUu5hoOxiv@cluster0.m4ujkam.mongodb.net/postDB",
  );
}

app.use('/posts',postRouter)

const port = 3005;

app.get("/", (req, res) => {
  res.send("Server connected: DataBase Task");
});

app.use("/users", postRouter);
app.listen(port, () => {
  console.log("Server started");
});
