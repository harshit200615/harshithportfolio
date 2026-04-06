const fs = require('fs');
const pdfParse = require('pdf-parse');

let dataBuffer = fs.readFileSync('./Hrshit kumar new cv 2 final 1.pdf');

pdfParse(dataBuffer).then(function(data) {
    console.log(data.text);
}).catch(function(err) {
    console.log("Error: " + err);
});
