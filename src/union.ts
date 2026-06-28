type ID = `string | number`
function getUserById(id: ID){
    if(typeof id === 'string'){
        console.log(id.toUpperCase())
    }
    else{
        console.log('Number: ', id)
    }
}