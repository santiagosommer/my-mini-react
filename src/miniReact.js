export function createTextElement(text) {
    return {
        type: 'TEXT',
        props: {
            nodeValue: text,
        },
    }
};

export function createElement(type, props = {}, ...children) {
    return {
        type,
        props: {
            ...props,
            children: children.map(c =>
                typeof c === 'object' ? c : createTextElement(c)
            )
        }
    };
}

export function render(element, container) {
    const dom = element.type === 'TEXT' ? document.createTextNode(element.props.nodeValue) : document.createElement(element.type);

    if (element.props.children !== undefined) {
        element.props.children.forEach(child => render(child, dom));
    }

    container.appendChild(dom);
}