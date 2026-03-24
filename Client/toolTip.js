let toolTip = document.createElement("div")
toolTip.classList.add("typeAreaDiv")
toolTip.style.position = "fixed"
toolTip.style.left = "0px"
toolTip.style.top = "0px"
toolTip.style.pointerEvents = "none"

document.body.querySelectorAll("*").forEach(item=>{
  let toolTipAtr = item.getAttribute("toolTip")

  if (toolTipAtr != null){
    doToolTip(item,toolTipAtr)
  }
})
doToolTip(document.body,document.body.toolTip)

function doToolTip(item,toolTipAtr){
  item.addEventListener("mouseover", function(e){
  
    if (toolTip.innerHTML != toolTipAtr){
      toolTip.innerHTML = toolTipAtr
    }
   
    if (!toolTip){
    document.body.appendChild(toolTip)
   }

    toolTip.style.left = `${e.clientX+30}px`
    toolTip.style.top = `${e.clientY+5}px`
  })
}