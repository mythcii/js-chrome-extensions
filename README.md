# js-chrome-extensions
A little research project focused on Chrome extensions, as well as a first-time look at JavaScript, HTML, and CSS.

GOAL: An extension that countdowns from current time to specified target date (the last day of school!!!!!).
      -Format should be DAYS:HOURS:MINS
      -Visible and draggable on current tab at all times unless exited
      -Changeable target date
      -Visually appealing (low in priority, I don't even know how to make a box yet)
      
NOTES:                                          JAVASCRIPT
      -JavaScript is Object oriented. Objects are structures that hold key-value pairs. Keys are usually strings. An Object can be empty {}. 
      -Variables are dynamic here unlike C++. They have no fixed type but take the type of the value they
      are assigned. You don't declare variable by type but by scope and ability to be updated/redeclared.
      -var: no scope, updatable, redeclarable | let: {} scoped, updatable, non-redeclarable |
      const: {} scoped, non-updatable, non-redeclarable, MUST be initialized
      -Arrow functions are shorthand ways to write functions. Functions can be anonymous (like C++ lambdas).
      Often they are passed as arguments to act as callback functions (to be done when an event is triggered or a task is complete).
      -An anonymous arrow function: (parameters) => {body}
      -A Promise is a TBD value. It can be settled in two ways: fulfilled (returned and resolved) or rejected (error, could not perform task). .then() facilitates what to do after the Promise settles.
      -Promises are asynchronous. Asynchronous functions don't block the program. Other code can run while it does its intended work.
      -The word "async" precedes an asynchronous function. It allows the use of "await" which is used when waiting for a Promise to resolve. "await" literally pauses execution of that async function at that line until the Promise is resolved.
      -Destructuring is also another convenient tool. Structures that hold values, like Objects and arrays, can be destructured to obtain the desired value(s).
      -Object destructuring: {"keyName", "otherKeyName"} = objectWithThatKey | this assigns the variables keyName and otherKeyName with their paired value in the Object. 
      -Array destructuring: [firstElement, , thirdElement] = array | this assigns the variables firstElement and thirdElement with the value of the first element and third element, respectively, in the array.
      -Variables above can be assigned undefined if the key/element DNE in the Object/array

                                                EXTENSIONS
      -Currently, we are in MV3. Apparently people grieve MV2 but I wouldn't know. I wasn't there.
      -Manifest.json is the file every extension must contain. It is sort of like an Object, containing many keys that must have their values specified (mostly the files implementing the extension).
      -There are MANY keys, look through index, and use ones relevant to the project.
      -Mandatory keys: manifest_version (3), version (version the extension itself is in), and name.
      -The two backbones of this project: background and content_scripts.
      -Background employs a service worker (background.js), which is a reactive set of instructions that are enacted only at specific events. Basically, when this happens, then do this. Otherwise, go inactive. Like a sleeper agent with activation codes in term of events!
      -The content script injects the HTML/CSS/JS into the page, making the countdown appear. 
