function validateEmail() {
    const email = document.getElementById("email").value;
    console.log(email);
    const valid = email.includes("@");
    if (!valid) {
      alert("Email is bad. Fix it!");
    }
    return valid;
}

function validateName() {
    const name = document.getElementById("fname").value;
    console.log(email);
    const valid = lenght(name) > 2;;
    if (!valid) {
      alert("Name is bad. Fix it!");
    }
    return valid;
  }