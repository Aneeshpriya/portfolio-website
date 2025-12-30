
function validateForm() {
  var name = document.getElementById("name-field");
  var email = document.getElementById("email-field");
  var subject = document.getElementById("subject-field");
  var message = document.getElementById("message-field");

  if(name.value.trim() === "") {
    alert("Name is required");
    name.focus();
    return false;
  }

  if(email.value.trim() === "") {
    alert("Email is required");
    email.focus();
    return false;
  }

  var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if(!emailPattern.test(email.value)) {
    alert("Enter a valid email");
    email.focus();
    return false;
  }

  if(subject.value.trim() === "") {
    alert("Subject is required");
    subject.focus();
    return false;
  }

  if(message.value.trim() === "") {
    alert("Message is required");
    message.focus();
    return false;
  }

  alert("Form submitted successfully ✅");
  return false; // prevent actual submission
}
