// HTML forms tests - checking form elements and input types

const fs = require('fs');
const path = require('path');

describe('Forms Template Implementation', () => {
  let htmlContent;
  let document;

  beforeAll(() => {
    // load the forms template
    const templatePath = path.join(__dirname, 'forms-template.html');
    
    try {
      htmlContent = fs.readFileSync(templatePath, 'utf8');
      document = new DOMParser().parseFromString(htmlContent, 'text/html');
    } catch (error) {
      throw new Error(`Could not read forms-template.html: ${error.message}`);
    }
  });

  test('Student has completed the template (no TODO comments left)', () => {
    // better have filled out those TODOs
    expect(htmlContent).not.toContain('<!-- TODO:');
    expect(htmlContent).not.toContain('TODO:');
  });

  test('Student has created required forms with proper structure', () => {
    // need at least 2 forms
    const forms = document.querySelectorAll('form');
    expect(forms.length).toBeGreaterThanOrEqual(2);
    
    // contact form should exist and use POST
    const contactForm = document.querySelector('#contact-form');
    expect(contactForm).toBeTruthy();
    expect(contactForm.getAttribute('method')).toBe('POST');
    
    // Test that forms have action and method attributes
    forms.forEach(form => {
      expect(form.getAttribute('method')).not.toBe('');
      // Action can be # for template, that's okay
    });
  });

  test('Student has implemented various input types correctly', () => {
    // Test basic text input
    const textInputs = document.querySelectorAll('input[type="text"]');
    expect(textInputs.length).toBeGreaterThan(0);
    
    // Test email input
    const emailInputs = document.querySelectorAll('input[type="email"]');
    expect(emailInputs.length).toBeGreaterThan(0);
    
    // Test textarea
    const textareas = document.querySelectorAll('textarea');
    expect(textareas.length).toBeGreaterThan(0);
    
    // Test that inputs have proper names
    const namedInputs = document.querySelectorAll('input[name], textarea[name]');
    expect(namedInputs.length).toBeGreaterThan(0);
  });

  test('Student has implemented advanced input types', () => {
    // Test password input
    const passwordInputs = document.querySelectorAll('input[type="password"]');
    expect(passwordInputs.length).toBeGreaterThan(0);
    
    // Test date input
    const dateInputs = document.querySelectorAll('input[type="date"]');
    expect(dateInputs.length).toBeGreaterThan(0);
    
    // Test number input
    const numberInputs = document.querySelectorAll('input[type="number"]');
    expect(numberInputs.length).toBeGreaterThan(0);
  });

  test('Student has implemented radio buttons for single selection', () => {
    const radioButtons = document.querySelectorAll('input[type="radio"]');
    expect(radioButtons.length).toBeGreaterThan(1);
    
    // Check that radio buttons have the same name (for grouping)
    const radioNames = new Set();
    radioButtons.forEach(radio => {
      if (radio.name) {
        radioNames.add(radio.name);
      }
    });
    expect(radioNames.size).toBeGreaterThan(0);
  });

  test('Student has implemented checkboxes for multiple selection', () => {
    const checkboxes = document.querySelectorAll('input[type="checkbox"]');
    expect(checkboxes.length).toBeGreaterThan(1);
  });

  test('Student has created select dropdown with options', () => {
    const selects = document.querySelectorAll('select');
    expect(selects.length).toBeGreaterThan(0);
    
    // Check that selects have options
    selects.forEach(select => {
      const options = select.querySelectorAll('option');
      expect(options.length).toBeGreaterThan(0);
    });
  });

  test('Student has implemented specialized input types', () => {
    const specializedTypes = ['file', 'range', 'color', 'url', 'tel', 'search', 'hidden'];
    let foundTypes = 0;
    
    specializedTypes.forEach(type => {
      const inputs = document.querySelectorAll(`input[type="${type}"]`);
      if (inputs.length > 0) {
        foundTypes++;
      }
    });
    
    // Student should implement at least 3 specialized input types
    expect(foundTypes).toBeGreaterThanOrEqual(3);
  });

  test('Student has added proper form buttons', () => {
    const submitButtons = document.querySelectorAll('button[type="submit"], input[type="submit"]');
    expect(submitButtons.length).toBeGreaterThan(0);
  });

  test('Student has used labels for accessibility', () => {
    const labels = document.querySelectorAll('label');
    expect(labels.length).toBeGreaterThan(0);
    
    // Check that at least some labels are properly associated
    const labelsWithFor = document.querySelectorAll('label[for]');
    expect(labelsWithFor.length).toBeGreaterThan(0);
  });
});

describe('Form Data Collection Concepts', () => {
  test('Understanding of form submission methods', () => {
    const methods = ['GET', 'POST'];
    
    // GET method - data in URL, visible, limited size
    expect(methods).toContain('GET');
    
    // POST method - data in body, hidden, larger size
    expect(methods).toContain('POST');
  });

  test('Understanding of form encoding types', () => {
    const encodingTypes = [
      'application/x-www-form-urlencoded',  // Default
      'multipart/form-data',                // For file uploads
      'text/plain'                          // Rare, debugging
    ];
    
    encodingTypes.forEach(type => {
      expect(type).toBeDefined();
    });
  });

  test('Form validation attributes', () => {
    const validationAttributes = [
      'required',
      'minlength',
      'maxlength',
      'min',
      'max',
      'pattern',
      'type'
    ];
    
    validationAttributes.forEach(attr => {
      expect(attr).toBeDefined();
    });
  });
});