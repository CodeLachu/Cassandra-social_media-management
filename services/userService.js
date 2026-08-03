const cassandra = require("cassandra-driver");
const { client } = require("../config/cassandra");

const createUser = async (name, email, age) => {

    // Check whether email already exists
    const checkQuery = `
        SELECT *
        FROM users_by_email
        WHERE email = ?
    `;

    const existingUser = await client.execute(
        checkQuery,
        [email],
        { prepare: true }
    );

    if (existingUser.rowLength > 0) {
        throw new Error("Email already exists");
    }

    const userId = cassandra.types.Uuid.random();

    const queries = [

        {

            query: `
                INSERT INTO users
                (user_id, name, email, age)
                VALUES (?, ?, ?, ?)
            `,

            params: [
                userId,
                name,
                email,
                age
            ]

        },

        {

            query: `
                INSERT INTO users_by_email
                (email, user_id, name, age)
                VALUES (?, ?, ?, ?)
            `,

            params: [
                email,
                userId,
                name,
                age
            ]

        }

    ];

    await client.batch(
        queries,
        {
            prepare: true
        }
    );

    return userId;

};

const getUser = async (userId) => {

    const query = `
        SELECT *
        FROM users
        WHERE user_id = ?
    `;

    const result = await client.execute(
        query,
        [userId],
        {
            prepare: true
        }
    );

    return result.rows;

};

const deleteUser = async (userId) => {

    const getUserQuery = `
        SELECT *
        FROM users
        WHERE user_id = ?
    `;

    const result = await client.execute(
        getUserQuery,
        [userId],
        {
            prepare: true
        }
    );

    if (result.rowLength === 0) {
        throw new Error("User not found");
    }

    const email = result.rows[0].email;

    const queries = [

        {

            query: `
                DELETE
                FROM users
                WHERE user_id = ?
            `,

            params: [userId]

        },

        {

            query: `
                DELETE
                FROM users_by_email
                WHERE email = ?
            `,

            params: [email]

        }

    ];

    await client.batch(
        queries,
        {
            prepare: true
        }
    );

};

module.exports = {

    createUser,

    getUser,

    deleteUser

};