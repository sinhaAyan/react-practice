// const heading = React.createElement(
//     "h1",
//     { id: "heading", xyz: "abc" },
//     "Hello from React!"
// );
// console.log(heading); // This will print the React element object to the console

const parent = React.createElement("div", { id: "parent" }, [
    React.createElement("div", { id: "child1" }, [
        React.createElement("h1", {}, "I am h1 tag"),
        React.createElement("h2", {}, "I am h2 tag"),
    ]),
    React.createElement("div", { id: "child1" }, [
        React.createElement("h1", {}, "I am h1 tag"),
        React.createElement("h2", {}, "I am h2 tag"),
    ])

])

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(parent);