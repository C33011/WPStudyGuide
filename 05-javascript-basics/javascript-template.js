// JavaScript basics practice - variables, functions, objects, arrays

// Variables and scope stuff
// var is function-scoped, let/const are block-scoped

// declare a var (function-scoped)


// declare a let (block-scoped) 


// declare a const (can't reassign)


// scope demo - see which variables are accessible where
function scopeDemo() {
    if (true) {
        // declare var, let, and const here
        
    }
    // try to access them here - which ones work?
    
}

// JavaScript data types

// primitive types
const stringExample = '';           // put a string here
const numberExample = 0;            // put a number here
const booleanExample = false;       // true or false
const undefinedExample = undefined; // leave as undefined
const nullExample = null;           // leave as null
const symbolExample = Symbol();     // add a symbol
const bigintExample = 0n;           // big integer

// object types
const objectExample = {};           // add some properties
const arrayExample = [];            // add some elements
const functionExample = function() {}; // add function body

// =============================================================================
// FUNCTIONS - Declarative, Expression, Arrow
// =============================================================================

// TODO: Function Declaration (hoisted)
function declarativeFunction(param1, param2) {
    // TODO: Implement function body
    
}

// function expression (not hoisted like declarations)
const expressionFunction = function(param1, param2) {
    // implement this function
    
};

// arrow function (shorter syntax)
const arrowFunction = (param1, param2) => {
    // implement this one too
    
};

// arrow with single param (no parentheses needed)
const singleParamArrow = param => {
    // do something with param
    
};

// implicit return arrow (no curly braces)
const implicitReturnArrow = (a, b) => // return something here

// Functions and callbacks

// higher-order function (takes a function as parameter)
function higherOrderFunction(callback) {
    // call the callback here
    
}

// callback functions to pass around
const callbackFunction1 = function() {
    // implement this callback
    
};

const callbackFunction2 = () => {
    // implement this callback too
    
};

// use the higher-order function with callbacks


// function factory (returns a function)
function functionFactory() {
    // return a function here
    
}

// =============================================================================
// JAVASCRIPT OBJECTS
// =============================================================================

// TODO: Create an object with various property types
const person = {
    // TODO: Add string property
    
    // TODO: Add number property
    
    // TODO: Add boolean property
    
    // TODO: Add array property
    
    // TODO: Add object property
    
    // TODO: Add method (function property)
    
};

// TODO: Access object properties using dot notation


// TODO: Access object properties using bracket notation


// TODO: Add properties to object dynamically


// TODO: Delete properties from object


// =============================================================================
// JAVASCRIPT ITERATORS
// =============================================================================

const testArray = [1, 2, 3, 4, 5];
const testObject = { a: 1, b: 2, c: 3 };

// TODO: for...in loop (iterates over enumerable properties)
for (let key in testObject) {
    // TODO: Implement loop body
    
}

// TODO: for...of loop (iterates over iterable values)
for (let value of testArray) {
    // TODO: Implement loop body
    
}

// TODO: forEach method (array method)
testArray.forEach(function(item, index) {
    // TODO: Implement forEach callback
    
});

// TODO: forEach with arrow function
testArray.forEach((item, index) => {
    // TODO: Implement forEach callback
    
});

// =============================================================================
// ARRAY METHODS - forEach, map, filter, sort, reduce
// =============================================================================

const numbers = [1, 2, 3, 4, 5];
const names = ['Alice', 'Bob', 'Charlie', 'Diana'];

// TODO: forEach - execute function for each element
numbers.forEach((num) => {
    // TODO: Implement forEach
    
});

// TODO: map - create new array with transformed elements
const doubled = numbers.map((num) => {
    // TODO: Return transformed value
    
});

// TODO: filter - create new array with elements that pass test
const evenNumbers = numbers.filter((num) => {
    // TODO: Return boolean condition
    
});

// TODO: sort - sort array elements
const sortedNames = names.sort((a, b) => {
    // TODO: Return comparison result
    
});

// TODO: reduce - reduce array to single value
const sum = numbers.reduce((accumulator, current) => {
    // TODO: Return accumulated value
    
}, 0);

// =============================================================================
// EXPORTS (for testing)
// =============================================================================

// Export functions and variables for testing
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        // TODO: Export your functions and variables here for testing
        
    };
}