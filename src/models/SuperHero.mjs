import mongoose from 'mongoose';

const superheroSchema = new mongoose.Schema({
    nombreSuperHeroe:{
        type: String,
        required:[true,'Nombre del super es obligatorio'],//Se asegura que el campo sea obligatorio//
        trim:true, //quita los espacios al inicio y final automaticamente//
        minlength:[3,'caracteres minimos 3'], //Longitud minima//
        maxlength:[60,'caracteres maximos 60'] //Longitud maxima//
    },
    nombreReal:{
        type: String,
        required:[true,'Nombre real del super es obligatorio'],//Se asegura que el campo sea obligatorio//
        trim:true, //quita los espacios al inicio y final automaticamente//
        minlength:[3,'caracteres minimos 3'], //Longitud minima//
        maxlength:[60,'caracteres maximos 60'] //Longitud maxima//
    },
    edad: {
        type:Number,
        required:[true,'edad obligatoria'],
        min:[0,'la edad no puede ser menor a 0'],//No puede faltar el valor//
        validate:{ //verifica que se un numero entero NO DECIMALES NI TEXTO//
            validator: Number.isInteger,
            message: 'Debe ser un numero entero valido'
        }
        //trim no aplica en numeros por eso no va aqui//
    },
    planetaOrigen: {type: String, default:'Desconocido'},
    debilidad: String,
    poderes: {
        type: [String], //aseguramos que sea un array string//
        required: [true,'para ser super necesitas poderes'], //es obligatorio//
        validate: [{ //comprueba que el array no este vacio//
            validator: function(arr){
                //debe ser un array no vacio//
                return Array.isArray(arr) && arr.length>0; 
            },
            message: 'debes tener al menos 1 poder para ser super'
        },
        {
            validator: function(arr){ //recorre el array elimina los espacios y exige de 3 a 60 caracteres//
                return arr.every(p => typeof p === 'string' && p.trim().length >=3 && p.trim().length <=60);
            },
        message: 'los poderes deven tener 3 caracteres como minimo y 60 maximos'
        }
        ],
    },
    aliados: [String],
    enemigos: [String],
    creador: String,
    createdAt: {type: String, default: Date.now}
});

const superHero = mongoose.model('SuperHero', superheroSchema, 'Grupo-03');
export default superHero;