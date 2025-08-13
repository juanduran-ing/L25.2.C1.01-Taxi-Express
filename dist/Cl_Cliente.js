export default class Cl_Cliente{
    constructor(nombre, sexo, tipoServicio, edad){
        this.nombre = nombre;
        this.sexo = sexo;
        this.tipoServicio = tipoServicio;
        this.edad = edad; 
    }

    set nombre(nombre){
        this._nombre = nombre;
    }
    get nombre(){
        return this._nombre;
    }

    set sexo(sexo){
        this._sexo = +sexo;
    }
    get sexo(){
        return this._sexo;
    }
    set tipoServicio(tipoServicio){
        this._tipoServicio = tipoServicio;
    }
    get tipoServicio(){
        this._tipoServicio;
    }

    set edad(edad){
        this._edad = +edad;
    }

    get edad(){
        return this._edad;
    }
}