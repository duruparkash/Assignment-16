var array = JSON.parse(localStorage.getItem("array")) || [];

function showForm(type) {
  console.log(type);
  if (type === "signin") {
    document.getElementById("signForm").style.display = "block";
    document.getElementById("loginForm").style.display = "none";
  } else {
    document.getElementById("signForm").style.display = "none";
    document.getElementById("loginForm").style.display = "block";
  }
}

function submitButton() {
  var input_1 = document.getElementById("input1").value;
  var input_2 = document.getElementById("input2").value;

  if (input_1 === "" || input_2 === "") {
    alert("Please enter details first!");
    return;
  }

  var users = {
    email: input_1,
    password: input_2,
  };

  array.push(users);
  localStorage.setItem("array", JSON.stringify(array));

  alert("User Signed Up Successfully!");

  document.getElementById("input1").value = "";
  document.getElementById("input2").value = "";
}

function logInSubmit() {
  var loginEmail = document.getElementById("emaill").value;
  var loginPassword = document.getElementById("passs").value;

  var userFound = false;

  for (var i = 0; i < array.length; i++) {
    if (array[i].email === loginEmail && array[i].password === loginPassword) {
      userFound = true;
      break;
    }
  }

  if (userFound) {
    alert("Login complete");
  } else {
    alert("Sign up first or check your details");
  }
}
