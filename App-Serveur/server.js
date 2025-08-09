const express = require("express");
const mongoose = require("mongoose");
var cors = require("cors");

const app = express();
app.use(cors());

/*app.use(cors({
    origin: 'http://localhost:3000',
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
}));*/
// Middleware pour le parsing JSON
app.use(express.json());

// Connexion à MongoDB

// Connexion à MongoDB Atlas (cloud)
/*mongoose.connect('mongodb+srv://user:pwd@cluster0.yhmwexg.mongodb.net/?retryWrites=true&w=majority', {
    useNewUrlParser: true,
    useUnifiedTopology: true,
});*/

// Routes
//Auth
const authRouter = require("./routes/authRoutes");
app.use("/auth", authRouter);
//video

const videoRouter = require("./routes/videoRoutes");
app.use("/videoRouter", videoRouter);

// Démarrage du serveur
const PORT = 3010;
app.listen(PORT, () => {
  console.log("Le serveur écoute au port 3010!");
  mongoose
    .connect("mongodb://localhost:27017/tuto", {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    })
    .then(() => {
      console.log("Connexion avec MongoDB réussie!");
    })
    .catch((err) => console.log("La connexion à MongoDB a échoué!", err));
});
