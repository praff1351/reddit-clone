import { MikroORM } from "@mikro-orm/core";
import { __prod__ } from "./constants";
import type { PostgreSqlDriver } from "@mikro-orm/postgresql";
import {Post} from "./entities/Post";

const main = async () => {
  const orm = await MikroORM.init<PostgreSqlDriver>({
    entities:[Post],
    dbName: "lireddit",
    driver: PostgreSqlDriver,   
    debug: !__prod__,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    host: process.env.DB_HOST,
    port: 5432,
  });

  const fork = orm.em.fork();

  const post = fork.create(Post, {title: "My First Post 1"});
  await fork.persistAndFlush(post);

  console.log('--------sql2--------')
  await fork.getDriver().nativeInsert(Post, {title: "My First Post 2" })
  
};


main().catch((err)=>{

  console.error(err);
});