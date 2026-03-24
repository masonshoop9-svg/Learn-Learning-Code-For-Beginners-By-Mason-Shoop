function show(id){
  Array.from(document.body.children).forEach(item=>{
      if (item.getAttribute("id") == id || item.getAttribute("Show") != null){
        item.style.display = "block"
      }
      else{
        item.style.display = "none"
      }
  })
}