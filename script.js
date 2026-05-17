function agregar(valor){

    document.getElementById("pantalla").value += valor;
}

function calcular(){

    let pantalla = document.getElementById("pantalla");

    try{

        pantalla.value = eval(pantalla.value);

    }catch{

        pantalla.value = "Error";
    }
}

function limpiarPantalla(){

    document.getElementById("pantalla").value = "";
}