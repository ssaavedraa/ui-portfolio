# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Audiencia profesional mixta, sin un objetivo dominante (decisión del usuario: "varios por igual"):
- **Hiring en fintech** — reclutadores, engineering managers y tech leads que evalúan si Santiago encaja en un rol senior / lead / principal / arquitecto.
- **Pares y red técnica** — ingenieros y colegas que lo conocen o lo pueden referir; el sitio respalda su reputación técnica.
- **Consultoría** — prospectos que podrían contratarlo para consultoría o proyectos puntuales.

Situación común: alguien lo encontró (LinkedIn, GitHub, un referido, una charla) y entra a confirmar quién es y qué tan profundo llega. Trabajo del visitante: entender a qué se dedica de verdad y decidir si lo contacta, lo refiere o lo considera.

## Product Purpose

Portafolio personal de Santiago Saavedra A. en santiagosaavedra.com.co. Lo presenta como **ingeniero de backend / infraestructura senior en trayectoria hacia arquitecto**, y le da al visitante lo necesario para evaluar su profundidad y escribirle. Reemplaza un sitio anterior desactualizado (se vendía como "Fullstack Developer", copy grandilocuente, CV 2023). Éxito = el visitante correcto entiende el nivel real y lo contacta/refiere.

## Positioning

Lo que un portafolio vecino no podría copiar con verdad: **su recorrido real y el tipo de sistemas que construye hoy.**

- Arco de carrera: electrónica → frontend → infraestructura financiera. (El usuario lo confirma como marco válido; ver decisión abierta sobre cómo enmarcarlo.)
- Trabajo actual (Littio, backend engineer): construir un **libro contable (ledger) de doble partida** pensado como fuente única de verdad y, por diseño, el componente crítico central del que todo depende — de ahí el foco en **resiliencia y no perder eventos**. Baja latencia en la autorización orquestando **sagas**; servicio resiliente orientado a eventos.
- Forma de entregar: **AI-driven con guardrails**, flujos definidos en una "oficina de agentes" con human-in-the-loop y revisión adversarial sobre el código de dinero.
- En experiencias anteriores: **moderniza la arquitectura de empresas hacia algo limpio y escalable** mientras define estándares de calidad y SDLC; le gusta construir cosas nuevas optimizando el legacy con un **strangler fig bien planeado y acotado**.
- Define el "architecture sense" de Littio y se prepara para transicionar a **arquitecto de la compañía**.

> Nota de uso público: los nombres internos (proyectos, servicios, la oficina de agentes, proveedores, clientes), métricas internas y detalles de arquitectura interna NO van al sitio. Se describe el tipo de trabajo, no secretos. El encuadre "camino a arquitecto" se usa en copy público solo con visto bueno del usuario.

## Operating Context

- Sitio **bilingüe ES/EN equivalente** (decisión del usuario: "ambos iguales"); el visitante elige.
- **Siempre modo oscuro**, sin selector de tema.
- Dominio: santiagosaavedra.com.co. Links: linkedin.com/in/ssaavedraa · github.com/ssaavedraa · ssaavedraa@santiagosaavedra.com.co.

## Capabilities and Constraints

Restricciones no negociables del usuario:
- Modo oscuro siempre; sin theme switcher.
- **No usar su foto** (profile.webp, desactualizada).
- **No incluir la app de la barbería** ni otros side projects pequeños.
- **No blog, no sección de escritos**, nada que requiera redactar entradas.
- Posicionamiento senior; no es alguien que está empezando.
- **Nada que parezca hecho por IA**, ni en diseño ni en texto.

Deuda técnica a corregir en el rediseño:
- SSR: el texto no puede depender de animaciones JS (hoy el hero "And I'm a" con typed.js se corta sin JS).
- Imagen OG propia por página (hoy todas usan la misma, alojada en imgur); metadataBase apunta a imgur.
- CV descargable actualizado (el actual es de 2023, en S3).

Stack incumbente (autoridad del código): Next.js 13 (app router), React 18, TypeScript, Tailwind, assets en S3 (`https://s3.amazonaws.com/santiagosaavedra.com.co/`), analytics Vercel + GA. Fondo actual #1f242d con acento cian #0ef (parte del look a reemplazar, no una restricción).

## Brand Commitments

- **Nombre:** Santiago Saavedra A.
- **Pieza de marca principal:** logo de firma manuscrita `Firma-02.svg` — firma en blanco sobre "SAAVEDRA" en una condensada gris (#C6C6C5, opacidad 0.33), pensada para fondo oscuro. Es el ancla de identidad.
- **Voz (palabras del propio usuario, fuente del copy):** directo, un poco sarcástico, con tecnicismos sin adornar; capaz de bajar el nivel técnico cuando la persona está perdida o no es técnica. Enseñar y compartir conocimiento lo mueve — *"el conocimiento no sirve si no se comparte."* El copy sale de sus palabras, no de slogans inventados.
- **Nunca (anti-voz):** clichés grandilocuentes / con cara de IA — "captivating realm", "passion and expertise", "multi-talented creative mind", y la etiqueta "Fullstack Developer".
- **Líneas de Littio aprobadas** (uso público, ya filtradas):
  - ES: "En Littio diseño y construyo el motor de ledger de doble partida que mueve el dinero de entrada y salida de una fintech: agnóstico de proveedor, orientado a eventos y sobre ejecución durable."
  - EN: "At Littio I design and build the double-entry ledger engine behind a fintech's money-in and money-out — provider-agnostic, event-driven, on durable execution."

## Evidence on Hand

- Contenido real de carrera (CV/LinkedIn): Littio (backend, desde jun 2026), Covinoc (technical lead, feb–jun 2026), plug&lend (principal/tech lead, nov 2024–feb 2026), Henry (mentor, 2023–2024), Zemoga (frontend, 2023–2024), somos Dando (full stack, 2022–2023), antes torre.co, hackathon Web3 Zulu, Huawei (2019–2021). Formación: ingeniero electrónico (U. El Bosque), Node LFW211, inglés C2.
- Assets reales: logo de firma en S3; sitio Next.js incumbente.
- **Ausencias que el trabajo futuro NO debe fabricar:** no hay testimonios, logos de clientes, ni métricas públicas que inventar. El CV asset está desactualizado (2023) y debe reemplazarlo el usuario con la versión vigente.

## Product Principles

1. **Suena a Santiago, no a plantilla ni a IA.** Llano, directo, un poco seco; tecnicismos sin adorno.
2. **Senior por sustancia, no por adjetivos.** Mostrar el trabajo real (ledger, arquitectura, modernización de legacy) en vez de reclamar grandeza.
3. **Solo contenido real.** Nada de proyectos, métricas o testimonios inventados; nada confidencial de Littio.
4. **Enseñar, no presumir.** Compartir conocimiento es parte de quién es; que el tono lo refleje.
5. **Public-safe por defecto.** Describir el tipo de trabajo; nunca codenames internos, clientes, proveedores ni arquitectura interna.

## Accessibility & Inclusion

- Contenido legible **sin JavaScript** (texto en SSR; ninguna frase clave depende de animación).
- Modo oscuro único: asegurar contraste suficiente de texto y controles.
- Bilingüe ES/EN con el idioma del documento correctamente declarado por versión.

## Open Decisions

- **Encuadre de la narrativa:** ¿se cuenta el arco explícito electrónica → frontend → infra financiera (estilo línea de tiempo), o se enmarca distinto? (Pendiente de definir con el usuario en la fase visual.)
- **"Camino a arquitecto" en copy público:** capturado como posicionamiento; usarlo de cara al público requiere visto bueno explícito.
- **buildPath:** sin herramienta de generación de imágenes disponible en esta sesión → se construye **code-first** (la ambición se escribe en el contrato de dirección y se audita al final). No se registra valor en config.
