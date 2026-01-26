// alert("Successful login")

let formSignUp = document.getElementById("signUp-form");
let formLogin = document.querySelector("#login_form");


// FUNCTION TO SIGN UP
const signUpUser = (e) => {
  e.preventDefault();

  let clearField = event.target;

  //Create FormData object
  const formData = new FormData(formSignUp);

  const email = formData.get("mail");
  const number = formData.get("number");
  const password = formData.get("pwd");
   console.log(email, number, password);
   
  if (!email || !number || !password) {
    alert("Redo");
    return;
  }

  // // Get existing users from localstorage
  const users = JSON.parse(localStorage.getItem("users")) || [];

  // // Check if user already exist
  const userExists = users.some(
    (user) =>
       user.email === email ||
       user.number === number ||
      user.password === password
  );

  if (userExists) {
    alert("already exist");
    return;
  }

  // Store new User
  users.push({ email, number, password });

  localStorage.setItem("users", JSON.stringify(users));

  clearField.reset(); 
  
};

document.addEventListener("DOMContentLoaded", () => {
  formSignUp.addEventListener("submit", signUpUser);
});

// Function TO Login UP
const login = (e) => {
  e.preventDefault();

  let clearField = event.target;

  //Create FormData object
  const formData = new FormData(formLogin);

  const email = formData.get("mail");
  const password = formData.get("pwd");

  // // Get existing users from localstorage
  const users = JSON.parse(localStorage.getItem("users")) || [];

  // // Check if user already exist
  const userExists = users.some(
    (user) => user.email === email && user.password === password
  );

  if (userExists) {
    alert("Suceesful loggin");
  } else {
    alert("wrong");
  }

  clearField.reset();
};
 
document.addEventListener("DOMContentLoaded", () => {
  formLogin.addEventListener("submit", login);
});
