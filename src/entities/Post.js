const { EntitySchema } = require("typeorm");

const Post = new EntitySchema({
  name: "Post",
  tableName: "posts",

  columns: {
    id: {
      primary: true,
      type: "int",
      generated: true,
    },
    title: {
      type: "varchar",
    },
    content: {
      type: "text",        // Lamba content ke liye varchar ki jagah text use karte hain
    },
    isPublished: {
      type: "boolean",
      default: true,
    },
    createdAt: {
      type: "timestamp",
      createDate: true,
    },
    updatedAt: {
      type: "timestamp",
      updateDate: true,
    },
  },

  relations: {
    author: {
      type: "many-to-one",  // Many posts ek user ke ho sakte hain
      target: "User",
      inverseSide: "posts", // User entity mein "posts" se connected
      eager: true,          // Post fetch karte waqt automatically author ka data bhi aayega
      joinColumn: true,
    },
  },
});

module.exports = { Post };