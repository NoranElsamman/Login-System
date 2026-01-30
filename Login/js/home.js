let welcomeMsg = document.getElementById("welcome-msg");
let logoutBtn = document.getElementById("btn-logout");

let y = localStorage.getItem('userName');

welcomeMsg.innerHTML = `Welcome ${y}`;


logoutBtn.addEventListener("click", function () {
  localStorage.removeItem("userName");
});