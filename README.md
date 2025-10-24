# This is a mini very basic implementation of React

## How to run locally
```bash
1. npm install
2. npm run dev
```

## Explanation file by file

### miniReact.js
Here we define our star functions, they create elements and text elements which will be rendered by our `render()` function.

They have the information about the DOM node type, properties and children.

### main.jsx
`main.jsx` ties everything, it creates the DOM nodes and appends them to root with the `render()` function.
`render()` take the virtual elements(the nodes represented in JS objects) and transform them into real HTML.

### App.jsx
This is just a `.jsx` file. But it has a pragma `@jsx createElement` which tells the JSX compiler to use our createElement instead of React.createElement.

### The magic
Magic occurs because when we compile JSX, it gives us the information about the DOM elements, to transform them into JS objects(virtual elements created with `createElement()` function) that then are transformed into DOM elements with the `render()` function.


## JSX-Babel
JSX is a way to describe the DOM combining HTML and JS. Babel transforms JSX in functions calls to createElement.

I will use **Babel** to convert JSX to JS.
In `JSX_to_JS.js` there is an example of how is used.

1. In React we write: <h1>Hello</h1>
2. Then Babel translates it to React.createElement(h1, {"h1", null, "Hello"})
3. This creates a JS object that describes what React should render later.
4. ReactDOM updates the DOM.