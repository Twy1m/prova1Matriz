let arr = [7, 3, 8, 5, 6]

function ordenarArr(){
    let valor = 0
    for(let j = 0; j < arr.length-1; j++){
        for(let i = 0; i <arr.length-j-1; i++){
            if(arr[i]>arr[i+1]){
                valor = arr[i]
                arr[i] = arr[i+1]
                arr[i+1] = valor    
            }
        }
    }
}

function principal(){
    
    console.log('Array antes do processo de ordenação [',arr,']');
    ordenarArr()

    console.log('Array depois do processo de ordenação [',arr,']')
}

principal()