function calcular() {
    // Obtener valores de los inputs
    let num1 = parseFloat(document.getElementById("num1").value);
    let num2 = parseFloat(document.getElementById("num2").value);
    let operacion = document.getElementById("operacion").value;
    let resultadoTexto = document.getElementById("resultado");
    
    // Variable para guardar el resultado
    let resultado;
    
    // Verificar si los números son válidos
    if (isNaN(num1)) {
        resultadoTexto.innerHTML = "Resultado: ❌ Ingresa un número válido";
        return;
    }
    
    // Realizar la operación seleccionada
    switch (operacion) {
        case "suma":
            resultado = num1 + num2;
            break;
        case "resta":
            resultado = num1 - num2;
            break;
        case "multiplicar":
            resultado = num1 * num2;
            break;
        case "dividir":
            if (num2 === 0) {
                resultadoTexto.innerHTML = "Resultado: ❌ No se puede dividir entre 0";
                return;
            }
            resultado = num1 / num2;
            break;
        case "potencia":
            resultado = Math.pow(num1, num2);
            break;
        case "raiz":
            if (num1 < 0) {
                resultadoTexto.innerHTML = "Resultado: ❌ No se puede calcular raíz de un número negativo";
                return;
            }
            resultado = Math.sqrt(num1);
            break;
        default:
            resultadoTexto.innerHTML = "Resultado: ❌ Operación no válida";
            return;
    }
    
    // Mostrar el resultado
    resultadoTexto.innerHTML = `Resultado: ${resultado}`;
}