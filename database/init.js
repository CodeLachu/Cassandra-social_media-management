const { client } = require("../config/cassandra");

async function initializeDatabase() {
  try {
    await client.execute(
      `CREATE TABLE IF NOT EXISTS users(
      user_id UUID PRIMARY KEY,name TEXT,email TEXT,age INT);`
    );
    console.log("Users table created");

     await client.execute(`CREATE TABLE IF NOT EXISTS posts(post_id UUID PRIMARY KEY,user_id UUID,content TEXT,created_at TIMESTAMP);
`);

await client.execute(`CREATE TABLE IF NOT EXISTS user_posts(user_id UUID,
    created_at TIMESTAMP,post_id UUID,content TEXT,PRIMARY KEY(user_id, created_at, post_id))WITH CLUSTERING ORDER BY (created_at DESC);`
  );
  console.log("Posts table and User_Posts table created");

    await client.execute(`
      CREATE TABLE IF NOT EXISTS comments(
      post_id UUID,
      created_at TIMESTAMP,
      comment_id UUID,
      user_id UUID,
      comment TEXT,
      PRIMARY KEY(post_id, created_at, comment_id)  
    )WITH CLUSTERING ORDER BY (created_at DESC);
`);
console.log("Comments table created");
  
  await client.execute(`CREATE TABLE IF NOT EXISTS likes(post_id UUID,user_id     UUID,liked_at TIMESTAMP,PRIMARY KEY(post_id,user_id));
`);
  console.log("Likes table created");

  await client.execute(`CREATE TABLE IF NOT EXISTS users_by_email(email TEXT PRIMARY KEY,user_id UUID,name TEXT,age INT);`);

    console.log("Second Users table created");
  } catch (error) {
    console.error(error);
  }
}

module.exports = initializeDatabase;