/* 
JavaScript is a programming language that deals with objects with their methods & attributes oftenly.

It is commonly used in:
    • Browser interactivity: Validating forms, animating elements, copying text to the clipboard, and handling clicks or media playback.
    • Live data updates: Fetching data or sending HTTP requests without reloading the page (via fetch/Ajax or WebSockets).
    • Local storage: Saving user preferences or app state in web storage or IndexedDB.
    • Outside the browser: Building servers, APIs, CLI tools, and scripts with Node.js, or desktop/mobile apps via frameworks like Electron and React Native
*/


/* ============================================================= */

/* Multi-word built-in methods & attributes in JS are written under the convention of having the first letter of part1 small 
   & the first letter of other parts capital */

/* ============================================================= */

/* 
HTML elements can be styled using JS & is written this way:
  * Selecting the element in the document => document.querySelector("selector")
  * Specifying the "style" attribute of the element (treated as an object in JS) => document.querySelector("selector").style
  * Specifying the property to set its value => document.querySelector("selector").style.propertyName
  * Assign the a value to the property (treated as an attribute of the object "style") => document.querySelector("selector").style.propertyName = value;
*/

/* ============================================================= */


/*
  - window.alert() => An alert appears on the this page's window from up
  - document.write() => Overwrites the <body>'s content with what is between the parentheses
  - console.log() =>   Outputs to the console / terminal when using node.js

  Syntax
*/

window.alert("Hello From JS File"); // "alert" is now replaced with pop-ups that are styled using CSS & appear using JS but alert is a bad practice

document.write("<h1>Hello <span>Page</span></h1>"); 

console.log("Hello From JS File");

/* 
window, document & console are treated as objects & alert, write, log as methods
*/


/* ============================================================= */


/*
  Console Methods
  - log => Logs / Saves its content message in the console
  - error => Throws an error
  - table => Builds a table from an array of indeces & their corresponding values

  Web API

  A console can be styled using CSS & to specify to part to style we put a directive (%c) to specify what to style
*/

console.log("Log");
console.error("Error");
console.table(["Osama", "Ahmed", "Sayed"]);

console.log("Hello From %cJS %cFile", "color: red; font-size: 40px", "color: blue; font-size: 40px"); // Styling reads the styling & applies it to the corresponding %c in order


/* ============================================================= */

/*
  ES6 (ECMAScript 2015) = a version standardized by Ecma International for writting JS in a unified way with other standard ways for other langs
*/

var myName = "Osama";
console.log("Hello " + myName);

console.log(`Hello ${myName}`); // This follows ES6