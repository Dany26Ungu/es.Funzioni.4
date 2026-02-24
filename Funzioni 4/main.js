function controlloStringa (stringa) {
    stringa = stringa.replace(/\W/g, '');
    let stringaInvertita = stringa.split('').reverse().join('');

    if (stringa == stringaInvertita){
        return true;
    }else {
        return false;
    }
    
}
console.log(controlloStringa('i topi non avevano nipoti'));
