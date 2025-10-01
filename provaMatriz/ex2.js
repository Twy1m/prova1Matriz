let arr = [3, 7, 5, 7, 5, 3, 5, 3, 7 ]
let arrFim = []
let arr3 = []
let arr5 = []
let arr7 = []

function organizarArr(n3,n5,n7){
    for(let i = 0; i < n3; i++){
    arrFim.push(arr3[i])
    console.log(arrFim)
    }
    for(let i = 0; i < n5; i++){
    arrFim.push(arr5[i])
    console.log(arrFim)
    }
    for(let i = 0; i < n7; i++){
    arrFim.push(arr7[i])
    console.log(arrFim)
    }
    
}

function guardarArr(qtd){
    for(let i = 0; i < qtd; i++){
        let valor = arr.shift()
            if(valor % 3 === 0){
            arr3.push(valor)
            }else if(valor % 5 === 0){
            arr5.push(valor)
            }else if(valor % 7 === 0){
            arr7.push(valor)
            }
            console.log(arr)
    }
}

function principal(){
    let qtd = arr.length
    
    guardarArr(qtd)
   
    let qtd3 = arr3.length
    let qtd5 = arr5.length
    let qtd7 = arr7.length
    
    organizarArr(qtd3,qtd5,qtd7)

}
principal()