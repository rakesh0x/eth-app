import { SHA256 } from "bun";
import express from "express";
import Jwt from "jsonwebtoken"
import { HDNodeWallet, Wallet} from "ethers"
import { SEED } from "./config";
import { mnemonicToSeedSync } from "bip39";


const seed = mnemonicToSeedSync(SEED);
const app = express();
const privateKey = "new-secret-key";

app.use(express.json());

app.post("/signup", (req, res) => {
    const UserId = 1;
    const HDNode = HDNodeWallet.fromSeed(seed);
    
    const child = HDNode.derivePath(`m/44'/60'/${UserId}'/0`);

    console.log(child)
    // const username = req.body.username;
    // const password = req.body.password;

    // if(!username || password) {
    //     alert("username and password required");
    // }

    // const token = Jwt.sign({ username, password }, privateKey, { algorithm: "HS256" });
    // res.status(200).json({ token });

    res.json({
        UserId
    })
});

app.get("/depositAddress/:username", (req, res) => {
    
})

app.listen(3000);