# MÓDULO 3 DESAFÍO ACADEMIA LATAM  
# 💻 Desafío 3 – Funciones (Eventos de teclado)

Este proyecto forma parte del **Desafío 3 – Funciones**, donde se aplican conceptos de
JavaScript relacionados con **funciones**, **eventos** y **manipulación del DOM**.

En este ejercicio se implementa una página interactiva que responde a **eventos del teclado**
para cambiar colores y crear nuevos elementos dinámicamente.


## 🧠 Aprendizajes aplicados

- Uso de **variables globales**.
- Captura de eventos del teclado con `keydown`.
- Uso de condicionales (`if / else if`).
- Manipulación del DOM con `getElementById` y `createElement`.
- Uso de funciones para reutilizar lógica.
- Creación dinámica de elementos HTML.


## ⚙️ Lógica del ejercicio

1. **Variable global (`let`)**
   - `color`: almacena el color según la tecla presionada por el usuario.

2. **Div principal**
   - Se crea un div con id `"key"` de **200px por 200px**, color blanco y borde negro.

3. **Evento de teclado**
   - Se utiliza `document.addEventListener("keydown", function(event){...})` para detectar la tecla presionada.

4. **Asignación de colores al div existente**
   - Al presionar:
     - `a` → guarda el color rosado y cambia el div `"key"` a rosado.
     - `s` → guarda el color naranjo y cambia el div `"key"` a naranjo.
     - `d` → guarda el color celeste y cambia el div `"key"` a celeste.

5. **Creación de nuevos divs**
   - Al presionar:
     - `q` → se crea un nuevo div morado.
     - `w` → se crea un nuevo div gris.
     - `e` → se crea un nuevo div café.
   - Cada div nuevo tiene dimensiones de **200px por 200px**.

6. **Función `crearDiv(color)`**
   - Se encarga de:
     - Crear un nuevo `div`.
     - Asignarle ancho, alto y color.
     - Insertarlo en el documento.


## 🧩 Ejemplo de funcionamiento

- Presionar **A** → el div `"key"` cambia a rosado.  
- Presionar **S** → cambia a naranjo.  
- Presionar **D** → cambia a celeste.  
- Presionar **Q** → se crea un div morado.  
- Presionar **W** → se crea un div gris.  
- Presionar **E** → se crea un div café.  


---

## ✅ Resultado esperado

El usuario debe visualizar:

- Un div inicial blanco con borde negro.
- Cambios de color al presionar las teclas `a`, `s` o `d`.
- Nuevos divs creados dinámicamente al presionar `q`, `w` o `e`.

---

## 📂 Estructura del proyecto

Los nombres de los archivos corresponden a los requerimientos del enunciado del desafío:

- `1_funcion.js`
- `2_arrow.js`
- `pintar.html` / `script.js`
- `4_colores.html`
- Archivo correspondiente al ejercicio de teclado y colores.
