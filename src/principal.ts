/*La empresa TAXI EXPRESS C.A, dedicada al ramo de servicios de transporte, señala que, por 
el aumento de su cartera de clientes, necesita un sistema automatizado que le permita llevar 
ciertas estadísticas. Para ello por cada cliente que atiende le toma los siguientes datos: nombre, 
tipo de servicio a tomar (1. Largo Urbano, 2. Corto Urbano), edad y sexo (1. Masculino o 2. 
Femenino). Es significativo para la empresa, obtener un reporte que contenga: a) Cantidad de 
clientes femeninas mayores de edad, b) cuál ha sido la menor edad atendida, c) promedio de 
edad de los clientes. 
Al ser consultada por la forma como desean que se presente la salida, la empresa suministra 
el siguiente formato, informando que Juan (20 años) tomó servicio corto, Ana (19) largo, Lin 
(18) corto, y Mary (15) largo: 
Cantidad de clientes femeninas mayores de edad: 2 
La menor edad atendida fue de 15 años 
El promedio de edad de los clientes es de 18 años*/

import Cl_Cliente from "./Cl_Cliente.js";
import Cl_Servicio from "./Cl_Servicio.js";

const Cliente1 = new Cl_Cliente("Juan", 1, 2, 20);
const Cliente2 = new Cl_Cliente("Ana", 2, 1, 19);
const Cliente3 = new Cl_Cliente("Lin", 2, 2, 18);
const Cliente4 = new Cl_Cliente("Mary", 2, 1, 15);
const Servicio = new Cl_Servicio();
Servicio.procesarCliente(Cliente1);
Servicio.procesarCliente(Cliente2);
Servicio.procesarCliente(Cliente3);
Servicio.procesarCliente(Cliente4);
alert(`Cantidad de clientes femeninas mayores de edad: ${Servicio.contadorMujeres()} 
La menor edad atendida fue de ${Servicio.menorEdadAtendida()} años
El promedio de edad de los clientes es de ${Servicio.promedioEdad()} años`);