function contar(){
    let inicio = document.getElementById('txti')
    let fim = document.getElementById('txtf')
    let passo = document.getElementById('txtp')
    let res = document.getElementById('resultado')
    
    if(inicio.value.length == 0 || fim.value.length == 0 || passo.value.length == 0){
        res.innerHTML = 'Impossivel contar!'
    } else{
        res.innerHTML ='contando: <br> '
        let i = Number(inicio.value)
        let f = Number(fim.value)
        let p = Number(passo.value)

        if(p < 1){
            window.alert('Incorreto, digite um valor na opção PASSO maior que zero!')
        }        
        if(i < f){ //CONTAGEM CRESCENTE
            for(contador = i; contador <= f; contador += p){
                res.innerHTML += `${contador} \u{1F449} `
            }    
                
        } else{ //CONTAGEM REGRESSIVA
            for(contador = 1; contador >= f; contador -= p){
                res.innerHTML += `\u{1F449}`
            }            
        }
        res.innerHTML += `\u{1F3C1}`
    }
    
}