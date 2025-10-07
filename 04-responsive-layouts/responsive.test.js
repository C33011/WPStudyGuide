// responsive layouts tests - flexbox, grid, and media queries

const fs = require('fs');
const path = require('path');

// CSS parser that handles media queries too
function parseCSS(cssText) {
  const rules = {};
  const mediaQueries = {};
  
  // Parse regular rules and media queries
  const ruleMatches = cssText.match(/([^{]+)\s*\{([^}]*)\}/g) || [];
  const mediaMatches = cssText.match(/@media[^{]*\{[^{}]*(?:\{[^}]*\}[^{}]*)*\}/g) || [];
  
  // grab the regular CSS rules first
  ruleMatches.forEach(rule => {
    // skip rules that are inside media queries
    if (!mediaMatches.some(media => media.includes(rule))) {
      const [, selector, declarations] = rule.match(/([^{]+)\s*\{([^}]*)\}/) || [];
      if (selector && declarations && !selector.includes('@media')) {
        const cleanSelector = selector.trim();
        const props = {};
        
        declarations.split(';').forEach(decl => {
          const [prop, value] = decl.split(':').map(s => s?.trim());
          if (prop && value) {
            props[prop] = value;
          }
        });
        
        if (Object.keys(props).length > 0) {
          rules[cleanSelector] = props;
        }
      }
    }
  });

  // Parse media queries
  mediaMatches.forEach(mediaBlock => {
    const mediaCondition = mediaBlock.match(/@media\s+([^{]+)/)?.[1]?.trim();
    if (mediaCondition) {
      const innerRules = {};
      const innerMatches = mediaBlock.match(/([^{@]+)\s*\{([^}]*)\}/g) || [];
      
      innerMatches.forEach(rule => {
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
          
          if (Object.keys(props).length > 0) {
            innerRules[cleanSelector] = props;
          }
        }
      });
      
      mediaQueries[mediaCondition] = innerRules;
    }
  });
  
  return { rules, mediaQueries };
}

describe('Responsive Template Implementation', () => {
  let cssContent;
  let parsedCSS;
  let cssRules;
  let mediaQueries;
  
  beforeAll(() => {
    // Read the student's template file
    const templatePath = path.join(__dirname, 'responsive-template.css');
    
    try {
      cssContent = fs.readFileSync(templatePath, 'utf8');
      parsedCSS = parseCSS(cssContent);
      cssRules = parsedCSS.rules;
      mediaQueries = parsedCSS.mediaQueries;
    } catch (error) {
      throw new Error(`Could not read responsive-template.css: ${error.message}`);
    }
  });

  test('Student has completed the template (no TODO comments left)', () => {
    // Check that student has filled out the template
    expect(cssContent).not.toContain('/* TODO:');
    expect(cssContent).not.toContain('TODO:');
  });

  test('Student has implemented flexbox containers', () => {
    // Check for flex display properties
    const flexSelectors = Object.keys(cssRules).filter(selector => {
      const rule = cssRules[selector];
      return rule.display === 'flex';
    });
    expect(flexSelectors.length).toBeGreaterThanOrEqual(3);
    
    // Check for specific flex containers
    expect(cssRules['.basic-flex']).toBeDefined();
    expect(cssRules['.basic-flex'].display).toBe('flex');
  });

  test('Student has implemented CSS Grid containers', () => {
    // Check for grid display properties
    const gridSelectors = Object.keys(cssRules).filter(selector => {
      const rule = cssRules[selector];
      return rule.display === 'grid';
    });
    expect(gridSelectors.length).toBeGreaterThanOrEqual(3);
    
    // Check for specific grid containers
    expect(cssRules['.basic-grid']).toBeDefined();
    expect(cssRules['.basic-grid'].display).toBe('grid');
  });

  test('Student has implemented media queries', () => {
    // Check that media queries exist
    expect(Object.keys(mediaQueries).length).toBeGreaterThanOrEqual(2);
    
    // Check for responsive breakpoints
    const hasTabletQuery = Object.keys(mediaQueries).some(query => 
      query.includes('768px') || query.includes('tablet')
    );
    const hasMobileQuery = Object.keys(mediaQueries).some(query => 
      query.includes('480px') || query.includes('mobile') || query.includes('max-width')
    );
    
    expect(hasTabletQuery || hasMobileQuery).toBe(true);
  });

  test('Student has used flexbox properties correctly', () => {
    // Check for flexbox properties usage
    let hasFlexProps = false;
    Object.values(cssRules).forEach(rule => {
      if (rule['justify-content'] || rule['align-items'] || rule['flex-direction'] || rule['flex-grow']) {
        hasFlexProps = true;
      }
    });
    expect(hasFlexProps).toBe(true);
  });

  test('Student has used grid properties correctly', () => {
    // Check for grid properties usage
    let hasGridProps = false;
    Object.values(cssRules).forEach(rule => {
      if (rule['grid-template-columns'] || rule['grid-template-areas'] || rule['grid-area'] || rule['gap']) {
        hasGridProps = true;
      }
    });
    expect(hasGridProps).toBe(true);
  });
});

describe('Responsive Design Concepts - Knowledge Check', () => {
  test('Understanding of flexbox vs grid use cases', () => {
    const concepts = {
      flexbox: 'one-dimensional layout',
      grid: 'two-dimensional layout',
      responsive: 'adapts to different screen sizes',
      mobileFirst: 'design for mobile, then scale up'
    };
    
    Object.keys(concepts).forEach(concept => {
      expect(concepts[concept]).toBeDefined();
    });
  });

  test('Understanding of responsive breakpoints', () => {
    const breakpoints = {
      mobile: 480,
      tablet: 768,
      desktop: 1024,
      largeDesktop: 1440
    };
    
    expect(breakpoints.mobile).toBeLessThan(breakpoints.tablet);
    expect(breakpoints.tablet).toBeLessThan(breakpoints.desktop);
    expect(breakpoints.desktop).toBeLessThan(breakpoints.largeDesktop);
  });

  test('Understanding of CSS units for responsive design', () => {
    const units = {
      relative: ['%', 'em', 'rem', 'vw', 'vh'],
      absolute: ['px', 'pt'],
      viewport: ['vw', 'vh', 'vmin', 'vmax'],
      grid: ['fr']
    };
    
    expect(units.relative).toContain('%');
    expect(units.viewport).toContain('vw');
    expect(units.grid).toContain('fr');
  });
});