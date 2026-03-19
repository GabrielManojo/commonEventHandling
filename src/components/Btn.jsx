// function Btn renders a button that logs a message to the console when clicked the message is "Button was clicked!".
// The button is rendered with the text "Click Me".
// export default function Btn() {
//   const clickHandler = () => {
//     console.log("Button was clicked!");
//   };

//   return <button onClick={clickHandler}>Click Me</button>;
// }

// function Btn renders a button that logs a message to the console when the mouse is over
// the button the message is "Mouse is over the button!".
export default function Btn() {
  // The clickHandler function is defined to log a message to the console when the mouse is
  // over the button.
  const clickHandler = () => {
    // The message "Mouse is over the button!" is logged to the console when the mouse is over
    // the button.
    console.log("Mouse is over the button!");
  };

  // The button is rendered with the text "Click Me" and an onMouseOver event handler that
  // calls the clickHandler function when the mouse is over the button.
  return <button onMouseOver={clickHandler}>Click Me</button>;
}
