//create Server
const express = require("express");
const app = express();

//Static Routing
app.use("/", express.static("./Html"))

//HTML routing
const { check, validationResult } = require("express-validator");
let formValidation = getFormValidation();
app.use(express.urlencoded({ extended:false}));
app.post("/process", formValidation, (request, response) => {
  //reading form data
  //POST = request.body.name
  //GET = request.query.name
  const errors = validationResult(request);
  let msg = "";
  if (!errors.isEmpty()) {
    msg = "<h1>Sorry, we found validation erros with your submission</h1> <p> <a href='index.html'>Click here</a> to return to the form.</p>";
    response.send(msg);
  } else {
    //no errors
    const FName = request.body.FName;
    const LName = request.body.LName;
    const gender = request.body.gender;
    const date = request.body.date;
    const email = request.body.email;
    const Language = request.body.Language;
    adduser(FName,LName,gender,date,email,Language);
    msg = "<h1>Thank you, we got your message " +
            FName +
            ".</h1><p> <a href='index.html'>Click here</a> to return to the form.</p>";
    response.send(msg);
  }
   });


//server
const port = 4000;
app.listen(port,()=>{
    console.log("Server is running on port "+ port);
});


function adduser(FName,LName,gender,date,email,Language){
    //connection
    const mysql = require("mysql2");
    let db = mysql.createConnection({
        host: "127.0.0.1",
        user: "root",
        password: "root",
        port: "3306",
        database: "ProjectDB",
    });

    db.connect(function (err) {
        //sql command
        let sql = `INSERT INTO user (FName,LName,gender,date,email,Language) VALUES ('${FName}', '${LName}', '${gender}', '${date}', '${email}', '${Language}')`;
        db.query(sql, function (err, result) {
            if (err) throw err;
            console.log("1 record has been added");
            //close connection
            db.end();
        });
    });
}
function getFormValidation() {
    return [
      check("FName")
        .isLength({ min: 1, max: 100 })
        .withMessage("First name must be between 1 and 100 chars.") //length
        .isString() //datatype
        .withMessage("First name must be a string")
        .matches("[A-Za-z]+") //format
        .withMessage("First name must consist of letters only")
        .trim()
        .escape(),
      check("LName")
        .isLength({ min: 1, max: 100 })
        .withMessage("Last name must be between 1 and 100 chars.") //length
        .isString() //datatype
        .withMessage("Last name must be a string")
        .matches("[A-Za-z]+") //format
        .withMessage("Last name must consist of letters only")
        .trim()
        .escape(),
      check("gender")
        .custom((val) => {
            const whitelist = ["male", "female"];
            if (whitelist.includes(val)) return true;
            return false;
            })
        .withMessage("Selection is not from the provided list")
        .trim()
        .escape(), 
      
      
      check("email")
        .isEmail()
        .withMessage("Email must be in the format x@y.z")
        .trim()
        .escape(),
      check("Language")
        .custom((val) => {
          const whitelist = ["Arabic", "English", "French"];
          if (whitelist.includes(val)) return true;
          return false;
        })
        
    ];
  }
  