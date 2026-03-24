webSocket.onopen= ()=>{
  document.body.querySelectorAll("*").forEach(item=>{
      let codeEAtr = item.getAttribute("codeEditor")

      if (codeEAtr != null){
        let size
        let type
        let cwd
        let atrNumber = 0

        codeEAtr.split(",").forEach(item2=>{
          if (atrNumber == 0){
            size = parseFloat(item2)
          }
          else if(atrNumber == 1){
            type = inferTypeFrText(item2)
          }
          else{
            cwd = item2
          }
          atrNumber+=1
        })
        jsIframe(item,size,type,cwd)
      }
  })
}