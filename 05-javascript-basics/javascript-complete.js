/**
 * JavaScript Basics Complete Example
 * Complete implementation of fundamental JavaScript concepts
 */

// =============================================================================
// VARIABLES & SCOPE - const, let, var
// =============================================================================

// Function-scoped variable (hoisted)
var globalVar = 'I am function-scoped and hoisted';

// Block-scoped variable (not hoisted)
let globalLet = 'I am block-scoped';

// Block-scoped constant (not hoisted, immutable binding)
const globalConst = 'I am block-scoped and constant';

// Scope demonstration
function scopeDemo() {
    console.log('=== Scope Demonstration ===');
    
    if (true) {
        var varInBlock = 'var is function-scoped';
        let letInBlock = 'let is block-scoped';
        const constInBlock = 'const is block-scoped';
        
        console.log('Inside block:', { varInBlock, letInBlock, constInBlock });
    }
    
    console.log('Outside block - var accessible:', varInBlock);
    // console.log('Outside block - let accessible:', letInBlock); // ReferenceError
    // console.log('Outside block - const accessible:', constInBlock); // ReferenceError
    
    return varInBlock;
}

// =============================================================================
// JAVASCRIPT TYPES
// =============================================================================

// Primitive types
const stringExample = 'Hello, World!';
const numberExample = 42;
const booleanExample = true;
const undefinedExample = undefined;
const nullExample = null;
const symbolExample = Symbol('unique');
const bigintExample = 9007199254740991n;

// Object types
const objectExample = {
    name: 'John Doe',
    age: 30,
    isStudent: false
};

const arrayExample = [1, 'two', true, null, { nested: 'object' }];

const functionExample = function() {
    return 'I am a function';
};

// Type checking
function checkTypes() {
    console.log('=== Type Checking ===');
    console.log('typeof string:', typeof stringExample);
    console.log('typeof number:', typeof numberExample);
    console.log('typeof boolean:', typeof booleanExample);
    console.log('typeof undefined:', typeof undefinedExample);
    console.log('typeof null:', typeof nullExample); // 'object' - JavaScript quirk
    console.log('typeof symbol:', typeof symbolExample);
    console.log('typeof bigint:', typeof bigintExample);
    console.log('typeof object:', typeof objectExample);
    console.log('typeof array:', typeof arrayExample); // 'object'
    console.log('typeof function:', typeof functionExample);
    
    // Better array check
    console.log('Array.isArray(arrayExample):', Array.isArray(arrayExample));
}

// =============================================================================
// FUNCTIONS - Declarative, Expression, Arrow
// =============================================================================

// Function Declaration (hoisted - can be called before declaration)
function declarativeFunction(name, age) {
    return `Hello, ${name}! You are ${age} years old.`;
}

// Function Expression (not hoisted - must be declared before use)
const expressionFunction = function(a, b) {
    return a + b;
};

// Arrow Function (concise syntax, lexical 'this' binding)
const arrowFunction = (x, y) => {
    return x * y;
};

// Arrow function with single parameter (parentheses optional)
const singleParamArrow = num => {
    return num * num;
};

// Arrow function with implicit return (no curly braces)
const implicitReturnArrow = (a, b) => a - b;

// Demonstrate different function types
function functionDemo() {
    console.log('=== Function Types ===');
    console.log('Declarative:', declarativeFunction('Alice', 25));
    console.log('Expression:', expressionFunction(5, 3));
    console.log('Arrow:', arrowFunction(4, 6));
    console.log('Single Param Arrow:', singleParamArrow(7));
    console.log('Implicit Return Arrow:', implicitReturnArrow(10, 3));
}

// =============================================================================
// CALLBACKS & HIGHER-ORDER FUNCTIONS
// =============================================================================

// Higher-order function that accepts a callback
function higherOrderFunction(data, callback) {
    console.log('Processing data:', data);
    const result = callback(data);
    console.log('Callback result:', result);
    return result;
}

// Callback functions
const callbackFunction1 = function(data) {
    return `Processed: ${data.toUpperCase()}`;
};

const callbackFunction2 = (data) => {
    return `Modified: ${data.split('').reverse().join('')}`;
};

// Using callbacks
function callbackDemo() {
    console.log('=== Callbacks & Higher-Order Functions ===');
    higherOrderFunction('hello world', callbackFunction1);
    higherOrderFunction('javascript', callbackFunction2);
    
    // Anonymous callback
    higherOrderFunction('anonymous', function(data) {
        return `Anonymous: ${data.length} characters`;
    });
    
    // Arrow function callback
    higherOrderFunction('arrow', (data) => `Arrow: ${data.charAt(0)}`);
}

// Function factory (function that returns another function)
function functionFactory(multiplier) {
    return function(number) {
        return number * multiplier;
    };
}

// Using function factory
const double = functionFactory(2);
const triple = functionFactory(3);

function factoryDemo() {
    console.log('=== Function Factory ===');
    console.log('Double 5:', double(5));
    console.log('Triple 4:', triple(4));
}

// =============================================================================
// JAVASCRIPT OBJECTS
// =============================================================================

const person = {
    // Properties
    firstName: 'John',
    lastName: 'Doe',
    age: 30,
    isEmployed: true,
    hobbies: ['reading', 'swimming', 'coding'],
    address: {
        street: '123 Main St',
        city: 'Anytown',
        zipCode: '12345'
    },
    
    // Methods
    getFullName: function() {
        return `${this.firstName} ${this.lastName}`;
    },
    
    introduce: function() {
        return `Hi, I'm ${this.getFullName()} and I'm ${this.age} years old.`;
    },
    
    // Arrow function method (be careful with 'this')
    getAge: () => {
        // 'this' doesn't work as expected in arrow functions in objects
        return 'Arrow functions don\'t bind this properly in objects';
    }
};

function objectDemo() {
    console.log('=== Object Manipulation ===');
    
    // Dot notation access
    console.log('First name (dot):', person.firstName);
    console.log('City (nested dot):', person.address.city);
    
    // Bracket notation access
    console.log('Last name (bracket):', person['lastName']);
    const prop = 'age';
    console.log('Age (dynamic bracket):', person[prop]);
    
    // Method calls
    console.log('Full name:', person.getFullName());
    console.log('Introduction:', person.introduce());
    
    // Add properties dynamically
    person.email = 'john.doe@example.com';
    person['phone'] = '555-0123';
    
    console.log('Added email:', person.email);
    console.log('Added phone:', person.phone);
    
    // Delete properties
    delete person.phone;
    console.log('Phone after deletion:', person.phone); // undefined
    
    // Object methods
    console.log('Object keys:', Object.keys(person));
    console.log('Object values:', Object.values(person));
    console.log('Object entries:', Object.entries(person));
}

// =============================================================================
// JAVASCRIPT ITERATORS
// =============================================================================

const testArray = [1, 2, 3, 4, 5];
const testObject = { a: 1, b: 2, c: 3, d: 4 };

function iteratorDemo() {
    console.log('=== JavaScript Iterators ===');
    
    // for...in loop (iterates over enumerable properties)
    console.log('for...in over object:');
    for (let key in testObject) {
        console.log(`  ${key}: ${testObject[key]}`);
    }
    
    console.log('for...in over array (not recommended):');
    for (let index in testArray) {
        console.log(`  ${index}: ${testArray[index]}`);
    }
    
    // for...of loop (iterates over iterable values)
    console.log('for...of over array:');
    for (let value of testArray) {
        console.log(`  Value: ${value}`);
    }
    
    console.log('for...of over string:');
    for (let char of 'hello') {
        console.log(`  Char: ${char}`);
    }
    
    // forEach method (array method)
    console.log('forEach with function:');
    testArray.forEach(function(item, index) {
        console.log(`  Index ${index}: ${item}`);
    });
    
    console.log('forEach with arrow function:');
    testArray.forEach((item, index) => {
        console.log(`  [${index}] = ${item}`);
    });
}

// =============================================================================
// ARRAY METHODS - forEach, map, filter, sort, reduce
// =============================================================================

const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const names = ['Alice', 'bob', 'Charlie', 'diana', 'Eve'];
const products = [
    { name: 'Laptop', price: 999, category: 'Electronics' },
    { name: 'Phone', price: 599, category: 'Electronics' },
    { name: 'Book', price: 15, category: 'Education' },
    { name: 'Headphones', price: 199, category: 'Electronics' }
];

function arrayMethodsDemo() {
    console.log('=== Array Methods ===');
    
    // forEach - execute function for each element (no return value)
    console.log('forEach - log each number:');
    numbers.forEach((num, index) => {
        console.log(`  Item ${index}: ${num}`);
    });
    
    // map - create new array with transformed elements
    const doubled = numbers.map((num) => {
        return num * 2;
    });
    console.log('map - doubled numbers:', doubled);
    
    const uppercaseNames = names.map(name => name.toUpperCase());
    console.log('map - uppercase names:', uppercaseNames);
    
    // filter - create new array with elements that pass test
    const evenNumbers = numbers.filter((num) => {
        return num % 2 === 0;
    });
    console.log('filter - even numbers:', evenNumbers);
    
    const expensiveProducts = products.filter(product => product.price > 200);
    console.log('filter - expensive products:', expensiveProducts);
    
    // sort - sort array elements (modifies original array)
    const sortedNames = [...names].sort((a, b) => {
        return a.toLowerCase().localeCompare(b.toLowerCase());
    });
    console.log('sort - alphabetical names:', sortedNames);
    
    const sortedByPrice = [...products].sort((a, b) => b.price - a.price);
    console.log('sort - products by price (desc):', sortedByPrice);
    
    // reduce - reduce array to single value
    const sum = numbers.reduce((accumulator, current) => {
        return accumulator + current;
    }, 0);
    console.log('reduce - sum of numbers:', sum);
    
    const totalValue = products.reduce((total, product) => {
        return total + product.price;
    }, 0);
    console.log('reduce - total product value:', totalValue);
    
    // Chaining array methods
    const result = numbers
        .filter(num => num > 5)
        .map(num => num * 2)
        .reduce((sum, num) => sum + num, 0);
    console.log('chained methods result:', result);
}

// =============================================================================
// MAIN DEMO FUNCTION
// =============================================================================

function runAllDemos() {
    console.log('🚀 JavaScript Basics Complete Examples\n');
    
    checkTypes();
    console.log('\n' + '='.repeat(50) + '\n');
    
    scopeDemo();
    console.log('\n' + '='.repeat(50) + '\n');
    
    functionDemo();
    console.log('\n' + '='.repeat(50) + '\n');
    
    callbackDemo();
    console.log('\n' + '='.repeat(50) + '\n');
    
    factoryDemo();
    console.log('\n' + '='.repeat(50) + '\n');
    
    objectDemo();
    console.log('\n' + '='.repeat(50) + '\n');
    
    iteratorDemo();
    console.log('\n' + '='.repeat(50) + '\n');
    
    arrayMethodsDemo();
}

// =============================================================================
// EXPORTS (for testing)
// =============================================================================

if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        // Variables and scope
        globalVar,
        globalLet,
        globalConst,
        scopeDemo,
        
        // Types
        stringExample,
        numberExample,
        booleanExample,
        undefinedExample,
        nullExample,
        symbolExample,
        bigintExample,
        objectExample,
        arrayExample,
        functionExample,
        checkTypes,
        
        // Functions
        declarativeFunction,
        expressionFunction,
        arrowFunction,
        singleParamArrow,
        implicitReturnArrow,
        
        // Callbacks and higher-order functions
        higherOrderFunction,
        callbackFunction1,
        callbackFunction2,
        functionFactory,
        
        // Objects
        person,
        objectDemo,
        
        // Iterators and arrays
        testArray,
        testObject,
        numbers,
        names,
        products,
        iteratorDemo,
        arrayMethodsDemo,
        
        // Main demo
        runAllDemos
    };
}

// Run demos if this file is executed directly
if (typeof window !== 'undefined') {
    // Browser environment
    console.log('Running in browser environment');
    runAllDemos();
} else if (typeof module !== 'undefined' && require.main === module) {
    // Node.js environment and this file is run directly
    runAllDemos();
}