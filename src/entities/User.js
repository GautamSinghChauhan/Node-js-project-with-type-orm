const { create } = require("node:domain");
const { EntitySchema } = require("typeorm");
const Userole = {
    ADMIN:"ADMIN",
    USER:"USER"

}

const User = new EntitySchema({
    name:"User",
    tableName:"users",
    columns: {
        id: {
            primary: true,
            type:"int",
            generated:"increment"
        },
        name: {
            type:"varchar"
        },
        email: {
            type:"varchar"
        },
        password: {
            type:"varchar"
        },
        role: {
            type:"enum",
            enum:["admin","user"],
            default:"user"
        },
        createdAt: {
            type:"timestamp",
           createDate: true, 
        },
        updatedAt: {
            type:"timestamp",
            createDate: true, 
        }
    },
    relations: {
        posts: {
            type:"one-to-many",
            target:"Post",
            inverseSide:"user"
        }
    }
})

module.exports = {User,Userole}