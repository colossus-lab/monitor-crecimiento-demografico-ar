# Guía de Contribución

¡Gracias por tu interés en contribuir a **Monitor Crecimiento Demográfico AR**! Este proyecto es de código abierto mantenido por **Colossus Lab** y recibimos con gusto contribuciones de desarrolladores, analistas de datos, demógrafos y entusiastas por igual.

## ¿Cómo Contribuir?

Hay varias formas de involucrarse:
- **Reportar Bugs**: Si encuentras algún error en los datos, gráficos o visualizaciones, abre un **[Issue](https://github.com/colossus-lab/monitor-crecimiento-demografico-ar/issues)** detallando el problema y los pasos para reproducirlo.
- **Sugerir Funcionalidades**: ¿Tienes una idea para añadir una nueva gráfica o mejorar la UI? ¡Abre un *Feature Request* en nuestros Issues!
- **Contribuir con Código / PRs**:
  1. Haz un **fork** de este repositorio.
  2. Crea una rama para tu feature o bugfix (`git checkout -b feature/nueva-grafica`).
  3. Realiza tus cambios de forma atómica con mensajes de commit claros.
  4. Envía un **Pull Request (PR)** hacia la rama principal (`main`).
  5. Asegúrate de añadir descripciones claras a tu PR.

## Instrucciones de Desarrollo Local

El proyecto se basa enteramente en HTML estático, con Tailwind CSS a través de CDN y JS nativo usando la biblioteca Chart.js. 

Para comenzar:
1. Asegúrate de tener Git instalado. No requiere servidores de Node complejos ni bundlers en esta etapa (a menos que se especifique lo contrario).
2. Clona tu *fork* localmente.
3. Abre el archivo `index.html` en tu navegador o utilizando algún servidor local rápido como [Live Server en VSCode](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) o con `python -m http.server`.

## Estilo de Código y Directrices
- Todo el código JavaScript debe ir correctamente espaciado o segregado por responsabilidades (funciones separadas para cargar distintas gráficas).
- Por favor usa camelCase para nombres de variables y funciones en JS.
- Mantenemos el HTML accesible y prolijo: usa componentes semánticos y el sistema de clases de Tailwind.

## Código de Conducta
Al participar en este proyecto, se espera un ambiente inclusivo, respetuoso y constructivo. Trata a todos los colaboradores con deferencia y empatía.

¡Esperamos ver tus Pull Requests! 
_— El Equipo de Colossus Lab_
