document.body.querySelectorAll("*").forEach(item=>{
      let DisProp = item.getAttribute("DisProp")

      if (DisProp != null){
        ;(function DisPropEndless(){
          item.innerHTML = eval(DisProp).toString()
          requestAnimationFrame(DisPropEndless)
        })();
      }
})


