/*
*    for a given  tell me wether it has even number of characters or  not
*
*/ 

function evenSizedString(str){
    const size = str.length  ;
     console.log(   str , size) ;
    if(size %2===0 ){
        console.log('even  size :')
        return true;
    }
   else {
    console.log('odd size')
    return false ;
   }
    
}

evenSizedString('Dhaka')
evenSizedString('taka')

console.log ('.................')

function doubleOrTriple(number , doDouble){
    if(doDouble===true){
        const result = number * 2  ;
        return result ;
    }
    else {
        const result = number *  3 ;
        return result
         ;
    }
}

console.log (doubleOrTriple(5  , true));
console.log (doubleOrTriple(5  , false));

function numberOfElements(numbers){
    const len = numbers.length;
    return len ;
}
 numberOfElements( [ 2, 4, 565, 65,5,656,65,656,56,])