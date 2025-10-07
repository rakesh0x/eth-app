import express from "express";
import Jwt from "jsonwebtoken";
import { HDNodeWallet } from "ethers";
import { SEED } from "./config.js";
import { mnemonicToSeedSync } from "bip39";
import { Client } from "pg";

const client = new Client("postgres://postgres:ilovecharu@localhost:5432/postgres");
await client.connect();

const seed = mnemonicToSeedSync(SEED);
const app = express();
const privateKey = "new-secret-key";

app.use(express.json());

app.post("/signup", async (req, res) => {
  const { username, password } = req.body;

  const result = await client.query(
    "INSERT INTO binanceUsers (username, password, depositAddress, privateKey, balance) VALUES ($1, $2, $3, $4, $5) RETURNING id",
    [username, password, " ", " ", 0]
  );

  const userId = result.rows[0].id;

  const HDNode = HDNodeWallet.fromSeed(seed);
  const child = HDNode.derivePath(`m/44'/60'/0'/0/${userId}`);

  await client.query(
    "UPDATE binanceUsers SET depositAddress=$1, privateKey=$2 WHERE id=$3",
    [child.address, child.privateKey, userId]
  );

  console.log(child.address, child.privateKey);

  res.json({ userId, address: child.address });
});

app.listen(3000, () => console.log("Server running on port 3000"));
