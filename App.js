 const parent = React.createElement(
    "div",
    
    {id: "parent"},
    React.createElement(
    "div",{id: "child"}, [React.createElement("h1",{}, "I am tag"),
         React.createElement("h2",{}, "I am second tag")]
)
 );

 console.log(parent);
   
 const root = ReactDOM.createRoot(document.getElementById("root"));
   
 root.render(parent);
