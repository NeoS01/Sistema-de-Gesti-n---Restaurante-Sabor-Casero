# Sistema de Gestión - Restaurante Sabor Casero

## Información del Estudiante

**Nombre:** Daniel Marcelo Medrano Mollo  
**Universidad:** Universidad Privada Domingo Savio  
**Materia:** Diseño Web II  
**Tipo de Proyecto:** Ejercicio Académico

## Descripción del Proyecto

Sistema completo de gestión para restaurante desarrollado con JavaScript vanilla. Permite administrar el menú, procesar pedidos con descuentos automáticos, generar tickets detallados y obtener reportes estadísticos del día.

Este proyecto fue desarrollado como ejercicio de eximición del examen, integrando todos los conceptos de JavaScript básico: variables, operadores, condicionales, bucles, funciones y arreglos.

## Características Principales

### Gestión del Menú
- Visualización del menú organizado por categorías (Entradas, Platos Fuertes, Postres, Bebidas)
- Búsqueda de platos por nombre
- Agregar nuevos platos al menú con validación

### Procesamiento de Pedidos
- Tomar pedidos de múltiples mesas (1-20)
- Validación automática de platos y cantidades
- Sistema de descuentos:
  - Cliente frecuente: 10% de descuento
  - Grupos de 5+ personas: 15% de descuento
  - Descuentos acumulables
- Cálculo automático de propina sugerida (10%)
- Generación de tickets detallados

### Reportes y Estadísticas
- Total de mesas atendidas
- Ingresos totales del día
- Plato más vendido
- Platos sin venta
- Promedio de gasto por mesa
- Ventas por categoría
- Detalle completo de todos los pedidos

## Tecnologías Utilizadas

- **HTML5** - Estructura semántica
- **CSS3** - Estilos modernos con gradientes y animaciones
- **JavaScript (ES6+)** - Lógica de negocio
  - Variables (let, const)
  - Tipos de datos (strings, numbers, booleans, arrays, objects)
  - Operadores (aritméticos, comparación, lógicos)
  - Condicionales (if, else if, else)
  - Bucles (for, for...of)
  - Funciones (declaradas y flecha)
  - Arreglos y métodos (push, indexOf, includes, length)

## Estructura del Proyecto

\`\`\`
restaurante-sabor-casero/
├── index.html          # Estructura HTML principal
├── styles.css          # Estilos y diseño responsivo
├── app.js             # Lógica de JavaScript
└── README.md          # Documentación del proyecto
\`\`\`

## Instrucciones de Uso

### Instalación Local

1. Clonar o descargar el repositorio
2. Abrir el archivo `index.html` en un navegador web moderno
3. El sistema ejecutará automáticamente una demostración en la consola

### Uso de la Interfaz

1. **Ver Menú Completo**: Click en "Mostrar Menú" para visualizar todos los platos disponibles
2. **Buscar Plato**: Click en "Buscar Plato" e ingresar el nombre del plato a buscar
3. **Agregar Plato**: Click en "Agregar Plato" para añadir nuevos platos al menú
4. **Nuevo Pedido**: Click en "Nuevo Pedido" para procesar un pedido de mesa
   - Ingresar número de mesa (1-20)
   - Ingresar cantidad de personas
   - Marcar si es cliente frecuente
   - Agregar platos con el botón "Agregar Plato"
   - Click en "Procesar Pedido" para generar el ticket
5. **Ver Reportes**: Click en "Reportes del Día" para ver estadísticas completas

### Consola del Navegador

Abrir la consola del navegador (F12) para ver:
- Demostración automática del sistema
- Procesamiento de 4 pedidos de ejemplo
- Reportes detallados del día

## Validaciones Implementadas

- Número de mesa válido (1-20)
- Cantidades positivas y enteras
- Platos existentes en el menú
- Prevención de duplicados al agregar platos
- Prevención de división por cero en promedios
- Mensajes de error claros y descriptivos

## Casos de Prueba Incluidos

La demostración automática incluye:
1. Pedido de cliente frecuente (10% descuento)
2. Pedido de grupo grande (15% descuento)
3. Pedido con ambos descuentos acumulados (25% descuento total)
4. Pedido normal sin descuentos

## Diseño Responsivo

- Adaptable a dispositivos móviles, tablets y escritorio
- Interfaz moderna con gradientes y animaciones
- Modales con scroll para contenido extenso
- Botones y formularios optimizados para touch

## Notas Importantes

- Este proyecto es únicamente con fines académicos
- No usar en producción sin implementar seguridad adicional
- Los datos se almacenan en memoria (se pierden al recargar la página)
- Moneda utilizada: Bolívares (Bs.)

## Autor

Daniel Marcelo Medrano Mollo  
Universidad Privada Domingo Savio  
2025

---

**Nota:** Este proyecto fue desarrollado como parte del ejercicio de eximición del examen de Diseño Web II, cumpliendo con todos los requisitos técnicos y funcionales solicitados.
