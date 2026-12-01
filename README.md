# La Encuesta · Laboratorio 1

Interfaz de la Encuesta (registro, preguntas y administración) construida con React y Vite usando componentes, props y children, siguiendo el libro «React sin magia» (secciones 02-08 a 03-07). Todavía no tiene estado: los formularios se muestran pero no guardan datos.

## Cómo ejecutar

Requisitos: Node 22 LTS.

```bash
git clone https://github.com/smnogales-byte/lab1_PIC.git
cd lab1_PIC
npm install
npm run dev
```

Abrir la dirección que muestra Vite (por defecto http://localhost:5173).

## Estructura

```
src/
├── App.jsx                 Compone las tres pantallas, cada una dentro de un Panel
├── main.jsx
├── index.css               Vacío: el estilo llega en el capítulo 06 del libro
├── data/questions.js       Las 3 preguntas de prueba
└── components/
    ├── Header.jsx
    ├── Footer.jsx
    ├── Panel.jsx           section + h2, recibe id, title y children
    ├── RegisterForm.jsx    Nombre, correo y carrera (label + htmlFor)
    ├── QuestionCard.jsx    fieldset + legend, recibe question, number, total y children;
    │                       incluye formatProgress, función pura que solo usa él
    ├── ChoiceOption.jsx    Radio con su label
    ├── TextAnswer.jsx      textarea con nombre accesible (aria-labelledby)
    └── AdminQuestionForm.jsx
```

## Declaración de uso de IA

Se usó Claude (Anthropic) como apoyo. Se le pidió generar la estructura del proyecto y los 8 componentes a partir del enunciado del laboratorio, del archivo questions.js del kit y de las secciones 02-08 a 03-07 del libro. Cambios realizados por el estudiante: [describe aquí lo que revisaste o modificaste].
