const patronAdultoJoven = require("../patrones/patronAdultoJoven");
const patronAdulto = require("../patrones/patronAdulto");
const patronAdultoMayorJoven = require("../patrones/patronAdultoMayorJoven");
const patronAdolescencia = require("../patrones/patronAdolescencia");
const patronAdultoMayor = require("../patrones/patronAdultoMayor");
const patronLactante = require("../patrones/patronLactante");
const patronNiñez = require("../patrones/patronNiñez");
const patronPrimeraInfancia = require("../patrones/patronPrimeraInfancia");

function selectorPatrones(edad){
    if(edad == "0-1"){
        return(patronLactante)
    }
    else if(edad == "1-5"){
        return(patronPrimeraInfancia)
    }
    else if(edad == "6-11"){
        return(patronNiñez)
    }
    else if(edad == "12-17"){
        return(patronAdolescencia)
    }
    else if(edad == "18-29"){
        return(patronAdultoJoven)
    }
    else if(edad == "30-49"){
        return(patronAdulto)
    }
    else if(edad == "50-69"){
        return(patronAdultoMayorJoven)
    }
    else if(edad == "+70"){
        return(patronAdultoMayor)
    }
    else {return(patronAdultoJoven)}
}

module.exports = selectorPatrones;

