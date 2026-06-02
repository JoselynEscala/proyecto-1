let btnSaludar = document.getElementById("btnSaludar").onclick = function(){
    alert ("Hola!");
    console.log("saludando")
}

let btnIrArriba= document.getElementById('btnIrArriba');
btnIrArriba.onclick = function (){
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    })
}
    //Botón con id="btnTop"
    const btnTop = document.getElementById("btnTop");
    if (btnTop) {
        btnTop.addEventListener("click", ()=>{
            window.scrollTo({ top:0, behavior: "smooth"});
        });
    }
