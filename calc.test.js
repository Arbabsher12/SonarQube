// calc.test.js
const { calc } = require('./calc');

test('calc with normal numbers', () => {
    expect(calc(1, 2, 3)).toBe(15); // 1*10 + 2 + 3 = 15
});

test('calc with a = 5', () => {
    expect(calc(5, 2, 3)).toBe(55); // 5*10 + 2 + 3 = 55
});



test('calc with negative numbers', () => {
    expect(calc(-1, 0, -5)).toBe(-15); // -1*10 + 0 + -5 = -15
});
