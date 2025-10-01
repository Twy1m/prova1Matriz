let mat = [], somaI = 0, somaP = 0, mediaI = 0, mediaP = 0, contadorI = 0, contadorP = 0

function calcularMedia(){
    mediaI = somaI / contadorI
    mediaP = somaP / contadorP
}

function calcularSoma(num){
    if(num % 2 === 0){
        somaP += num
        contadorP++
    }else{
        somaI += num
        contadorI++
    }
}

function generateRandonNum(){
    let min = 1; max = 10
    return Math.floor(Math.random() * (max - min) + min)
}

function gerarMatriz(qtd){
    for(let i = 0; i<qtd ;i++){
        mat[i] = []
        for(let j = 0; j<qtd ;j++){
            mat[i][j] = generateRandonNum()
            calcularSoma(mat[i][j])
        }
    }
}


function principal(){
    let qtd = 7
    gerarMatriz(qtd)
    calcularMedia()
    
    console.table(mat)
    console.log(somaI)
    console.log(somaP)
    console.log(mediaI)
    console.log(mediaP)

}
principal()