import express from "express";
import routes from "./routes.js";

const app = express();
const port = 3000;
const host = "localhost";

app.use("/", routes);

// Contoh untuk parsing request body
// app.use(express.json());
// app.post('/login', (req, res) => {
//     const { username, password } = req.body;
//     res.send(`Welcome ${username}!`);
// });

app.listen(port, () => {
  console.log(`Server running at http://${host}:${port}`);
});
