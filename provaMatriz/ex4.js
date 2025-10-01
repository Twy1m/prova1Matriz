let mat = []

function gerarMatriz(n){
    let contador = 1
    for (let i = 0; i < n; i++) {
        mat[i] = []
        for (let j = 0; j < n; j++){
            mat[i][j] = contador
            contador++
        }
    }
    console.table(mat)
}

function principal(){
    let n = 5

    gerarMatriz(n)
}
principal()