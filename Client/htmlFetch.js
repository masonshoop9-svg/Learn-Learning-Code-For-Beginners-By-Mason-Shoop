Array.from(document.body.children).forEach(item=>{
    if (item.getAttribute("loadHtml") != null){
        fetchHtml(item.getAttribute("loadHtml"),item)
    }
})
function fetchHtml(fileName,el){
    fetch(fileName)
    .then(data=>{return data.text()})
    .then(data=>{el.innerHTML = data; hljs.highlightAll();})
    .catch(error=>{console.log(error);el.innerHTML = "an error ocurried";})
}