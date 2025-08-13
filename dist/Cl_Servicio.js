export default class Cl_Servicio{
    constructor(){
        this.cntClientes = 0;
        this.cntClientesF = 0;
        this.acEdad = 0.0;
        this.menorEdad = 999;
        this.auxMenor = " "; 
    }

    procesarCliente(Cliente){
        if(Cliente.nombre){
            this.cntClientes++;
        }

        if(Cliente.sexo = 2 && Cliente.edad>=18){
            this.cntClientesF++;
        }

        this.acEdad=+ Cliente.edad;

        if(this.menorEdad > Cliente.edad){
            this.menorEdad = Cliente.edad;
            this.auxMenor = this.menorEdad;
        }
    }

    contadorClientes(){
        return this.cntClientes;
    }

    contadorMujeres(){
        return this.cntClientesF;
    }

    acumuladorEdad(){
        return this.acEdad;
    }

    promedioEdad(){
       return this.acumuladorEdad()/this.contadorClientes();
    }

    menorEdadAtendida(){
        return this.auxMenor;
    }
}