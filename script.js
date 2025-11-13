
console.log('Portal de Seguridad Medellín - Cargado correctamente');


document.addEventListener('DOMContentLoaded', function() {
  
 
  console.log('Página lista para interactuar');
  
  // Datos básicos de estadísticas
  const estadisticasMedellin = {
    año: 2025,
    comunasAltoRiesgo: ['Popular', 'Manrique', 'Villa Hermosa'],
    comunasRiesgoMedio: ['Aranjuez', 'La Candelaria'],
    totalHomicidios: 182,
    totalHurtos: 1250
  };
  
  // Mostrar datos en consola
  console.log('Datos de seguridad:', estadisticasMedellin);
  
  // Función para mostrar alerta de bienvenida
  function mostrarBienvenida() {
    const hora = new Date().getHours();
    let saludo;
    
    if (hora < 12) {
      saludo = 'Buenos días';
    } else if (hora < 18) {
      saludo = 'Buenas tardes';
    } else {
      saludo = 'Buenas noches';
    }
    
    console.log(`${saludo}! Bienvenido al Portal de Seguridad`);
  }
  
  
  mostrarBienvenida();
  
});

// Función para validar datos
function validarDatos(dato) {
  if (!dato || dato === '') {
    console.error('Error: dato vacío');
    return false;
  }
  return true;
}
