// HTML fundamentals tests - checks if you filled out the template correctly

const fs = require('fs');
const path = require('path');

describe('HTML Template Implementation', () => {
  let htmlContent;
  let document;

  beforeAll(() => {
    // grab the template and parse it for testing
    const templatePath = path.join(__dirname, 'html-template.html');
    
    try {
      htmlContent = fs.readFileSync(templatePath, 'utf8');
      document = new DOMParser().parseFromString(htmlContent, 'text/html');
    } catch (error) {
      throw new Error(`Could not read html-template.html: ${error.message}`);
    }
  });

  test('HTML boilerplate elements are present', () => {
    // make sure doctype is there
    expect(document.doctype).toBeTruthy();
    expect(document.doctype.name).toBe('html');
    
    // check html tag has lang attribute
    const htmlElement = document.documentElement;
    expect(htmlElement.tagName).toBe('HTML');
    expect(htmlElement.getAttribute('lang')).toBe('en');
    
    // head should exist obviously
    const head = document.querySelector('head');
    expect(head).toBeTruthy();
    
    // check for charset and viewport meta tags
    const charset = document.querySelector('meta[charset]');
    expect(charset).toBeTruthy();
    expect(charset.getAttribute('charset')).toBe('UTF-8');
    
    const viewport = document.querySelector('meta[name="viewport"]');
    expect(viewport).toBeTruthy();
    
    // title better not be empty or still have the TODO comment
    const title = document.querySelector('title');
    expect(title).toBeTruthy();
    expect(title.textContent.trim()).not.toBe('');
    expect(title.textContent.trim()).not.toBe('<!-- TODO: Add a title for this page -->');
    
    // body should be there
    const body = document.querySelector('body');
    expect(body).toBeTruthy();
  });

  test('Required content elements exist', () => {
    // need a main heading with actual content
    const mainHeading = document.querySelector('h1');
    expect(mainHeading).toBeTruthy();
    expect(mainHeading.textContent.trim()).not.toBe('');
    
    // container div should be there
    const containerDiv = document.querySelector('.container');
    expect(containerDiv).toBeTruthy();
    
    // paragraph with some content
    const paragraph = document.querySelector('p');
    expect(paragraph).toBeTruthy();
    expect(paragraph.textContent.trim()).not.toBe('');
    
    // image with proper src and alt
    const image = document.querySelector('img');
    expect(image).toBeTruthy();
    expect(image.getAttribute('src')).not.toBe('');
    expect(image.getAttribute('alt')).not.toBe('');
    
    // link that goes somewhere
    const link = document.querySelector('a');
    expect(link).toBeTruthy();
    expect(link.getAttribute('href')).not.toBe('');
  });

  test('HTML attributes are implemented', () => {
    // should have some id attributes somewhere
    const elementsWithId = document.querySelectorAll('[id]');
    expect(elementsWithId.length).toBeGreaterThan(0);
    
    // and some classes too
    const elementsWithClass = document.querySelectorAll('[class]');
    expect(elementsWithClass.length).toBeGreaterThan(0);
    
    // data attributes are useful, check if any exist
    // querySelectorAll doesn't like [data-*] so we'll do this the hard way
    const dataElements = Array.from(document.querySelectorAll('*')).filter(el => 
      Array.from(el.attributes).some(attr => attr.name.startsWith('data-'))
    );
    expect(dataElements.length).toBeGreaterThan(0);
    
    // inline styles should show up somewhere
    const elementsWithStyle = document.querySelectorAll('[style]');
    expect(elementsWithStyle.length).toBeGreaterThan(0);
  });

  test('Semantic HTML elements are used', () => {
    // checking for semantic elements - these are better than just divs everywhere
    const semanticElements = [
      'header', 'nav', 'main', 'section', 
      'article', 'aside', 'footer'
    ];
    
    let semanticCount = 0;
    semanticElements.forEach(element => {
      if (document.querySelector(element)) {
        semanticCount++;
      }
    });
    
    // need at least 3 different semantic elements
    expect(semanticCount).toBeGreaterThanOrEqual(3);
    
    // divs are still fine for layout stuff
    const divs = document.querySelectorAll('div');
    expect(divs.length).toBeGreaterThan(0);
  });

  test('Relative and absolute paths work', () => {
    // Test that images use appropriate paths
    const images = document.querySelectorAll('img');
    expect(images.length).toBeGreaterThan(0);
    
    // At least one image should demonstrate relative path understanding
    let hasRelativePath = false;
    let hasAbsolutePath = false;
    
    images.forEach(img => {
      const src = img.getAttribute('src');
      if (src) {
        if (src.startsWith('./') || src.startsWith('../') || (!src.startsWith('http') && !src.startsWith('/'))) {
          hasRelativePath = true;
        }
        if (src.startsWith('http') || src.startsWith('/')) {
          hasAbsolutePath = true;
        }
      }
    });
    
    // Student should demonstrate understanding of at least relative paths
    expect(hasRelativePath).toBe(true);
    
    // Test that links exist and use appropriate paths
    const links = document.querySelectorAll('a[href]');
    expect(links.length).toBeGreaterThan(0);
  });
});

  describe('HTML Template Completion Check', () => {
  let htmlContent;
  
  beforeAll(() => {
    const templatePath = path.join(__dirname, 'html-template.html');
    try {
      htmlContent = fs.readFileSync(templatePath, 'utf8');
    } catch (error) {
      throw new Error(`Could not read html-template.html: ${error.message}`);
    }
  });

  test('All TODOs have been filled out', () => {
    // you better have filled out all the TODOs by now
    expect(htmlContent).not.toContain('<!-- TODO:');
    expect(htmlContent).not.toContain('TODO:');
  });
});

describe('HTML Concepts - Knowledge Check', () => {
  test('Understanding of relative vs absolute paths', () => {
    // these are relative paths - they start from current location
    const relativePaths = [
      './images/photo.jpg',
      '../assets/style.css', 
      'pages/about.html',
      'scripts/main.js'
    ];
    
    // Absolute path examples  
    const absolutePaths = [
      'https://example.com/image.jpg',
      'http://localhost:3000/api/data',
      '/root/folder/file.html',
      'C:\\Users\\Documents\\file.txt'
    ];
    
    relativePaths.forEach(path => {
      expect(path).toMatch(/^(?:\.\/|\.\.|(?!https?:\/\/|\/)[^\/])/);
    });
    
    absolutePaths.forEach(path => {
      expect(path).toMatch(/^(https?:\/\/|\/|[A-Z]:\\)/);
    });
  });

  test('Required HTML boilerplate elements checklist', () => {
    const requiredElements = [
      '<!DOCTYPE html>',
      '<html lang="en">',
      '<head>',
      '<meta charset="UTF-8">',
      '<title>',
      '<body>'
    ];
    
    // This test serves as a checklist for students
    requiredElements.forEach(element => {
      expect(element).toBeDefined();
    });
  });
});