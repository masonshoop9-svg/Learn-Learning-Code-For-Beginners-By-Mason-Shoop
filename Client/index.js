let Id = 0

async function jsIframe(appendBefore,size,type,cwd){
  size = size||140
  type = type || "JavaScript"
  Id+=1
  cwd="/home/projects/stackblitz-starters-6j44ofnl/demos/users/"+userID+"/"+cwd

  let iframeDiv = makeEl("div",appendBefore,true,`${size*2+20}px`,`<div style='font-size: 18px;'><em>Code: ${type}</em> @ <span style='font-size: 10px;'>${cwd}</span></div>`,["typeAreaDiv"])

  let currentFile;

  let filesDiv = makeEl("div",iframeDiv,true,`height: ${size/5}px;width: ${size*2+20}px;`,"",["typeAreaDiv"])
try{

    makeBr(iframeDiv)

    let undoBt = makeEl("button",iframeDiv,true,`height: ${size/5}px;width: ${size/3+10}px;`,"🢨",[])

    undoBt.addEventListener("click", function(){
        textA.focus()
        document.execCommand("undo", false,null)
    })

    let forwardBt = makeEl("button",iframeDiv,true,`height: ${size/5}px;width: ${size/3+10}px;`,"🢩",[])
  
    forwardBt.addEventListener("click", function(){
      textA.focus()
      document.execCommand("forward", false,null)
    })

    let playBt = makeEl("button",iframeDiv,true,``,"PLAY",[])

    let makeFileIn = makeEl("input",iframeDiv,true,`display: none;`,"",[])

    let makeFile = makeEl("button",iframeDiv,true,`margin-left: 10px;`,"➕📄",[])

    makeFile.addEventListener("click", function(){
      makeFileIn.value = ""
      makeFileIn.style.display = "inline"
      makeFileIn.click()
    })

    makeFileIn.addEventListener("keydown", async function(e){
        if (e.key == "Enter" && makeFileIn.value.trim() != ""){
          webSocket.send(JSON.stringify({command: "make file",fileName: makeFileIn.value,cwd: cwd}))
          this.style.display = "none"
          await new Promise(resolve=>setTimeout(resolve,1000))
          webSocket.send(JSON.stringify({id: Id,command: "ls",conditions:[],cwd: cwd}))
        }
    })

    makeFileIn.addEventListener("blur", function(){
      this.style.display = "none"
    })

    let removeFile = makeEl("button",iframeDiv,true,`margin-left: 10px;`,"🚫",[])

    removeFile.addEventListener("click", async function(){
      webSocket.send(JSON.stringify({command: "delete file",fileName: currentFileObj.str,cwd: cwd}))

      await new Promise(resolve=>setTimeout(resolve,1000))
      webSocket.send(JSON.stringify({id: Id,command: "ls",conditions:[],cwd: cwd}))
    })


    let offScreenIframe = makeEl("iframe",iframeDiv,true,`display: block;position: fixed; top: 0px;left: -99999;`,"",[])


    playBt.addEventListener("click", function(){
        const code = `<html><head></head><body><script>
                      
                      console.log = function(...args){
                        window.parent.postMessage({data: args, id: ${Id}}, '*');
                                    }
window.addEventListener("error", function(errorObj){
    const stack = errorObj.stack || "";
    const firstLine = stack.split('\n')[0];
    const match = stack.match(/\/([^\/]+\.js:\d+:\d+)/);
    const location = match ? match[1] : "unknown location";

    console.log(firstLine+ "@" + location);
});
${textA.value}
    </script>
  </body>
</html>`;
        const blob = new Blob([code], { type: 'text/html' });
        const url = URL.createObjectURL(blob);
        
        offScreenIframe.src = url 
    })
    window.addEventListener("message", function(data){
        if (data.data.id === Id) {
            output.innerHTML += data.data.data + "<br>";
        }
    })

    makeBr(iframeDiv)

    let textA = makeEl("textarea",iframeDiv,true,`height: ${size}px;width: ${size}px;background-color: #d02020;display: inline;`,"",[])
    textA.disabled = true
    
    let textACodeDisplay = makeEl("code",iframeDiv,true,`height: ${size}px;width: ${size}px;display: inline;white-space: pre;position: absolute;left: -${size}px;top: -${size}px;display: block;`,"",["language-javascript"])

    textA.addEventListener("input",function(){
      textACodeDisplay.textContent = textA.value

      textACodeDisplay.removeAttribute('data-highlighted');

      hljs.highlightElement(textACodeDisplay);
    })

    let output = makeEl("pre",iframeDiv,true,`height: ${size}px;width: ${size}px;display: inline;`,"",[])
    window.output = output

    let currentFileObj = {str: ""}
    websocketCode(Id,cwd,filesDiv,size,textA,currentFileObj)
    
  }
    catch (e){
      
      const stack = e.stack || "";
      const firstLine = stack.split('\n')[0];
      const match = stack.match(/\/([^\/]+\.js:\d+:\d+)/);
      const location = match ? match[1] : "unknown location";
      
      console.log(`${firstLine} @ ${location}`);
      
    }
}
let webSocket = new WebSocket("ws://localhost:7000")


  
