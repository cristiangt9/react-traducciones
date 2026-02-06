# React i18n Demo

Proyecto de ejemplo que muestra como implementar traducciones (internacionalizacion) en una aplicacion React usando **react-i18next**.

Completamente dockerizado: no necesitas instalar Node ni ninguna dependencia en tu maquina.

## Stack

- React 19
- Vite 6
- i18next + react-i18next
- i18next-browser-languagedetector
- Docker + Docker Compose

## Ejecucion

```bash
docker compose -f composer.yml up --build
```

La aplicacion estara disponible en [http://localhost:5173](http://localhost:5173).

## Que demuestra

| Concepto | Donde se usa | Descripcion |
|----------|-------------|-------------|
| Traduccion basica | `t('nav.title')` | Textos estaticos traducidos segun el idioma activo |
| Interpolacion | `t('welcome.greeting', { name: 'Developer' })` | Variables dinamicas dentro de traducciones |
| Pluralizacion | `t('features.message', { count })` | Singular/plural automatico segun el valor del contador |
| Componente Trans | `<Trans i18nKey="..." />` | Traducciones que contienen HTML embebido |
| Cambio de idioma | `i18n.changeLanguage('en')` | Cambio en vivo sin recargar la pagina |
| Deteccion automatica | `LanguageDetector` | Detecta el idioma del navegador al cargar |

## Idiomas disponibles

- Espanol (es) - idioma por defecto
- Ingles (en)
- Frances (fr)

## Estructura del proyecto

```
src/
├── i18n.js                    # Configuracion de i18next
├── main.jsx                   # Entry point
├── App.jsx                    # Layout principal
├── App.css                    # Estilos
├── components/
│   ├── LanguageSwitcher.jsx   # Selector de idioma
│   ├── Welcome.jsx            # Seccion con interpolacion y Trans
│   └── Features.jsx           # Lista de features + demo de pluralizacion
└── locales/
    ├── es.json                # Traducciones en espanol
    ├── en.json                # Traducciones en ingles
    └── fr.json                # Traducciones en frances
```

## Como anadir un nuevo idioma

1. Crear el archivo de traducciones en `src/locales/` (por ejemplo `de.json`) copiando la estructura de cualquier idioma existente.

2. Importar y registrar el idioma en `src/i18n.js`:

```js
import de from './locales/de.json';

// Dentro de resources:
de: { translation: de },
```

3. Anadir el codigo del idioma al array en `src/components/LanguageSwitcher.jsx`:

```js
const languages = ['es', 'en', 'fr', 'de'];
```

4. Anadir el nombre del idioma en cada archivo de traduccion existente:

```json
"languages": {
  "de": "Aleman"
}
```

## Hot reload

Los archivos `src/` estan montados como volumen en Docker, por lo que cualquier cambio en el codigo se refleja automaticamente en el navegador sin necesidad de reconstruir la imagen.
