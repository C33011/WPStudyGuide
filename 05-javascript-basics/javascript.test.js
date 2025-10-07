// javascript basics tests - variables, functions, objects, arrays

const fs = require('fs');
const path = require('path');
const vm = require('vm');

describe('JavaScript Template Implementation', () => {
  let jsContent;
  let templateModule;
  let templateError = null;
  
  beforeAll(() => {
    // load your JS template and try to run it
    const templatePath = path.join(__dirname, 'javascript-template.js');
    
    try {
      jsContent = fs.readFileSync(templatePath, 'utf8');
      
      // run it in a safe sandbox to see if it works
      const context = {
        console: console,
        module: { exports: {} },
        exports: {},
        require: require,
        Symbol: Symbol,
        BigInt: BigInt
      };
      
      try {
        vm.createContext(context);
        vm.runInContext(jsContent, context);
        templateModule = context.module.exports;
      } catch (execError) {
        templateError = execError;
        templateModule = {};
      }
    } catch (error) {
      throw new Error(`Could not read javascript-template.js: ${error.message}`);
    }
  });

  test('Student has completed the template (no TODO comments left)', () => {
    // Check that student has filled out the template
    expect(jsContent).not.toContain('// TODO:');
    expect(jsContent).not.toContain('TODO:');
  });

  test('Template executes without syntax errors', () => {
    if (templateError) {
      // If there's an execution error, it might be because template isn't filled out
      // This should pass once student completes the template
      expect(templateError).toBeNull();
    } else {
      expect(templateError).toBeNull();
    }
  });

  test('Student has declared variables with different keywords', () => {
    // Check that var, let, const are used
    expect(jsContent).toMatch(/var\s+\w+/);
    expect(jsContent).toMatch(/let\s+\w+/);
    expect(jsContent).toMatch(/const\s+\w+/);
  });

  test('Student has created examples of JavaScript types', () => {
    // Check for type examples
    expect(jsContent).toContain('stringExample');
    expect(jsContent).toContain('numberExample');
    expect(jsContent).toContain('booleanExample');
    expect(jsContent).toContain('objectExample');
    expect(jsContent).toContain('arrayExample');
    expect(jsContent).toContain('functionExample');
  });

  test('Student has implemented different function types', () => {
    // Check for different function declarations
    expect(jsContent).toMatch(/function\s+\w+/); // Function declaration
    expect(jsContent).toMatch(/=\s*function/);   // Function expression
    expect(jsContent).toMatch(/=>\s*{?/);        // Arrow function
  });

  test('Student has created objects with properties and methods', () => {
    // Check for object creation
    expect(jsContent).toMatch(/{\s*\w+:/); // Object with properties
    expect(jsContent).toMatch(/\w+\s*:\s*function/); // Method in object
  });

  test('Student has used array methods', () => {
    // Check for common array methods
    const arrayMethods = ['map', 'filter', 'reduce', 'forEach', 'find'];
    let methodsUsed = 0;
    
    arrayMethods.forEach(method => {
      if (jsContent.includes(`.${method}(`)) {
        methodsUsed++;
      }
    });
    
    expect(methodsUsed).toBeGreaterThanOrEqual(3);
  });

  test('Student has implemented callback functions', () => {
    // Check for callback patterns
    expect(jsContent).toMatch(/function.*\(.*function/); // Function taking function
    expect(jsContent).toMatch(/\.\w+\(.*=>/); // Method with arrow callback
  });
});

describe('JavaScript Concepts - Knowledge Check', () => {
  test('Understanding of variable scoping', () => {
    const scopingConcepts = {
      var: 'function-scoped and hoisted',
      let: 'block-scoped, not hoisted',
      const: 'block-scoped, immutable binding',
      hoisting: 'variables are moved to top of scope'
    };
    
    Object.keys(scopingConcepts).forEach(concept => {
      expect(scopingConcepts[concept]).toBeDefined();
    });
  });

  test('Understanding of JavaScript data types', () => {
    const primitiveTypes = ['string', 'number', 'boolean', 'undefined', 'null', 'symbol', 'bigint'];
    const objectTypes = ['object', 'array', 'function', 'date', 'regexp'];
    
    primitiveTypes.forEach(type => {
      expect(typeof type).toBe('string');
    });
    
    expect(Array.isArray(objectTypes)).toBe(true);
  });

  test('Understanding of function types and syntax', () => {
    // Function declaration
    function declarationExample() {
      return 'declaration';
    }
    
    // Function expression  
    const expressionExample = function() {
      return 'expression';
    };
    
    // Arrow function
    const arrowExample = () => {
      return 'arrow';
    };
    
    // Implicit return arrow
    const implicitExample = () => 'implicit';
    
    expect(declarationExample()).toBe('declaration');
    expect(expressionExample()).toBe('expression');
    expect(arrowExample()).toBe('arrow');
    expect(implicitExample()).toBe('implicit');
  });

  test('Understanding of array methods', () => {
    const testArray = [1, 2, 3, 4, 5];
    
    // map transforms elements
    const doubled = testArray.map(x => x * 2);
    expect(doubled).toEqual([2, 4, 6, 8, 10]);
    
    // filter selects elements
    const evens = testArray.filter(x => x % 2 === 0);
    expect(evens).toEqual([2, 4]);
    
    // reduce accumulates values
    const sum = testArray.reduce((acc, x) => acc + x, 0);
    expect(sum).toBe(15);
    
    // find returns first match
    const found = testArray.find(x => x > 3);
    expect(found).toBe(4);
  });

  test('Understanding of object concepts', () => {
    const person = {
      name: 'John',
      age: 30,
      greet: function() {
        return `Hello, I'm ${this.name}`;
      },
      // Method shorthand
      sayAge() {
        return `I'm ${this.age} years old`;
      }
    };
    
    expect(person.name).toBe('John');
    expect(person.greet()).toBe("Hello, I'm John");
    expect(person.sayAge()).toBe("I'm 30 years old");
  });

  test('Understanding of callback and higher-order functions', () => {
    // Higher-order function (takes function as parameter)
    function processArray(arr, callback) {
      return arr.map(callback);
    }
    
    // Callback function
    function double(x) {
      return x * 2;
    }
    
    const result = processArray([1, 2, 3], double);
    expect(result).toEqual([2, 4, 6]);
    
    // With arrow function callback
    const result2 = processArray([1, 2, 3], x => x + 1);
    expect(result2).toEqual([2, 3, 4]);
  });
});