const express = require("express");
const mysql = require("mysql2");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// MySQL Connection
const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "", // XAMPP default
    database: "nexa_audio"
});

db.connect((err) => {
    if (err) {
        console.log("Database connection failed:", err);
    } else {
        console.log("Connected to MySQL");
    }
});

// REGISTER API
app.post("/register", (req, res) => {
    const { name, email, password, confirm_password } = req.body;

    if (password !== confirm_password) {
        return res.json({ message: "Passwords do not match!" });
    }

    const sql = "INSERT INTO users (name, email, password) VALUES (?, ?, ?)";
    
    db.query(sql, [name, email, password], (err, result) => {
        if (err) {
            return res.json({ message: "Email already exists!" });
        }

        res.json({ message: "Registration successful!" });
    });
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});


// LOGIN API

app.post("/login", (req,res)=>{

    const {email, password} = req.body;

    const sql = "SELECT * FROM users WHERE email=? AND password=?";

    db.query(sql,[email,password],(err,result)=>{

        if(err){
            res.json({message:"Database error"});
        }

        if(result.length > 0){
            res.json({message:"Login successful"});
        }else{
            res.json({message:"Invalid email or password"});
        }

    });

});


// ADD TO CART API

app.post("/add-to-cart", (req,res)=>{

    const {product_name, price, quantity} = req.body;

    const sql = "INSERT INTO cart (product_name,price,quantity) VALUES (?,?,?)";

    db.query(sql,[product_name,price,quantity],(err,result)=>{

        if(err){
            console.log(err);
            res.json({message:"Error adding to cart"});
        }else{
            res.json({message:"Product added to cart"});
        }

    });

});

