function websocketCode(Id,cwd,el,size,textA,currentFileObj){
  textA.addEventListener("input", function(){
    console.log("write")

    webSocket.send(JSON.stringify({id: Id,command: "write",conditions:[currentFileObj.str,textA.value],cwd: cwd}))
  })

  webSocket.addEventListener("message",(event) =>{
    try{
    let messageObj = JSON.parse(event.data)

    if (messageObj.id == Id){
      if (messageObj.command == "ls"){
        console.log("received list")

        el.replaceChildren()
        
        let fileNum = 0


        messageObj.output.split("\n").forEach(item=>{
          if (item.trim() != ""){
            let file = makeEl("button",el,true,`height: ${size/6}px;width: ${size*0.5}px;display: inline;`,item,["typeAreaDiv","file"])

            el.appendChild(file)

            function focusedFile(){
              textA.disabled = true
              textA.style.backgroundColor = "#d02020"

              webSocket.send(JSON.stringify({id: Id,command: "cat",conditions:[item],cwd: cwd}))

              currentFileObj.str = item

              document.querySelectorAll(".file").forEach(item=>{
                item.style.backgroundColor = "#202020"
                item.style.color = "#c0ffc0"
              })

              file.style.backgroundColor = "#707070"
              file.style.color = "#ccffcc"
            }

            file.addEventListener("click", function(){
              focusedFile()
              textA.value = ""
            })

            if (fileNum == 0){
              focusedFile()
              fileNum += 1
            }
          }
        })
        
      }
      else if(messageObj.command == "cat"){
          textA.value = messageObj.output
          textA.disabled = false
          textA.style.backgroundColor = "#303030"
      }
    }
  }
  catch (e){
    const stack = e.stack || "";
    const firstLine = stack.split('\n')[0];
    const match = stack.match(/\/([^\/]+\.js:\d+:\d+)/);
    const location = match ? match[1] : "unknown location";

    console.log(`${firstLine} @ ${location}`);
  }
  })
  webSocket.send(JSON.stringify({id: Id,command: "ls",conditions:[],cwd: cwd}))
}