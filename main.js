let usuarioBD =[]
let usuario=[]
const incidenciasBD =[]
let=opc=parseInt(prompt("Binvenido a Incidencias la mejor APP para encontrar a quienes te pueden ayudar\n Que desea realizar \n 1-Agregar Usuario \n 2-Consultar  Usuario \n 3-Eliminar usuario \n 4-Agregar Incidencia \n 5-Eliminar Incidencias \n6-Consultar Incidencias \n7-Salir"));
while (opc !== 7){    
    switch (opc){
            case 1:
                AgregarUsuario()
                break
            case 2: 
                ListarUsuario()
            break
            case 3:
                break
            case 4:
                break
            case 5:
                break
            case 6:
                break
            default:
                alert("Eleccion no es correcta")
        }
        opc=parseInt(prompt("Binvenido a Incidencias la mejor APP para encontrar a quienes te pueden ayudar\n Que desea realizar \n 1-Agregar Usuario \n 2-Consultar  Usuario \n 3-Eliminar usuario \n 4-Agregar Incidencia \n 5-Eliminar Incidencias \n6-Consultar Incidencias \n7-Salir"));
}

function AgregarUsuario(){
     do{
        opc=0
        let id=prompt("Digite identificacion");
        let nombre=prompt("Digite nombre completo ");
        let edad=prompt("Digite edad");
        usuario=[id,nombre,edad];
        usuarioBD.push(usuario);
        alert("El siguente usuario \n"+usuario+"\n Registrado exitosamente");
        opc=parseInt(prompt("Desea registrar otro usuario si(1) no(2)"))
      } while(opc!==2)
    }
   
function ListarUsuario(){
        for (const usuario of usuarioBD) {
        prompt("USUARIO:"+usuario)
    }
}