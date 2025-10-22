import "reflect-metadata";
import { DataSource } from "typeorm";
import { Personaje } from "./entity/Personaje";
import { Monstruo } from "./entity/Monstruo";
import { Objeto } from "./entity/Objeto";

export const AppDataSource = new DataSource({
  type: "mssql",
  host: "localhost",
  port: 3307,
  username: "root",
  password: process.env["nts-rpg"],
  database: "partyleveling",
  synchronize: true, // ⚠ solo en desarrollo
  logging: false,
  entities: [Personaje, Monstruo, Objeto],
  options: { encrypt: false } // necesario si usás SQL Server local
});