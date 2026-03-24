let userID = new URLSearchParams(window.location.search).get("user") || "Mason"

if (userID == "Mason"){
let pre = document.createElement("pre")
pre.innerHTML = "<em>Console On</em><br>"
pre.style = "width: 200px; white-space: pre-wrap;"
pre.setAttribute("id", "consoleLog")
document.body.appendChild(pre)

console.log = function(...args){
  pre.innerHTML += args + "<br>"
}

window.addEventListener("error", function(errorObj){
    const stack = errorObj.stack || "";
    const firstLine = stack.split('\n')[0];
    const match = stack.match(/\/([^\/]+\.js:\d+:\d+)/);
    const location = match ? match[1] : "unknown location";

    console.log(`${firstLine} @ ${location}`);
})

console.log(`userID is ${userID}`)
}