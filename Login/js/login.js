let userEmail = document.getElementById("user-email");
let userPass = document.getElementById("user-pass");
let addBtt = document.getElementById("btn-login");
let txtMessage = document.getElementById("message");

let users = JSON.parse(localStorage.getItem("Users")) || [];

function check() {
    let found = false;
    if (userEmail.value == '' || userPass.value == '') {
        txtMessage.innerHTML = "All inputs is required";
    } else {
        for (let i = 0; i < users.length; i++) {
            if (userEmail.value === users[i].email && userPass.value === users[i].pass) {
                var y = users[i].name;
                localStorage.setItem('userName', y);
                found = true;
                break
            }
        }
        if (found) {
            rest();
            location.href = '../home.html';
        } else {
            txtMessage.innerHTML = 'Try again'
        }
    }
}

function rest() {
    userEmail.value = '';
    userPass.value = '';
}

addBtt.addEventListener('click',check)