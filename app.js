const express = require("express");
const { connectDB } = require("./config/cassandra");
const initializeDatabase = require("./database/init");
const userRoutes = require("./routes/userRoutes");
const postRoutes = require("./routes/postRoutes");
const commentRoutes = require("./routes/commentRoutes");
require("dotenv").config();

const app = express();

app.use(express.json());

async function startServer(){
  await connectDB();
  
  await initializeDatabase();
  
  app.listen(process.env.PORT, () => {
  
      console.log(`Server Running on ${process.env.PORT}`);
  });
}

app.get("/",(req,res) => {
  res.send("Welcome to Cassandra Social Media API");
});

app.use("/users", userRoutes);
app.use("/posts", postRoutes);
app.use("/comments", commentRoutes);

const errorHandler = require("./middleware/errorHandler");

app.use(errorHandler);

startServer();