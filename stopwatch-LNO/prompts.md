# Prompts de desarrollo

## Chatbot utilizado
- ChatGPT (GPT-5.4 en Cursor)

## Objetivo del ejercicio
Crear una pagina web sin dependencias externas con dos modos:
- Cronometro
- Cuenta atras

La aplicacion debe tomar como referencia visual la imagen `res/stopwatch.png` y desarrollarse usando:
- `stopwatch-LNO/index.html`
- `stopwatch-LNO/script.js`

## Plan de implementacion detallado
1. Revisar la estructura semilla disponible en `stopwatch-LNO/`.
2. Rediseñar `index.html` para incluir una sola vista con selector de modo.
3. Crear un display principal grande para `HH:MM:SS` y milisegundos.
4. Añadir un panel de configuracion para la cuenta atras con inputs manuales de horas, minutos y segundos.
5. Incorporar botones de control para iniciar, pausar o reanudar, y limpiar o reiniciar.
6. Integrar los estilos dentro del propio `index.html` para no depender de archivos CSS externos.
7. Replicar el estilo visual de la referencia: fondo claro, display redondeado, bordes oscuros y botones grandes de colores.
8. Implementar en `script.js` un estado separado para cronometro y cuenta atras.
9. Calcular el cronometro usando marcas de tiempo reales con `Date.now()` para evitar desfases.
10. Calcular la cuenta atras desde una duracion configurada y un instante objetivo de finalizacion.
11. Hacer que al cambiar de modo se detenga la ejecucion activa para evitar estados inconsistentes.
12. Validar que la cuenta atras solo inicie con una duracion mayor que cero.
13. Mostrar mensajes de estado claros para inicio, pausa, reanudacion, reinicio y finalizacion.
14. Asegurar un comportamiento responsive para escritorio y movil.
15. Verificar manualmente los casos principales de uso antes de dar por terminada la pagina.

## Prompt final utilizado
```text
Actua como un desarrollador frontend y backend experto. Necesito crear una pagina web sin dependencias externas usando solo HTML, CSS integrado en el HTML y JavaScript puro.

Requisitos funcionales:
- Debe existir un modo Cronometro.
- Debe existir un modo Cuenta Atras.
- La interfaz debe usar una sola pagina con un selector para alternar entre ambos modos.
- La cuenta atras debe configurarse mediante inputs manuales de horas, minutos y segundos.
- Deben existir botones para iniciar, pausar o reanudar, y limpiar o reiniciar.
- El tiempo debe mostrarse en formato HH:MM:SS y milisegundos de tres digitos.
- Cambiar de modo debe detener cualquier ejecucion activa.
- La cuenta atras debe validarse para no iniciar en cero.
- Al terminar la cuenta atras debe mostrarse una senal visual y detenerse en 00:00:00.

Requisitos tecnicos:
- Usar unicamente estos archivos: stopwatch-LNO/index.html y stopwatch-LNO/script.js.
- No usar librerias, frameworks ni dependencias externas.
- Incluir los estilos dentro de index.html.
- Implementar la logica del tiempo con marcas temporales reales para evitar desfases.
- El codigo debe ser funcional, claro y mantenible.

Requisitos de diseno:
- Toma como referencia visual la imagen res/stopwatch.png.
- Usar fondo claro.
- Crear un display grande con bordes redondeados y oscuros.
- Colocar botones grandes y llamativos, con colores diferenciados para iniciar, pausar y limpiar.
- Debe verse bien en escritorio y movil.

Ademas, genera un archivo prompts.md que incluya:
- El objetivo del ejercicio.
- Un plan de implementacion detallado punto por punto.
- El prompt final utilizado.
- El chatbot utilizado.
```
