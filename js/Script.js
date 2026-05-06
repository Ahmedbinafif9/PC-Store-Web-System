var FnameError = document.getElementById('fname_error');
var LnameError = document.getElementById('lname_error');
var Emailerror = document.getElementById('email_error');
var Usernameerror = document.getElementById('Username_error');
var Passworderror = document.getElementById('password_error');


function usernamevalid(){

    var name = document.getElementById('username').value.trim();

    if(name.length == 0 ){
        Usernameerror.innerHTML = 'Username is required';
        return false;
    }

    if(!name.match (/^[A-za-z\[0-9]*$/)){
        Usernameerror.innerHTML='only English letters';
        return false;
    }

    Usernameerror.innerHTML='<i class="fa-solid fa-square-check" style="color: #41cd0e;"></i>';
    return true;
}

function passwordvalid(){

    var pass = document.getElementById('password').value;

    if(pass.length == 0 ){
        Passworderror.innerHTML = 'Password is required';
        return false;
    }

    if(pass.length < 6){
        Passworderror.innerHTML ='Password must be longer than 6 characters';
        return false;
    }

    if(pass.length > 30){
        Passworderror.innerHTML='Password must be less than 30 characters';
        return false;
    }

    if(!pass.match (/^[A-za-z0-9@$#]*$/)){
        Passworderror.innerHTML='only [A-Z , a-z , 0-9 , @ , # , $]';
        return false;
    }

    Passworderror.innerHTML='<i class="fa-solid fa-square-check" style="color: #41cd0e;"></i>';
    return true;
}

function firstnamevalid(){

    var Fnamei = document.getElementById('fname').value;

    if(Fnamei.length == 0 ){
        FnameError.innerHTML = 'first name is required';
        return false;
    }

    if(!Fnamei.match (/^[A-za-z]*$/)){
        FnameError.innerHTML='only English letters';
        return false;
    }

    FnameError.innerHTML='<i class="fa-solid fa-square-check" style="color: #41cd0e;"></i>';
    return true;
}


function lastnamevalid(){

    var lnamei = document.getElementById('lname').value;

    if(lnamei.length == 0 ){
        LnameError.innerHTML = 'Last name is required';
        return false;
    }

    if(!lnamei.match (/^[A-Za-z]*$/)){
        LnameError.innerHTML='only English letters';
        return false;
    }

    LnameError.innerHTML='<i class="fa-solid fa-square-check" style="color: #41cd0e;"></i>';
    return true;
}

function emailvalid(){

    var eemail = document.getElementById('email_').value;

    if(eemail.length == 0 ){
        Emailerror.innerHTML = 'Email is required';
        return false;
    }

    if(!eemail.match (/^[A-Za-z\._\-[0-9]*[@][A-Za-z]*[\.][a-z]{2,4}$/)){
        Emailerror.innerHTML='Email invalid';
        return false;
    }

    Emailerror.innerHTML='<i class="fa-solid fa-square-check" style="color: #41cd0e;"></i>';
    return true;
}

function ham(){
    const hamburger = document.querySelector(".hamburger");
    hamburger.onclick = function() {
        navBar = document.querySelector(".nav-bar");
        navBar.classList.toggle("active");
    }
}

            
/*************** JSON BACKEND******************/
document.getElementById("myform").addEventListener("submit", function (e) {
    //prevent form submission
    e.preventDefault();
  
    //reading user input
    let FName = document.getElementsByName("FName")[0].value;
    let LName = document.getElementsByName("LName")[0].value;
    let gender = document.getElementsByName("gender")[0].value;
    let date = document.getElementsByName("date")[0].value;
    let email = document.getElementsByName("email")[0].value;
    let Language = document.getElementsByName("Language")[0].value;
  
  
  
    //sending AJAX request
    fetch("/process", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ FName: FName, LName: LName, gender: gender, date: date, email: email, Language: Language }),
    })
      .then(function (response) {
        if (response.ok) {
          //parsing
          return response.json();
        } else {
          throw new Error("Ops, we have a problem connecting to our backend.");
        }
      })
      .then(function (result) {
        if (result.status) {
          //print okay message
          document.getElementById("msg").innerHTML =
            "<span style='color:green'>Thank you, your message has been received.</span>";
        } else {
          throw new Error(result.err);
        }
      })
      .catch(function (error) {
        document.getElementById("msg").innerHTML =
          "<span style='color:red'>" + error + "</span>";
      });
  });
  