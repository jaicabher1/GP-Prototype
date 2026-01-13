# GP-Prototype - Copiloto Genético 🧬

## Descripción
Prototipo de alta fidelidad de un Sistema de Soporte a la Decisión Clínica (CDSS) diseñado para genetistas clínicos. Desarrollado siguiendo metodología Design Thinking para reducir la fatiga visual y cognitiva en el análisis de secuencias genéticas.

## 🚀 Cómo Probar el Prototipo

### Requisitos Previos
- Navegador web moderno (Chrome, Firefox, Safari, Edge)
- No requiere instalación adicional

### Pasos para Probar las Funcionalidades

#### 1. **Abrir la Aplicación**
- Abrir `index.html` en tu navegador
- Verás el dashboard principal con paleta de colores pasteles (diseñada para reducir fatiga visual)

#### 2. **Probar Carga de Archivos FASTQ**
- Hacer clic en "Seleccionar Archivo FASTQ"
- Elegir cualquier archivo `.fastq` de la carpeta `fastq_samples/`:
  - `paciente_juan.fastq` (contiene variantes patogénicas)
  - `paciente_maria.fastq` (contiene variantes inciertas)
  - `control_negativo.fastq` (principalmente benignas)
- Observar la **barra de progreso simulada** que imita el procesamiento real
- **Resultado esperado**: Se carga una tabla con variantes clasificadas por colores

#### 3. **Sistema de Semáforos de Riesgo**
Después de cargar un archivo, verás las variantes clasificadas:

- 🔴 **ROJO (Patogénica)**: Variantes que requieren atención inmediata
  - Ejemplo: "BRCA1 c.185delAG" → Riesgo alto de cáncer de mama
- 🟡 **AMARILLO (Incierta)**: Variantes que requieren revisión manual
  - Ejemplo: "TP53 c.524G>A" → Significado clínico incierto
- 🟢 **VERDE (Benigna)**: Variantes filtradas (ocultas por defecto para reducir ruido)
  - Usar el toggle "Mostrar Benignas" para visualizarlas

#### 4. **Filtros Interactivos**
- **Por Riesgo**: Seleccionar "Patogénica", "Incierta", o "Benigna"
- **Por Gen**: Escribir nombres como "BRCA1", "TP53", "MLH1"
- **Mostrar/Ocultar Benignas**: Toggle para limpiar el ruido visual

#### 5. **Integraciones Simuladas**
Para cada variante, probar los botones:
- **"Ver en ClinVar"**: Simula consulta a base de datos ClinVar
- **"Ver en OMIM"**: Simula consulta a base de datos OMIM
- **Resultado esperado**: Ventanas emergentes con información clínica simulada

#### 6. **Chatbot de Asistencia Genética**
- Localizar el **icono de chat flotante** en la esquina inferior derecha
- Hacer clic para abrir el chatbot
- Probar estas consultas de ejemplo:
  
  **Consultas sobre Variantes:**
  - "¿Qué significa rs80357713?"
  - "Explícame BRCA1 c.185delAG"
  - "¿Cuál es el riesgo de TP53 c.524G>A?"
  
  **Consultas sobre Genes:**
  - "¿Qué hace el gen BRCA1?"
  - "Dime sobre MLH1"
  - "¿Qué es el síndrome de Lynch?"
  
  **Consultas Generales:**
  - "¿Cómo interpreto una variante VUS?"
  - "¿Qué es ClinVar?"
  - "Ayuda con la interpretación"

- **Resultado esperado**: Respuestas contextualizadas que asisten sin diagnosticar

#### 7. **Funciones de Exportación**
- **"Exportar Informe"**: Genera un PDF simulado con el reporte clínico
- **"Exportar a Excel"**: Descarga los resultados en formato tabular
- Verificar que se descarguen los archivos correspondientes

### 🎯 Casos de Uso para Demostración

#### Caso 1: Flujo Completo del Genetista
1. Cargar `paciente_juan.fastq`
2. Observar que aparecen 2 variantes rojas (patogénicas)
3. Hacer clic en "Ver en ClinVar" para la variante BRCA1
4. Consultar al chatbot: "¿Qué significa BRCA1 c.185delAG?"
5. Exportar informe final

#### Caso 2: Reducción de Ruido Visual
1. Cargar `control_negativo.fastq`
2. Verificar que las variantes benignas están ocultas por defecto
3. Activar "Mostrar Benignas" para ver todas
4. Desactivar nuevamente para limpiar la vista

#### Caso 3: Asistencia del Chatbot
1. Abrir chatbot
2. Preguntar: "¿Cómo interpreto una variante con significado incierto?"
3. Observar respuesta educativa que guía sin diagnosticar

## 🎨 Características de Diseño Anti-Fatiga

- **Paleta Pastel**: Azules clínicos suaves, verdes menta, cremas
- **Espaciado Generoso**: Mucho espacio en blanco para reducir carga cognitiva
- **Tipografía Clara**: Fuentes legibles y tamaños apropiados
- **Contraste Suave**: Evita colores agresivos que causan fatiga visual

## 🔬 Tecnologías Utilizadas

- HTML5 Semántico
- CSS3 (Flexbox/Grid)
- JavaScript Vanilla (ES6+)
- Simulación de APIs externas (ClinVar, OMIM)

## 📁 Estructura del Proyecto

```
GP-Prototype/
├── index.html          # Aplicación principal
├── styles.css          # Estilos anti-fatiga
├── script.js           # Lógica de simulación
├── README.md           # Esta guía
└── fastq_samples/      # Archivos de prueba
    ├── paciente_juan.fastq
    ├── paciente_maria.fastq
    └── control_negativo.fastq
```

## ⚡ Funcionalidades Implementadas

- ✅ Carga y procesamiento simulado de archivos FASTQ
- ✅ Sistema de clasificación por semáforos (Rojo/Amarillo/Verde)
- ✅ Filtrado inteligente de variantes benignas
- ✅ Chatbot de asistencia contextual
- ✅ Integración simulada con ClinVar y OMIM
- ✅ Exportación de informes
- ✅ Interfaz anti-fatiga visual
- ✅ Dashboard responsivo

---

**Desarrollado con metodología Design Thinking para G7Innovation**  
*Transformando la genética clínica a través del diseño centrado en el usuario* 🧬✨