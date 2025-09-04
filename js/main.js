const person = {
  firstName: "",
  lastName: "",
  age: 20,
  phoneNumber: "",
  email: "",
  country: "",
  hobbie: "",
  password: "",
  confirmPass: "",

  getAllDetails: function () {
    return `
    <div class="details">
    <h1>Persona Information:</h1>
    <p>Full Name: <span>${this.firstName} ${this.lastName}</span></p>
    <p>Age: <span>${this.age}</span></p>
    <p>Phone Number: <span>${this.phoneNumber}</span></p>
    <p>Email: <span>${this.email}</span></p>
    <p>Country: <span>${this.country}</span></p>
    <p>Hobbie: <span>${this.hobbie}</span></p>
    <h4>Congratulations, your details are saved and secure with us</h4>
    </div>
    `;
  },
};
 console.log(person)

document.getElementById("updateForm").addEventListener("submit", function (e) {
  e.preventDefault();

  person.firstName = document.getElementById("firstName").value.trim();
  person.lastName = document.getElementById("lastName").value.trim();
  person.age = document.getElementById("age").value.trim();
  person.phoneNumber = document.getElementById("phoneNumber").value.trim();
  person.email = document.getElementById("email").value.trim();
  person.country = document.getElementById("country").value.trim();
  person.hobbie = document.getElementById("hobbie").value.trim();
  person.password = document.getElementById("password").value.trim();
  person.confirmPass = document.getElementById("confirmPass").value.trim();

  document.getElementById("displayDetails").innerHTML = person.getAllDetails();

  this.reset();
});

document.getElementById("displayButton").addEventListener("click", () => {
  const output = document.getElementById("displayDetails");

  if (person.firstName) {
    output.innerHTML = person.getAllDetails();
  } else {
    output.innerHTML = `<p style="font-size: 20px; color: red; text-decoration: underline;">Please register first. Thank You</p>`;
  }
});
