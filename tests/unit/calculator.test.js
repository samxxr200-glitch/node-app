const { add, subtract, multiply, divide, validateEmail } = require('../../src/utils/calculator');

describe('Calculator Utility Functions', () => {
    test('add should return sum of two numbers', () => {
        expect(add(2, 3)).toBe(5);
        expect(add(-1, 1)).toBe(0);
    });

    test('subtract should return difference of two numbers', () => {
        expect(subtract(5, 3)).toBe(2);
        expect(subtract(3, 5)).toBe(-2);
    });

    test('multiply should return product of two numbers', () => {
        expect(multiply(2, 3)).toBe(6);
        expect(multiply(0, 5)).toBe(0);
    });

    test('divide should return quotient of two numbers', () => {
        expect(divide(6, 3)).toBe(2);
        expect(divide(5, 2)).toBe(2.5);
    });

    test('divide should throw error when dividing by zero', () => {
        expect(() => divide(5, 0)).toThrow('Division by zero');
    });

    test('validateEmail should return true for valid emails', () => {
        expect(validateEmail('test@example.com')).toBe(true);
    });

    test('validateEmail should return false for invalid emails', () => {
        expect(validateEmail('invalid-email')).toBe(false);
    });
});