
document.getElementById("boton").addEventListener("click",()=>{
    let texto=document.getElementById("expresion_reg").value;
    let expresion=document.getElementById("expresion").value;
    let resultado=expresion.match(new RegExp(texto));    
    document.getElementById("resultado").textContent=resultado ? "La expresión es válida" : "La expresión no es válida";
})