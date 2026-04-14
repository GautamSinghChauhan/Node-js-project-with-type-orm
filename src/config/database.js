require('reflect-metadata');
const { DataSource } = require("typeorm");
const {User} = require("../entities/User");
const {Post} = require("../entities/Post");

const AppDataSource= new DataSource({
    type:"mysql",
    host:process.env.DB_HOST,
    port:process.env.DB_PORT,
    username:process.env.DB_USERNAME,
    password:process.env.DB_PASSWORD,
    database:process.env.DB_NAME,
    synchronize:true,
    logging:false,
    entities:[User,Post]
});

// console.log(AppDataSource);

module.exports={AppDataSource}