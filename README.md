# Campus Café

Proyecto final de Programación VI

## Datos de la estudiante

- **Nombre:** Marian Romero Aliendre
- **Universidad:** Universidad del Norte (UniNorte)
- **Carrera:** Ingeniería en Informática
- **Curso:** 4.º año
- **Asignatura:** Programación VI
- **Docente:** Richard Nuñez
- **Fecha de entrega:** 2 de diciembre de 2026

## Descripción del proyecto

Campus Café es una aplicación móvil desarrollada con Ionic y
Angular que permite consultar el menú de una cafetería,
seleccionar productos y simular la realización de pedidos
para retirar en una sucursal.

El proyecto busca facilitar la consulta de productos y la
realización de pedidos mediante una interfaz sencilla,
intuitiva y adaptable a diferentes tamaños de pantalla.

## Tecnologías utilizadas

- Ionic Framework 9
- Angular 22
- TypeScript
- HTML
- SCSS
- JSON
- Git y GitHub

## Funcionalidades

### Menú

- Visualización de productos con imágenes y precios.
- Búsqueda de productos por nombre.
- Filtros por categoría y disponibilidad.
- Ordenamiento por precio, nombre y productos destacados.
- Visualización de detalles y selección de cantidades.
- Control de disponibilidad de productos.
- Notificación al agregar productos al pedido.

### Pedido

- Agregar y quitar productos.
- Modificar cantidades.
- Cálculo automático de subtotales y total.
- Formulario con validaciones.
- Selección de sucursal de retiro.
- Revisión y confirmación del pedido.
- Generación de comprobante.

### Sucursales

- Consulta de las sucursales disponibles.
- Visualización de ciudades, direcciones y horarios de atención.

## Fuente de datos

La aplicación consume datos en formato JSON mediante
servicios de Angular y HttpClient.

Los archivos utilizados son:

| Archivo | Contenido |
|---|---|
| `src/assets/data/menu.json` | Información de los productos del menú. |
| `src/assets/data/sucursales.json` | Información de las sucursales. |

Las rutas se encuentran configuradas en los archivos
de entorno de desarrollo y producción:

- `src/environments/environment.ts`
- `src/environments/environment.prod.ts`

La aplicación cuenta con indicadores de carga y mensajes
de error ante problemas en la obtención de los datos.

## Componentes de Ionic utilizados

| Componente | Funcionalidad |
|---|---|
| `ion-searchbar` | Búsqueda de productos. |
| `ion-segment` | Filtrado por categorías. |
| `ion-select` | Ordenamiento y selección de sucursal. |
| `ion-toggle` | Filtrado por disponibilidad. |
| `ion-modal` | Detalle de productos. |
| `ion-button` | Acciones y modificación de cantidades. |
| `ion-badge` | Indicador de cantidad de productos. |
| `ion-toast` | Notificación de producto agregado. |
| `ion-accordion` | Consulta de información de sucursales. |
| `ion-spinner` | Indicador de carga. |
| `ion-input` | Ingreso de datos del cliente. |
| `ion-textarea` | Observaciones del pedido. |
| `ion-alert` | Confirmación de acciones. |

## Requisitos de instalación

- Node.js
- npm
- Ionic CLI
- Git

## Instalación y ejecución

Clonar el repositorio:

```bash
git clone https://github.com/hOshi123456/campus-cafe.git
```

Ingresar a la carpeta del proyecto:

```bash
cd campus-cafe
```

Instalar las dependencias:

```bash
npm ci
```

Ejecutar la aplicación:

```bash
ionic serve
```

## Compilación

```bash
npm run build
```

## Capturas de pantalla

### Menú principal

<img src="docs/capturas/01-menu.jpeg" width="260" alt="Menú principal">

### Carrito de compras

<img src="docs/capturas/05-carrito.jpeg" width="260" alt="Carrito">

### Sucursales

<img src="docs/capturas/06-sucursales.jpeg" width="260" alt="Sucursales">

### Comprobante

<img src="docs/capturas/10-comprobante.jpeg" width="260" alt="Comprobante">

## Documentación del proyecto

[Trabajo práctico - Funciones y flujo de uso de Campus Café](docs/TrabajoPractico_ProgramacionVI_MarianRomero.pdf)

## Alcance del proyecto

La aplicación simula el proceso de realización de pedidos.
No realiza pagos reales ni envía pedidos a una cafetería.
Los datos del pedido se mantienen temporalmente en memoria.

## Uso de inteligencia artificial

Durante el desarrollo se utilizó ChatGPT como herramienta
complementaria de consulta técnica y teórica, asistencia
en la incorporación de mejoras y resolución de errores.

El registro detallado de su utilización se encuentra
en el archivo [IA.md](IA.md).