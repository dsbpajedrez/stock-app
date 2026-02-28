import { DataSourceOptions } from "typeorm";

export const databaseConfig :DataSourceOptions = {
    type: "postgres",
    host: process.env.DB_HOST || "localhost",
    port: parseInt(process.env.DB_PORT || "5432"), 
    username: process.env.DB_USER || "postgres",
    password: process.env.DB_PASSWORD || "ajedrez",
    database: process.env.DB_NAME || "myapp",
    entities: [__dirname + "/../**/*.entity{.ts,.js}"],
    synchronize: true,
    logging: process.env.NODE_ENV === 'development',
}
