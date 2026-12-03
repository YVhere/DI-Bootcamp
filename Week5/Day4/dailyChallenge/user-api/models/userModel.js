const db = require("../config/db.js");

// Add a user with a transaction: insert into users AND hashpwd together
function createUser(user, hashedPassword) {
    return db.transaction(async (trx) => {
        const newUser = await trx("users")
            .insert({
                email: user.email,
                username: user.username,
                first_name: user.first_name,
                last_name: user.last_name
            })
            .returning("*");

        await trx("hashpwd").insert({
            username: user.username,
            password: hashedPassword
        });

        return newUser[0];
    });
}

function getPasswordByUsername(username) {
    return db("hashpwd").where({ username: username }).first();
}

function getUserByUsername(username) {
    return db("users").where({ username: username }).first();
}

function getAllUsers() {
    return db("users").select("*").orderBy("id");
}

function getUserById(id) {
    return db("users").where({ id: id }).first();
}

function updateUser(id, data) {
    return db("users").where({ id: id }).update(data).returning("*");
}

module.exports = {
    createUser,
    getPasswordByUsername,
    getUserByUsername,
    getAllUsers,
    getUserById,
    updateUser
};