// calc.js
function calc(a, b, c) {
    let x = 0; 

    if (a === 5) { // fixed comparison
        console.log("a is five!");
    }

    for (let i = 0; i < 10; i++) {
        x = x + a;
    }

    if (b > 10) {
        x = x + b;
    }

    return x + b + c; 
}

module.exports = { calc };
