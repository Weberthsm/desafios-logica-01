const {calculaValorFinalDaCompra} = require('../src/calculoDesconto');

let valorCompra = 200;
let desconto = 85.5;

try {
    const valorFinalCompra = calculaValorFinalDaCompra(valorCompra,desconto);
    console.log('O Valor final da compra é: '+valorFinalCompra);
}catch(erro){
    console.error("erro ao calcular valor final: ", erro.message);
}
    






