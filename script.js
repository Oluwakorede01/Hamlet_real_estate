function validate() {
  //Assume Client Name is Valid
  let isClientNameValid = true;

  // Assume Phone number is valid
  let isClientPhoneValid = true;

  //Assume Address is valid
  let isClientAddressValid = true;

  //Assume Email is valid
  let isClientEmailValid = true;

  //Assume Gender is valid
  let isClientGenderValid = false;

  //Assume properties is valid
  let isClientPropertyValid=true;

  //If name is empty
  if (document.getElementById("clientName").value == "") {
    // Name is false
    isClientNameValid = false;

    //tell client to enter namee
    document.getElementById("spnIsClientNameValid").innerHTML =
      "Please enter your name";

    //the warning message in color red
    document.getElementById("spnIsClientNameValid").style.color = "red";
  } else {
    // Name is valid
    isClientNameValid = true;
    //valid
    document.getElementById("spnIsClientNameValid").innerHTML = "Valid";
    // valid display in green
    document.getElementById("spnIsClientNameValid").style.color = "green";
  }

  //Phone number
  //if Phone is empty
  if (document.getElementById("clientPhone").value == "") {
    //Phone is false
    isClientPhoneValid = false;

    //please enter phone number
    document.getElementById("spnIsClientPhoneValid").innerHTML =
      "Please enter phone number";
    document.getElementById("spnIsClientPhoneValid").style.color = "red";
  }

  //testing if the phone number is correct with valid country code
  else if (
    !/^\+?[1-9]\d{5,14}$/.test(document.getElementById("clientPhone").value)
  ) {
    //phone number is incorrect
    isClientPhoneValid = false;

    //please enter correct phone number
    document.getElementById("spnIsClientPhoneValid").innerHTML =
      "Please enter phone correct number";
    document.getElementById("spnIsClientPhoneValid").style.color = "red";
  } else {
    //phone number is correct
    isClientPhoneValid = true;

    document.getElementById("spnIsClientPhoneValid").innerHTML = "valid";
    document.getElementById("spnIsClientPhoneValid").style.color = "green";
  }

  //Client address

  if (document.getElementById("clientAddress").value == "") {
    // address is false
    isClientAddressValid = false;

    //tell client to enter address
    document.getElementById("spnIsClientAddressValid").innerHTML =
      "Please enter your address";

    //the warning message in color red
    document.getElementById("spnIsClientAddressValid").style.color = "red";
  } else {
    // Name is valid
    isClientNameValid = true;
    //valid
    document.getElementById("spnIsClientAddressValid").innerHTML = "Valid";
    // valid display in green
    document.getElementById("spnIsClientAddressValid").style.color = "green";
  }

  // Email

  //If email is empty
  if (document.getElementById("clientEmail").value == "") {
    // email is false
    isClientNameValid = false;

    //tell client to enter email
    document.getElementById("spnIsClientEmailValid").innerHTML =
      "Please enter email address ";

    //the warning message in color red
    document.getElementById("spnIsClientEmailValid").style.color = "red";
  } else {
    // Name is valid
    isClientNameValid = true;
    //valid
    document.getElementById("spnIsClientEmailValid").innerHTML = "Valid";
    // valid display in green
    document.getElementById("spnIsClientEmailValid").style.color = "green";
  }

  //Gender

  if (
    document.getElementById("maleGender").checked != true &&
    document.getElementById("femaleGender").checked != true
  ) {
    //Gender is false
    isClientGenderValid = false;

    //tell client to enter namee
    document.getElementById("spnIsClientGenderValid").innerHTML =
      "Please select gender";

    //the warning message in color red
    document.getElementById("spnIsClientGenderValid").style.color = "red";
  } else {
    // Gender is true
    isClientNameValid = true;
    //valid
    document.getElementById("spnIsClientGenderValid").innerHTML = "Valid";
    // valid display in green
    document.getElementById("spnIsClientGenderValid").style.color = "green";
  }


  //property

  
  if (
    document.getElementById("selectProperty").value == "-1"
  ) {
    //property is false
    isClientGenderValid = false;

    //Enter property
    document.getElementById("spnIsClientPropertyValid").innerHTML =
      "Please select property";

    //the warning message in color red
    document.getElementById("spnIsClientPropertyValid").style.color = "red";
  } else {
    
    // Property is true
    isClientPropertyValid = true;
    //valid
    document.getElementById("spnIsClientPropertyValid").innerHTML = "Valid";
    // valid display in green
    document.getElementById("spnIsClientPropertyValid").style.color = "green";
  }








  //if isClientNameValid  or isClientPhone or isClientAddress or isClientEmailValid or isClientPropertyValid is false
  if (
    isClientNameValid == false ||
    isClientPhoneValid == false ||
    isClientAddressValid == false ||
    isClientEmailValid ||
    isClientGenderValid == false || isClientPropertyValid == false
  ) {
    //form should not submit
    return false;
    //form should submit
  } else {
    return true;
  }
}

//reset form and the warning
function formReset() {
  //reset Name
  document.getElementById("spnIsClientNameValid").innerHTML = "";
  //reset Phone
  document.getElementById("spnIsClientPhoneValid").innerHTML = "";
  document.getElementById("spnIsClientAddressValid").innerHTML = "";
  document.getElementById("spnIsClientEmailValid").innerHTML = "";
  document.getElementById("spnIsClientGenderValid").innerHTML = "";
   document.getElementById("spnIsClientPropertyValid").innerHTML = "";
     
}
