const cassandra = require("cassandra-driver");
require("dotenv").config();

const client = new cassandra.Client({
  contactPoints: [process.env.CASSANDRA_HOST],
  localDataCenter: "datacenter1",
  keyspace: process.env.KEYSPACE,
});

async function connectDB() {
  try{
    await client.connect();
    console.log("Connected to Cassandra");
  }catch(error)
  {
    console.error("Cassandra Connection Error", error);
  }
}

module.exports = {
  client,
  connectDB,
};