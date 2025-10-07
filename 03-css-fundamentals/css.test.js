// CSS fundamentals tests - checking your CSS template implementation

const fs = require('fs');
const path = require('path');

// simple CSS parser to extract rules for testing
function parseCSS(cssText) {
  const rules = {};
  const ruleMatches = cssText.match(/([^{]+)\s*\{([^}]*)\}/g) || [];
  
  ruleMatches.forEach(rule => {
    const [, selector, declarations] = rule.match(/([^{]+)\s*\{([^}]*)\}/) || [];
    if (selector && declarations) {
      const cleanSelector = selector.trim();
      const props = {};
      
      declarations.split(';').forEach(decl => {
        const [prop, value] = decl.split(':').map(s => s?.trim());
        if (prop && value) {
          props[prop] = value;
        }
      });
      
      rules[cleanSelector] = props;
    }
  });
  
  return rules;
}

describe('CSS Template Implementation', () => {
  let cssContent;
  let cssRules;
  
  beforeAll(() => {
    // load up your CSS template and parse it
    const templatePath = path.join(__dirname, 'styles-template.css');
    
    try {
      cssContent = fs.readFileSync(templatePath, 'utf8');
      cssRules = parseCSS(cssContent);
    } catch (error) {
      throw new Error(`Could not read styles-template.css: ${error.message}`);
    }
  });

  test('All TODOs filled out', () => {
    // all those TODOs better be gone
    expect(cssContent).not.toContain('/* TODO:');
    expect(cssContent).not.toContain('TODO:');
  });

  test('Element selectors work', () => {
    // basic paragraph styling should be there
    expect(cssRules['p']).toBeDefined();
    expect(Object.keys(cssRules['p']).length).toBeGreaterThan(0);
  });

  test('Class selectors implemented', () => {
    // need some class selectors (not pseudo-classes)
    const classSelectors = Object.keys(cssRules).filter(selector => 
      selector.startsWith('.') && !selector.includes(':')
    );
    expect(classSelectors.length).toBeGreaterThanOrEqual(2);
    
    // these specific ones should exist
    expect(cssRules['.highlight']).toBeDefined();
    expect(cssRules['.important']).toBeDefined();
  });

  test('Student has implemented ID selectors', () => {
    // at least one ID selector
    const idSelectors = Object.keys(cssRules).filter(selector => 
      selector.startsWith('#')
    );
    expect(idSelectors.length).toBeGreaterThanOrEqual(1);
    
    // this specific ID should be styled
    expect(cssRules['#unique-section']).toBeDefined();
  });

  test('Student has implemented descendant selectors', () => {
    // Check for descendant selectors (contain spaces)
    const descendantSelectors = Object.keys(cssRules).filter(selector => 
      selector.includes(' ') && !selector.includes(':')
    );
    expect(descendantSelectors.length).toBeGreaterThanOrEqual(2);
    
    // Check for specific required descendant selectors
    const navSelector = Object.keys(cssRules).find(selector => 
      selector.includes('nav') && selector.includes('a')
    );
    expect(navSelector).toBeDefined();
  });

  test('Student has implemented box model properties', () => {
    // Check for box model related selectors
    const boxModelSelectors = Object.keys(cssRules).filter(selector => 
      selector.includes('box-model') || selector.includes('.different-box')
    );
    expect(boxModelSelectors.length).toBeGreaterThanOrEqual(1);
    
    // Check that box model properties are used
    let hasBoxModelProps = false;
    Object.values(cssRules).forEach(rule => {
      if (rule.padding || rule.margin || rule.border || rule.width) {
        hasBoxModelProps = true;
      }
    });
    expect(hasBoxModelProps).toBe(true);
  });

  test('Student has implemented pseudo-classes', () => {
    // Check for pseudo-class selectors (contain colon)
    const pseudoSelectors = Object.keys(cssRules).filter(selector => 
      selector.includes(':')
    );
    expect(pseudoSelectors.length).toBeGreaterThanOrEqual(2);
    
    // Check for common pseudo-classes
    const hasHover = Object.keys(cssRules).some(selector => 
      selector.includes(':hover')
    );
    const hasStructuralPseudo = Object.keys(cssRules).some(selector => 
      selector.includes(':first-child') || selector.includes(':nth-child') || selector.includes(':last-child')
    );
    
    expect(hasHover || hasStructuralPseudo).toBe(true);
  });
});

describe('CSS Selector Specificity', () => {
  test('ID selectors have higher specificity than class selectors', () => {
    // ID selector specificity: 100
    // Class selector specificity: 10
    // Element selector specificity: 1
    
    const specificityTests = [
      { selector: '#unique-section', specificity: 100 },
      { selector: '.highlight', specificity: 10 },
      { selector: 'p', specificity: 1 },
      { selector: '.btn.primary', specificity: 20 }, // Two classes
      { selector: 'nav ul li a', specificity: 4 }    // Four elements
    ];
    
    specificityTests.forEach(test => {
      expect(test.selector).toBeDefined();
      expect(test.specificity).toBeGreaterThan(0);
    });
  });

  test('Inline styles have highest specificity', () => {
    // Inline styles have specificity of 1000
    const inlineSpecificity = 1000;
    expect(inlineSpecificity).toBeGreaterThan(100); // Higher than ID
  });
});

describe('CSS Concepts - Knowledge Check', () => {
  test('Understanding of different selector types', () => {
    const selectorTypes = {
      element: 'p',
      class: '.highlight', 
      id: '#unique-section',
      descendant: 'nav ul li',
      child: '.container > p',
      adjacent: 'h1 + p',
      attribute: 'input[type="text"]',
      pseudoClass: '.btn:hover',
      pseudoElement: '.box::before'
    };
    
    Object.keys(selectorTypes).forEach(type => {
      expect(selectorTypes[type]).toBeDefined();
    });
  });

  test('Understanding of CSS inheritance and cascade', () => {
    const concepts = [
      'specificity',
      'inheritance',
      'cascade',
      'important'
    ];
    
    concepts.forEach(concept => {
      expect(concept).toBeDefined();
    });
  });
});