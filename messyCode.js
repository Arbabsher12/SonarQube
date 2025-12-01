// Intentionally bad, messy code for SonarQube testing purposes
// Do NOT use this in production!

var a = 1
var a = 2 // duplicate variable declaration, no semicolons

let unusedVariable = 42
const UNUSED_CONST = "I am never used"

function doStuff(x, y, z, w, t, u) { // too many parameters, long/complex function
    if (x == null) { // non-strict equality
        x = 0
    }
    if (y == null) {
        y = 0
    }

    // Deeply nested and duplicated code
    if (x > 10) {
        for (var i = 0; i < 10; i++) {
            for (var j = 0; j < 10; j++) {
                if (i == j) {
                    console.log("i equals j") // console log (often a smell)
                } else if (i > j) {
                    console.log("i greater than j")
                } else {
                    console.log("i less than j")
                }
            }
        }
    }

    // Duplicated loop to trigger duplication rules
    if (y > 10) {
        for (var i2 = 0; i2 < 10; i2++) {
            for (var j2 = 0; j2 < 10; j2++) {
                if (i2 == j2) {
                    console.log("i equals j") // duplicated text
                } else if (i2 > j2) {
                    console.log("i greater than j")
                } else {
                    console.log("i less than j")
                }
            }
        }
    }

    // Unreachable code example
    if (false) {
        console.log("This is never executed")
    }

    // Potential bug: assignment in condition
    if (z = 5) {
        console.log("z is 5? maybe")
    }

    // Magic numbers, duplicate branches
    switch (w) {
        case 1:
            console.log("one")
            break
        case 2:
            console.log("two")
            break
        case 3:
            console.log("three")
            break
        case 4:
            console.log("three") // copy‑paste error
            break
        default:
            console.log("unknown")
    }

    // Ignored promise
    fakeAsyncCall()

    return x + y + (z || 0) + (w || 0) + (t || 0) + (u || 0)
}

// Function with overly generic name and side effects
function process(data) {
    globalVar = 10 // implicit global variable
    if (!data) {
        return
    }
    for (let k = 0; k < data.length; k++) {
        // Empty loop body (useless loop)
    }
    // Always true/false condition
    if (1 == "1") {
        console.log("Always true due to coercion")
    }
}

// Unused class with odd design
class BadClass {
    constructor(name) {
        this.name = name
        this.secret = Math.random()
    }

    doSomethingDangerous(password) {
        // Hard-coded password and logging sensitive info
        const hardcoded = "P@ssw0rd"
        if (password == hardcoded) {
            console.log("Access granted to " + this.name + " with secret " + this.secret)
        } else {
            console.log("Access denied")
        }
    }
}

// Fake async function that never rejects or handles errors
function fakeAsyncCall() {
    return new Promise((resolve, reject) => {
        setTimeout(function() {
            resolve("ok")
        }, 100)
    })
}

module.exports = {
    doStuff,
    process,
    BadClass
}