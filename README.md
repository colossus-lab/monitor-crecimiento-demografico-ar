# Monitor Crecimiento Demográfico AR

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

Dashboard interactivo de análisis demográfico de la República Argentina en un contexto global, basado fundamentalmente en los datos de las **UN World Population Prospects 2024**. 

## Acerca del Proyecto (About)

El **Monitor Crecimiento Demográfico AR** es un proyecto de código abierto desarrollado por **Colossus Lab**. Su propósito es ofrecer una visualización clara, accesible y basada en datos fehacientes sobre las tendencias demográficas fundamentales (fecundidad, esperanza de vida, crecimiento poblacional y proyecciones al siglo XXII) que moldearán el futuro económico y social de Argentina. 
Busca concientizar a analistas, periodistas y hacedores de política pública sobre procesos estructurales a menudo invisibilizados como el envejecimiento poblacional o el inminente fin del "Bono Demográfico".

## Guía de Usuario

El Monitor está diseñado para ser consultado de manera ágil y visual:

1. **Navegación Vertical**: Has scroll o usa el navbar en la parte superior para ir directamente a la categoría que te interese.
2. **Interactividad de Gráficos**: Las visualizaciones están hechas en Chart.js. Puedes:
   - Apagar o encender leyendas haciendo clic en ellas (por ejemplo, ver sólo una región frente a otra).
   - Ver tooltips interactivos colocando el ratón o deslizando sobre la curva.
3. **Modo Oscuro / Claro**: Puedes alternar la visualización según tu preferencia lumínica con el botón superior a la derecha.

### Secciones del Monitor

| Sección | Qué podrás encontrar |
|---------|-------------|
| **Inicio y Síntesis** | KPIs principales con contadores en tiempo real de la crisis demográfica y la tesis del informe. |
| **Población Global** | Comparativas del share poblacional regional con un horizonte hasta 2100. |
| **Fecundidad (TFR)** | El colapso del _Total Fertility Rate_ en Argentina, cruzado con el Cono Sur y países desarrollados. |
| **Longevidad** | Gasto en salud vs Esperanza de Vida, brechas de género en la mortalidad y curvas de envejecimiento. |
| **Estructura Etaria** | El cambio de matriz poblacional, índice de dependencia y agotamiento del bono demográfico. |
| **Proyecciones 2100** | Escenarios del INDEC y la ONU probabilísticos hacia un amesetamiento/caída de la población en Argentina. |

## Instrucciones de Instalación / Desarrollo Local

Ejecutar este dashboard es sumamente sencillo ya que se trata de una SPA (Single Page Application) estática que no depende de transpilers o bundlers como Webpack en su etapa inicial de desarrollo.

1. **Clona el Repositorio**
   ```bash
   git clone https://github.com/colossus-lab/monitor-crecimiento-demografico-ar.git
   cd monitor-crecimiento-demografico-ar
   ```

2. **Abre el proyecto localmente**
   - Puedes abrir `index.html` directamente en tu navegador (doble click).
   - O más recomendado, utiliza una extensión de Servidor Local (ej: *Live Server* de VSCode) o con Python:
     ```bash
     python -m http.server 8000
     ```
     Y visita `http://localhost:8000`

## Contribuir

¡Aceptamos PRs! Para detalles sobre reglas, conductos e instructivos del *fork*, por favor revisa el archivo [CONTRIBUTING.md](./CONTRIBUTING.md).

## Stack Tecnológico

- HTML Semántico 
- **Tailwind CSS** (vía CDN)
- **Chart.js** 
- Animaciones nativas y bibliotecas ligeras (CountUp, scroll-reveal properties).
- Despliegue automático a través de **Vercel**.

## Fuentes de Datos

- United Nations World Population Prospects 2024
- INDEC - Censo 2022 y Proyecciones Poblacionales Vigentes
- Banco Mundial
- Organización Mundial de la Salud (WHO)

## Powered by

**[Colossus Lab](https://www.colossuslab.tech)** · 2026

## Licencia

Distribuido bajo la Licencia **MIT**. Mira el archivo `LICENSE` para más información.
