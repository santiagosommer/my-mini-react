const babel = require('@babel/core');

const optionsObject = {
    presets: ['@babel/preset-env'],
    plugins: [['@babel/plugin-transform-react-jsx']],
};

const { code } = babel.transformSync(
    'const element = <div id="test"><h1>Hello</h1></div>',
    optionsObject
);

console.log(code);

// var element = /*#__PURE__*/React.createElement("div", {
//   id: "test"
// }, /*#__PURE__*/React.createElement("h1", null, "Hello"));
//
// div -> type
// id: test -> attributes
// children -> createElement("h1", null, "Hello")