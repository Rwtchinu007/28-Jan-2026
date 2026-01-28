// We will learn about Debouncing and Throttling in this section.
// Debouncing : It is a programming practice used to ensure that kuch specific time baad hi koi function call ho.
// taaki requests zyda na jaye aur performance better ho.
function debounce(fun, delay) {
  let timer;
  return function () {
    clearTimeout(timer);
    timer = setTimeout(fun, delay);
  };
}
document.querySelector("#search").addEventListener(
  "input",
  debounce(function () {
    console.log("Input Event Triggered");
  }, 1000),
);

// Throttling : It is a programming practice used to limit the number of times a function can be called over time.
// Yaani ki function sirf specific time interval ke baad hi call hoga.
function throttle(fn, delay) {
  let lastcall = 0;
  return function () {
    const now = Date.now();
    if (now - lastcall >= delay) {
      lastcall = now;
      fn();
    }
  };
}

window.addEventListener("mousemove",throttle(function(){
    console.log("Mouse Move Event Triggered");
},1000));

// json parse and json stringify
// json stringify : It is used to convert a JavaScript object into a JSON string.
// json parse : It is used to convert a JSON string into a JavaScript object.
const obj = {name: "John", age: 30, city: "New York"};
const json_str = JSON.stringify(obj);
console.log(json_str); 

// json parse
const parsed_obj = JSON.parse(json_str);
console.log(parsed_obj); 