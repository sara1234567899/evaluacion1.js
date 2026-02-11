  // JavaScript Evaluation – IF / ELSE Practice

// Topics: variables, data types, operators, comparisons, logical operators


// --------------------------------------------------

// Task 1: Verificación de edad para descuento

// Estás creando un sistema de descuentos.

// - Declara una variable llamada edad.

// - Si la edad es mayor o igual a 60, muestra "Descuento aplicado".

// - De lo contrario, muestra "Sin descuento".

let edad = Number(prompt("Por favor ingrese su edad."));
if(edad>= 60){
    console.log("Descuento aplicado.");
}else{
    console.log("Sin descuento.");
}

// --------------------------------------------------

// Task 2: Número mayor

// Estás comparando dos números.

// - Declara dos variables llamadas num1 y num2.

// - Si num1 es mayor que num2, muestra "num1 es mayor".

// - De lo contrario, muestra "num2 es mayor o igual".
let num1 = Number(prompt("Ingrese el primer numero."));
let num2 = Number(prompt("Ingrese el segundo numero."));

if(num1< num2 || num2<num1){
    console.log("Num1 es mayor.");
}else{
    console.log("Num2 es mayor. ");
}


// --------------------------------------------------

// Task 3: Saldo mínimo

// Estás desarrollando una app bancaria.

// - Declara una variable llamada saldo.

// - Si el saldo es mayor o igual a 50,

// muestra "Transacción aprobada".

// - De lo contrario, muestra "Saldo insuficiente".
let saldo = 30;
if(saldo>=50){
    console.log("Transaccion aprobada.");
}else{
    console.log("Saldo insuficiente");
}


// Task 4: Disponibilidad de producto

// Estás creando un verificador de inventario.

// - Declara una variable llamada stock.

// - Si el stock es mayor que 0,

// muestra "Producto disponible".

// - De lo contrario, muestra "Producto agotado".
let stock = 12;
if(stock > 0){
    console.log("Producto disponible.");
}else{
    console.log("Producto agotado.");
}


// --------------------------------------------------

// Task 5: Estado de inicio de sesión

// Estás verificando si un usuario puede acceder a una plataforma.

// - Declara dos variables:

// isLoggedIn (boolean)

// hasSubscription (boolean)


// - Si el usuario ha iniciado sesión Y tiene una suscripción,

// muestra "Acceso permitido".

// - De lo contrario, muestra "Acceso denegado".
let isLoggedIn = false;
let hasSubscription = true;

if(isLoggedIn && hasSubscription){
    console.log("Acceso permitido.");
}else{
    console.log("Acceso denegado.");
}


// --------------------------------------------------

// Task 6: Weekend Check

// You are building a calendar app.

// - Declare a variable called day.

// - If the day is "Saturday" OR "Sunday",

// display "It's the weekend".

// - Otherwise, display "It's a weekday".
let calledDay = "Mondat";

if(calledDay === "Saturday" || calledDay==="Sunday"){
    console.log("It´s the weekend!!");
}else{
    console.log("It´s a weekday. ");
}


// --------------------------------------------------

// Task 7: Password Check

// You are coding a login system.

// - Declare a variable called password.

// - Check if the password is equal to "admin123".

// - If it is correct, display "Login successful".

// - Otherwise, display "Incorrect password".
let calledPassword =  (prompt("Please write the correct password"));

if(calledPassword === "admin123"){
    alert("Login successful.");
}else{
    alert("Incorrect password");
}


// --------------------------------------------------

// Task 8: Temperature Alert

// You are developing a weather app.

// - Declare a variable called temperature.

// - If the temperature is greater than 30, display "Hot weather".

// - Otherwise, display "Normal weather".
let calledTemperature = 10;

if(calledTemperature >=30){
    console.log("Hot weather.");
}else{
    console.log("Normal weather.");
}


// --------------------------------------------------

// Task 9: Exam Result

// A student has taken an exam.

// - Declare a variable called score.

// - If the score is greater than or equal to 60, display "Passed".

// - Otherwise, display "Failed".
let calledScore = 50;

if(calledScore >=60){
    console.log("Passed.");
}else{
    console.log("Failed. ");
}


// --------------------------------------------------

// Task 10: Username Validation

// You are validating a username.

// - Declare a variable called username.

// - If the username is NOT empty (username !== ""),

// display "Username valid".

// - Otherwise, display "Username cannot be empty".
let userName = (prompt("Please write the correct username"));

if(userName !=="Sara Elizabeth"){
    alert("Usename valid.");
}else{
    alert("UserName valid.");
}
