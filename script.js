document.getElementById("regForm").addEventListener("submit", function(e) {
    e.preventDefault(); // Prevent page reload

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let phone = document.getElementById("phone").value;
    let dob = document.getElementById("dob").value;
    let gender = document.getElementById("gender").value;
    let msg = document.getElementById("successMsg");

    if (name === "" || email === "" || phone === "" || dob === "" || gender === "") {
        msg.style.color = "red";
        msg.innerText = "Please fill all fields!";
        return;
    }

    msg.style.color = "green";
    msg.innerText = "Registration Successful!";
});
