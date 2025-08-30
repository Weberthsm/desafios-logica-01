function calculaValorFinalDaCompra(valorCompra,desconto){
    
    let valorFinalCompra = valorCompra;
    
    if (valorCompra < 0) {
        throw new Error("O valor da compra não pode ser negativo");
    }
    
    // o desconto não pode ultrapassar o valor da compra e nem ser negativo( valorCompra >= 0 | // desconto >=0 | valorCompra >= 0 | valorCompra >= desconto )
    if (desconto >=0 && desconto <= valorCompra){
        valorFinalCompra = valorCompra - desconto;
    } 

    return valorFinalCompra;
    
}

module.exports ={
    calculaValorFinalDaCompra
}