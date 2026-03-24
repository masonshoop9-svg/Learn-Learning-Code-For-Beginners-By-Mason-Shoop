function makeEl(tag,appendy,append,Style,INNERHTML,classes,Id){
  let el = document.createElement(tag)
  el.setAttribute("id", Id || null)
  classes.forEach(item=>{
    el.classList.add(item)
  })
  el.innerHTML = INNERHTML || ""
  el.style = Style || null
  if (append == true){
    appendy.appendChild(el)
  }
  return el
}

function makeBr(el){
  el.appendChild(document.createElement("div"))
}

function inferTypeFrText(string){
  if (string == "true"){
    return true
  }
  else if(string== "false"){
    return false
  }
  else if(string == "null"){
    return null
  }
  else if(string== "undefined"){
    return undefined
  }
  else{
    return string
  }
}
