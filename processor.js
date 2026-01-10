
const queryString=window.location.search;


const queryStringParams=new URLSearchParams(queryString);



document.write("Full Name:" + " ", queryStringParams.get("clientName") + "<br>")

document.write("Phone Number:" + " ", queryStringParams.get("clientPhone")+ "<br>")

document.write("Home Address:" + " ", queryStringParams.get("clientAddress")+ "<br>")

document.write("Email:" + " ", queryStringParams.get("clientEmail")+ "<br>")

document.write("Gender:" + " ", queryStringParams.get("cltGender")+ "<br>")

document.write("Property:" + " ", queryStringParams.get("properties")+ "<br>")