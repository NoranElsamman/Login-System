let userName = document.getElementById("user-name");
let userEmail = document.getElementById("user-email");
let userPass = document.getElementById("user-pass");
let addBtt = document.getElementById('btn-signup');
let txtMessage = document.getElementById('message');

let users = JSON.parse(localStorage.getItem("Users")) || [];

let nameReg = /^[A-Za-z]{3,}/;
let emailReg = /^[A-Za-z0-9]+@[a-zA-Z0-9]+\.[a-zA-Z]{2,}$/;
let passReg = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}/;

function testReg() {
    let isName = nameReg.test(userName.value);
    let isEmail = emailReg.test(userEmail.value);
    let isPass = passReg.test(userPass.value);
    if (userName.value === '' || userEmail.value === '' || userPass.value === '') {
        txtMessage.innerHTML = 'All inputs is required';
        return false
    } else if (!isName) {
        txtMessage.innerHTML = "Invalid Name";
        return false;
    }
    else if (!isEmail) {
            txtMessage.innerHTML = "Invalid Email";
            return false
    }
    else if (!isPass) {
      txtMessage.innerHTML = "Invalid Password";
      return false;
    }
    else if (isName && isEmail && isPass) {
      return true;
    } 
    
}

function existUser() {
    for (let i = 0; i < users.length; i++) {
        if (users[i].email === userEmail.value) {
            txtMessage.innerHTML = 'Email already exists';
            return false;
        }
    }
    return true
}

function rest() {
    userName.value = '';
    userEmail.value = '';
    userPass.value = '';
}

function addUser() {
    if (testReg() && existUser()) {
    let user = {
        name: userName.value,
        email: userEmail.value,
        pass: userPass.value
    }
    users.push(user);
    localStorage.setItem("Users", JSON.stringify(users));
    rest();
    location.href = "../index.html";
}
}

addBtt.addEventListener('click',addUser)