# TaskMaster - Organizador de Tareas

Mini aplicación web interactiva para gestionar tareas, priorizando la persistencia local de datos y la validación estricta de la información ingresada por el usuario.

## ✅ Checklist de Cumplimiento Técnico
- [x] **Estructura y maqueta:** Proyecto maquetado desde cero, separación de HTML, CSS y JS, sin CSS inline.
- [x] **DOM y eventos:** Uso de selectores modernos, creación/eliminación de elementos dinámicos en el DOM. Eventos independientes (`click`, `input`, `submit`).
- [x] **Formulario y validaciones:** Formulario con 5 campos. Múltiples reglas validadas: Campo requerido, Regex de correo, Longitud mínima, Coincidencia cruzada (confirmar correo) y Lógica de negocio propia (fecha no puede ser pasada y título único).
- [x] **Datos y persistencia:** Almacenamiento, recuperación y borrado gestionado íntegramente con `localStorage`.

## 🚀 Instrucciones Operativas
1. Clonar o descomprimir la carpeta del proyecto.
2. Abrir el archivo `index.html` en cualquier navegador moderno (Chrome, Edge, Firefox).
3. Ingresar datos en el formulario para observar la retroalimentación de las validaciones en tiempo real.
4. Presionar "Agregar tarea" y verificar la aparición del elemento en la lista.
5. Recargar la página para constatar la persistencia a través de LocalStorage.

## 📸 Capturas de Pantalla

### 1. Agregando Tarea
![Agregando Tarea](Capturas%20de%20pantalla%20de%20errores%20y%20los%20registros%20agregados/Agregando%20Tarea.PNG)

### 2. Validaciones: Error en el Correo
![Error Correo](Capturas%20de%20pantalla%20de%20errores%20y%20los%20registros%20agregados/Error%20correo.PNG)

### 3. Validaciones: Error en la Fecha
![Error Fecha](Capturas%20de%20pantalla%20de%20errores%20y%20los%20registros%20agregados/Error%20Fecha.PNG)

### 4. Registros Agregados Exitosamente
![Tareas Varias](Capturas%20de%20pantalla%20de%20errores%20y%20los%20registros%20agregados/Tareas%20Varias.PNG)
---

## 📝 V. PREGUNTAS DE CIERRE (Reflexión)
1. **¿Por qué elegiste esta temática y cómo influyó en el diseño del formulario y de las validaciones?**
Elegí un organizador de tareas porque es una herramienta súper práctica del día a día. Esto me llevó a usar distintos tipos de entradas de datos, como selectores de fecha para los plazos y listas desplegables para categorizar la información, obligándome a validar formatos muy distintos.
2. **¿Qué validación fue la más compleja de implementar y cómo la resolviste?**
La de evitar que se ingresen tareas con el mismo título y la de confirmación de correo. Lo resolví usando métodos de arreglos en JavaScript (como .some()) para revisar el historial de tareas guardadas antes de autorizar el registro.
3. **¿Qué parte de la manipulación del DOM mejoró más la experiencia de usuario en tu aplicación?**
El poder crear y borrar elementos de la lista en tiempo real. Insertar las etiquetas de las tareas directamente desde JavaScript sin tener que refrescar la página hace que se sienta como una aplicación fluida y moderna.
4. **¿Por qué elegiste LocalStorage o Fetch como opción de persistencia, y qué limitación técnica intrínseca tiene esa elección?**
Opté por LocalStorage por su rapidez y simplicidad para prototipos. La limitación técnica es que los datos solo viven de forma local en ese navegador específico; si se limpia la caché o se abre la app desde el celular, la información no estará ahí.
5. **Si tuvieras 2 horas más de desarrollo autónomo, ¿qué mejora implementarías y por qué?**
Le agregaría un botón para poder editar los detalles de una tarea ya guardada (en lugar de tener que borrarla y hacerla de nuevo) y sumaría filtros visuales para ver las tareas separadas por categoría.