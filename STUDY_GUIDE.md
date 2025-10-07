# Web Programming Midterm Study Guide

An interactive study workspace for mastering web development fundamentals. This repository provides hands-on practice with core concepts through template-driven learning and automated testing.

## Repository Structure

The workspace is organized into 5 comprehensive sections:
- **01-html-fundamentals/** - HTML structure, semantic elements, and attributes
- **02-forms/** - Form elements, input types, and validation
- **03-css-fundamentals/** - Selectors, pseudo-classes, and box model
- **04-responsive-layouts/** - Flexbox, CSS Grid, and media queries  
- **05-javascript-basics/** - Variables, functions, objects, and array methods

Each section contains:
- **Template files** for hands-on practice (fill-in-the-blank exercises)
- **Complete examples** for reference and comparison
- **Test files** for automated knowledge validation
- **HTML demo pages** to visualize concepts in action

## Getting Started

Prerequisites: Node.js (version 14 or higher)

Install dependencies and run tests:
```bash
npm install
npm test
npm run test:watch         # continuous testing during development
npm run test:coverage      # detailed coverage report
```

View demonstrations locally:
```bash
npm run serve
```
Navigate to http://localhost:8080 to explore interactive HTML examples.

Test specific sections:
```bash
npx jest --testPathPattern=html          # HTML fundamentals only
npx jest 01-html-fundamentals/html.test.js    # individual test file
```

## Content Overview

### HTML Fundamentals (`01-html-fundamentals/`)
Core document structure and semantic elements:
- Document architecture (DOCTYPE, html, head, body)
- Semantic HTML5 elements: header, main, section, article, aside, footer
- Content organization: headings (h1-h6), paragraphs, lists
- Media elements: links and images with accessibility attributes
- Data presentation with properly structured tables

### Forms (`02-forms/`)
User input and data collection:
- Form architecture: form element, action and method attributes
- Input element types: text, email, password, radio, checkbox, file uploads
- Client-side validation: required fields, pattern matching, input constraints
- HTTP methods: GET for data retrieval, POST for data transmission

My usual workflow:
1. Look at the complete example to understand what I'm supposed to know
2. Fill out the template file - this is where the actual learning happens  
3. Run tests to see if I got it right
4. Mess around with the demo pages to see it working
5. Move to next topic or go deeper if I'm struggling

## What's covered

### HTML Fundamentals (`01-html-fundamentals/`)
The basic stuff that trips me up:
- Relative vs absolute paths (always forget which is which)
- HTML boilerplate - DOCTYPE, html, head, body tags
- When to use divs vs semantic elements like header, nav, main
- Attributes: id, class, data-* attributes, style attribute

### Forms (`02-forms/`) 
Form elements and data collection:
- Form structure - the form tag, action, method attributes
- All the input types: text, email, password, radio, checkbox, file, etc.
- Form validation (required, pattern, etc.)
- GET vs POST (GET for retrieving, POST for sending data)

### CSS Fundamentals (`03-css-fundamentals/`)
Styling and selector mastery:
- Selector types: element, class (.class), ID (#id) selectors
- Relationship selectors: descendant (nav a), child (ul > li)
- Pseudo-classes: :hover, :first-child, :nth-child, :focus states
- Box model fundamentals: content, padding, border, margin
- Specificity hierarchy: inline styles > IDs > classes > elements

### Responsive Layouts (`04-responsive-layouts/`)
Adaptive design for multiple screen sizes:
- **Flexbox** - optimal for one-dimensional layouts (navigation, component alignment)
  - justify-content for horizontal distribution
  - align-items for vertical alignment
- **CSS Grid** - ideal for two-dimensional layouts (page structure, complex grids)
  - grid-template-columns and grid-template-areas
  - Responsive patterns with auto-fit and minmax functions
- **Media queries** - conditional styling with @media breakpoints
- Layout strategy: flexbox for components, grid for page architecture

### JavaScript Basics (`05-javascript-basics/`)
Core programming concepts:
- Variable declarations: var (function-scoped), let/const (block-scoped)
- Function syntax: declarations, expressions, and arrow functions
- Higher-order functions and callback patterns
- Object manipulation: creation, property access (dot notation vs bracket notation)
- Essential array methods: forEach, map, filter, reduce
- Iteration patterns: for...in vs for...of loops

## Key Exam Topics

Based on course emphasis and common assessment patterns:

**JavaScript Function Syntax** - Master all three declaration styles:
- Function declarations: `function doSomething() {}`
- Function expressions: `const doSomething = function() {}`
- Arrow functions: `const doSomething = () => {}`

**Higher-Order Functions** - Functions accepting other functions as parameters
Frequently tested with array method implementations (map, filter, reduce)

**Array Method Mastery** - Essential functional programming patterns:
- forEach, map, filter, reduce
- Practice until implementation is automatic

**CSS Selector Specificity** - Understanding cascade and override behavior

**Responsive Design Strategy** - Choosing appropriate layout methods:
- Flexbox vs Grid decision-making
- Media query implementation patterns

## Development Commands

Essential commands for efficient studying:
```bash
# Test specific sections
npx jest --testPathPattern=javascript

# Run individual test files
npx jest 01-html-fundamentals/html.test.js

# Local development server
npm run serve
```

## Effective Study Methodology

**Test-Driven Learning** - Leverage automated feedback for knowledge validation
- Execute `npm test` after completing each section
- Maintain `npm run test:watch` during practice for immediate feedback
- Prioritize failing tests to identify specific knowledge gaps

**Active Practice Over Passive Reading**
- Complete template exercises rather than only reviewing examples
- Open HTML demonstrations in browsers to visualize concepts
- Modify working examples to understand failure modes and debugging

**Understanding Interconnected Concepts**:
- CSS Flexbox simplifies complex form layouts
- JavaScript + HTML enables dynamic DOM manipulation  
- Responsive design combines CSS techniques with user experience principles

The template files provide the most effective learning experience, while complete examples serve as reference material during problem-solving.

## Quick Reference Guide

**HTML Document Structure** - Essential boilerplate template:
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Page Title</title>
</head>
<body>
    <!-- content here -->
</body>
</html>
```

**CSS Specificity Rules** - Cascade priority order:
inline styles > IDs > classes > elements

**JavaScript Variable Scope** - Critical distinctions:
- `var`: function-scoped with hoisting behavior
- `let`/`const`: block-scoped, temporal dead zone

**Arrow Function Syntax Variations**:
- `() => {}` (no parameters)
- `param => {}` (single parameter, parentheses optional)
- `(a, b) => {}` (multiple parameters)
- `x => x * 2` (implicit return for expressions)

**Layout Method Selection**:
- Flexbox: component-level layouts, navigation bars
- Grid: page-level layouts, complex two-dimensional structures

## Recommended Study Approach

1. **Foundation Review** - Begin with HTML fundamentals if core concepts need reinforcement
2. **Sequential Progress** - Complete sections in order to build upon previous knowledge
3. **JavaScript Focus** - Allocate additional time to programming concepts and syntax mastery
4. **Pattern Recognition** - Practice implementing common patterns (array methods, function declarations) from memory
5. **Assessment Analysis** - Review test files to understand evaluation priorities and expectations

## Learning Philosophy

This workspace emphasizes active learning through hands-on practice. Programming concepts are best mastered through implementation, debugging, and iteration rather than passive study methods. The template-driven approach ensures practical application of theoretical knowledge.

Each section builds foundational skills that integrate with subsequent topics, creating a comprehensive understanding of modern web development practices.