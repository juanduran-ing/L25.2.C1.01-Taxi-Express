import Cl_Cliente from "./Cl_Cliente.js";

export default class Cl_Servicio{
    private cntClientes: number = 0;
    private cntClientesF: number = 0;
    private acEdad: number = 0.0;
    private menorEdad: number = 999;
    private auxMenor: number = 0;

    constructor(){
        this.cntClientes = 0;
        this.cntClientesF = 0;
        this.acEdad = 0.0;
        this.menorEdad = 999;
        this.auxMenor = 0;
    }

    procesarCliente(Cliente:Cl_Cliente):void{
         if(Cliente.nombre){
            this.cntClientes++;
        }

        if(Cliente.sexo = 2, Cliente.edad >= 18){
            this.cntClientesF++;
        }

        this.acEdad=+ Cliente.edad;

        if(this.menorEdad > Cliente.edad){
            this.menorEdad = Cliente.edad;
            this.auxMenor = this.menorEdad;
        }
    }

    contadorMujeres():number{
        return this.cntClientesF;
    }

    promedioEdad():number{
        return this.acEdad/this.cntClientes;
    }

    menorEdadAtendida(): number{
        return this.auxMenor;
    }
}