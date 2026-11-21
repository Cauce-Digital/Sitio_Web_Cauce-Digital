# AGENTS.md — Sitio Web Cauce Digital

**Contrato del agente para Claude Code.** No son sugerencias — son reglas que se siguen siempre, sin excepción, en este repo. Se consulta automáticamente al iniciar cualquier sesión de desarrollo, sin depender de que se active una skill. Origen: documento de planificación #7 (Contrato del Agente), aprobado en la fase de planificación. Actualizado el 5 de agosto de 2026 con las reglas de alcance de archivos y reporte consolidado (antes vivían solo como memoria de sesión de Claude Code).

**Nota de adaptación:** la plantilla estándar asume un backend Express separado, base de datos relacional (Prisma) y autenticación de usuarios. Nada de eso aplica aquí: el sitio es un **monolito Next.js casi estático**, sin login, con **una sola función de servidor** (`/api/contacto`) y **sin base de datos en la v1** (TRD, secciones 3 y 6; Esquema de Backend, sección 2). Este documento reemplaza las secciones que no aplican por los patrones reales del proyecto.

---

## 1. Identificación

**Nombre del proyecto:** Sitio web de Cauce Digital (`caucedigital.cl`)

**Versión:** 1.0 (MVP)

**Fecha de redacción:** 3 de agosto de 2026

**Responsable:** Luis Valdés (Beto), con asistencia de Claude (planificación)

---

## 2. Introducción para Claude Code

```
Estimado Claude Code (y cualquier agente de IA que contribuya a este repo):

Este documento es tu "contrato de trabajo" para el sitio de Cauce Digital.
No son sugerencias — son REGLAS que sigues siempre, sin excepción.

Contexto que no debes perder de vista:
- Este es un sitio casi estático. No inventes backend, tablas ni auth que
  el proyecto no tiene (ver TRD #2 y Esquema de Backend #5).
- Hay UN solo endpoint real: POST /api/contacto. Todo lo demás es contenido
  estático generado desde markdown.
- Si algo aquí entra en conflicto con tus patrones por defecto, ESTE
  DOCUMENTO GANA — está calibrado para el tamaño real de este proyecto,
  no para una app empresarial.

Gracias por tu precisión y por no sobre-construir.
```

---

## 3. Principios generales

### Explicitud sobre brevedad

```
❌ MAL:
const gc = (f) => f?.p?.filter(c => c.pub).sort((a,b) => b.f - a.f);

✅ BIEN:
const getCasosPublicadosOrdenados = (casos) =>
  casos
    ?.filter((caso) => caso.publicado)
    .sort((a, b) => b.fecha.localeCompare(a.fecha));
```

**Por qué:** nombres cortos ahorran 10 caracteres; legibilidad ahorra horas de debugging — y este repo lo mantiene alguien no-desarrollador de formación (Beto) leyendo con Claude Code, no un equipo grande.

### Una función, una responsabilidad

```
❌ MAL:
async function manejarContacto(req) {
  const data = req.body; // sin validar
  await resend.emails.send({ ...data });
  // entrega al destino y valida todo mezclado
}

✅ BIEN:
function validarContacto(data) { return contactoSchema.parse(data); }
async function enviarCopiaAlVisitante(contacto) { /* Resend */ }
async function entregarLeadADestino(contacto) { /* correo/CRM */ }
```

**Por qué:** el endpoint de contacto es el único punto donde algo puede fallar en producción (TRD, sección 7). Separar validación, entrega y copia hace que un error en una parte no oscurezca las otras.

### Error handling: explícito, nunca silencioso

```
❌ MAL:
try {
  await resend.emails.send(payload);
} catch (e) {
  console.log("error");
}

✅ BIEN:
try {
  await resend.emails.send(payload);
} catch (error) {
  console.error("Fallo al enviar copia por Resend", {
    error: error instanceof Error ? error.message : error,
  });
  return { ok: false, error: "No pudimos enviar tu mensaje." };
}
```

**Por qué:** el Flujo (#3, sección 5) exige que el visitante **nunca quede en duda** de si su mensaje llegó. Un error silencioso ahí es directamente un lead perdido.

### Alcance de archivos, sin excepción

El trabajo de Claude Code vive exclusivamente dentro de la carpeta de este proyecto (`~/Desktop/.dev_proyectos_cauce/dev.web-cauce-digital/`). No se lee, busca ni escribe fuera de ella bajo ninguna circunstancia — incluyendo búsquedas de sistema (Spotlight/`mdfind`, Time Machine, `find`/`grep` en directorios ajenos), carpetas de sincronización (Dropbox, Google Drive, iCloud), y otros proyectos de Cauce o de clientes. Si Claude Code necesita algo de afuera, se detiene y pregunta: qué necesita, por qué, y dónde cree que podría estar — Beto decide si lo provee, si busca él mismo, o si autoriza el acceso puntual. Esto aplica incluso si el objetivo es restaurar o corregir algo dentro del proyecto, y aplica también a la limpieza de residuos temporales generados durante una sesión (`/tmp` u otros): no se asume que borrar es inocuo solo porque escribir lo fue.

**Origen de esta regla:** incidente real en la Rebanada 0 (5-ago-2026) — un intento de restaurar `AGENTS.md` derivó en búsquedas de sistema completo sin autorización previa. El resultado fue inofensivo, pero el patrón no: una instrucción acotada a un archivo terminó autorizando una búsqueda sin límite. Detalle completo en `handsoff_v5.md`.

#### Alcance de comandos de terminal (regla dura)
- Todo comando ejecuta y escribe EXCLUSIVAMENTE dentro de la carpeta del proyecto.
- Prohibido /tmp o cualquier ruta fuera del proyecto, incluso para archivos
  temporales o harness de verificación.
- Los temporales van en ./scratch/ (ignorada por git).
- El criterio NO es lee-vs-escribe, sino: ¿sale de la carpeta del proyecto?
- Ningún acceso fuera del proyecto queda autorizado por una instrucción acotada;
  requiere aprobación explícita y separada.

### Reporte consolidado y verificación cruzada

Al cerrar cada rebanada (o un tramo con varios pasos), Claude Code entrega un reporte consolidado: qué comandos ejecutó, qué archivos tocó, resultado de las verificaciones (lint, build, tests), cualquier decisión tomada sobre la marcha que no estaba en el prompt original, y cualquier acceso a archivos fuera del proyecto. El chat cruza ese reporte contra el documento de planificación correspondiente antes de confirmar el cierre — no se asume que "reportó bien" equivale a "está bien". Si el reporte revela una acción fuera del alcance esperado, se detiene el avance hasta aclararlo, aunque el resultado final haya sido inofensivo.

---

## 4. Convenciones de nombres

### Archivos (rutas reales de este proyecto)

```
app/
  api/contacto/route.ts       # la única función de servidor
  servicios/page.tsx          # índice de pilares
  servicios/[slug]/page.tsx   # landing de pilar (plantilla compartida)
  portafolio/page.tsx
  portafolio/[slug]/page.tsx
  blog/page.tsx
  blog/[slug]/page.tsx
  nosotros/page.tsx
  contacto/page.tsx

components/
  ui/                         # shadcn/ui — NO editar el código copiado
  forms/ContactForm.tsx
  sections/Hero.tsx            # secciones de Home (PascalCase)
  sections/DesafiosComunes.tsx

lib/
  content.ts                  # lee y valida frontmatter (gray-matter)
  validations/contacto.ts     # esquema Zod (Esquema de Backend #5, sección 4)

content/
  casos/ihm-chile.md
  blog/[slug].md
```

**Detalle completo del árbol de carpetas:** vive en la Estructura de Archivos (#9), el próximo documento — aquí solo se fija la convención de nombres.

### Variables y funciones

```
✅ BIEN:
const casoSlug = "ihm-chile"                      // claro
const publicado = true                            // boolean sin prefijo raro aquí (viene del frontmatter tal cual)
const getCasoBySlug = (slug) => { ... }            // camelCase
const RATE_LIMIT_MAX_REQUESTS = 5                  // constante, UPPERCASE

❌ MAL:
const cs = "ihm-chile"                             // abreviado
const pub = true                                   // ambiguo
const get_caso_by_slug = (slug) => { ... }         // snake_case en TS
```

### Tipos (TypeScript) — reflejan el Esquema de Backend #5

```typescript
// ✅ BIEN — coincide exactamente con el frontmatter definido en Esquema de Backend #5
type Caso = {
  titulo: string;
  cliente: string;
  fecha: string; // ISO 8601
  publicado: boolean;
  resumen: string;
  imagenPortada: string;
  origenAtribucion?: string;
};

type ContactoPayload = {
  nombre: string;
  telefono: string;
  correo: string;
  empresa: string;
  mensaje: string;
  origen: string; // default "general"
};
```

---

## 5. Patrón: la única función de servidor (`POST /api/contacto`)

Este es el endpoint completo del sitio (TRD, sección 8; Esquema de Backend, sección 4). No se generalizan capas de `routes/services/models` — es un único route handler bien estructurado.

```typescript
// ✅ BIEN — app/api/contacto/route.ts
import { contactoSchema } from "@/lib/validations/contacto";
import { checkRateLimit } from "@/lib/rate-limit";

export async function POST(req: Request) {
  const body = await req.json();

  // 1. Honeypot — si viene lleno, es un bot; responder OK sin procesar
  if (body.honeypot) {
    return Response.json({ ok: true });
  }

  // 2. Rate limiting (TRD sección 7 — obligatorio, no opcional)
  const allowed = await checkRateLimit(req);
  if (!allowed) {
    return Response.json(
      { ok: false, error: "Demasiados intentos. Intenta más tarde." },
      { status: 429 }
    );
  }

  // 3. Validación con Zod (esquema compartido cliente/servidor)
  const parsed = contactoSchema.safeParse(body);
  if (!parsed.success) {
    return Response.json(
      { ok: false, error: "Revisa los datos ingresados." },
      { status: 400 }
    );
  }

  // 4. Entregar al destino comercial + copia al visitante
  try {
    await entregarLeadADestino(parsed.data);
    await enviarCopiaAlVisitante(parsed.data);
    return Response.json({ ok: true });
  } catch (error) {
    console.error("Fallo en /api/contacto", { error });
    return Response.json(
      { ok: false, error: "No pudimos enviar tu mensaje." },
      { status: 500 }
    );
  }
}
```

**Reglas fijas para este endpoint:**
- Nunca confiar solo en la validación del cliente — Zod corre también aquí.
- El honeypot se descarta en silencio (no delatar al bot con un error distinto).
- La respuesta siempre es `{ ok: boolean, error?: string }` — así lo espera el Flujo (#3, sección 5).
- No se persiste el payload en ningún lado (Esquema de Backend #5, sección 4) — se procesa y se descarta.

---

## 6. Patrón: leer contenido markdown (casos y blog)

Reemplaza los patrones de Prisma/BD de la plantilla estándar — aquí "la base de datos" son archivos markdown leídos en build time (TRD, sección 4; Esquema de Backend, sección 3).

```typescript
// ✅ BIEN — lib/content.ts
import matter from "gray-matter";

function getCasoBySlug(slug: string): Caso {
  const raw = fs.readFileSync(`content/casos/${slug}.md`, "utf-8");
  const { data, content } = matter(raw);

  // Falla el build si faltan campos obligatorios — evita publicar contenido
  // incompleto por accidente (Esquema de Backend #5, sección 3).
  if (!data.titulo || !data.fecha || data.publicado === undefined) {
    throw new Error(`Caso "${slug}" tiene frontmatter incompleto`);
  }

  return { ...data, contenido: content } as Caso;
}

function getCasosPublicados(): Caso[] {
  return getAllCasos().filter((caso) => caso.publicado);
}
```

**Regla:** `publicado: false` excluye el archivo del listado **y** de las rutas generadas — no queda accesible ni por URL directa (Flujo #3, página Portafolio).

---

## 7. Testing (v1)

**No hay suite automatizada en el MVP** (TRD, sección 4) — el sitio es de bajo riesgo, sin lógica de negocio compleja. En su lugar, validación manual antes de cada deploy:

- [ ] Formulario: probar los 6 estados del Flujo #3 sección 5 (Vacío → Llenando → Validando → Enviando → Éxito **y** → Error).
- [ ] Publicar un caso de prueba con `publicado: false` → confirmar que no aparece ni es accesible por URL directa.
- [ ] Revisar cada página en celular (breakpoint `<768px`, Flujo #3 sección 9).
- [ ] Confirmar que `?origen=` se propaga correctamente desde una landing de pilar hasta el campo oculto del formulario.

Si el proyecto crece y esto deja de ser suficiente, se reevalúa en una futura actualización de este documento — no se monta una suite "por si acaso" ahora.

**Plan de testing confirmado (no bloquea la v1):** el enfoque es **híbrido por etapas**. Ahora, validación manual (checklist de arriba). El testing automatizado "duro" se suma **cerca de la fase de deploy**, no antes — momento natural porque recién ahí el sitio tiene su forma final y el riesgo de romper algo en producción empieza a justificar el costo de mantener tests. Se retoma al cerrar el Plan de Implementación (#6).

---

## 8. Seguridad: checklist de código

Adaptado a lo que este proyecto realmente tiene (sin auth, sin passwords, sin JWT — no hay cuentas de usuario). El detalle completo vive en Requisitos de Seguridad (#8), el documento siguiente.

- [ ] ¿Valido con Zod en el servidor, no solo en el cliente?
- [ ] ¿El honeypot y el rate limiting están activos en `/api/contacto`?
- [ ] ¿Los secretos (`RESEND_API_KEY`) están en variables de entorno, nunca en el código ni en estos documentos?
- [ ] ¿El sitio sirve todo por HTTPS (lo entrega el hosting)?
- [ ] ¿Los mensajes de error al visitante son claros pero no exponen detalles internos (stack traces, nombres de servicios)?
- [ ] ¿Ninguna imagen o archivo del visitante se guarda sin necesidad (no aplica en v1 — el formulario no sube archivos)?

**No aplica en este proyecto:** bcrypt, JWT, cookies de sesión, roles/permisos, sanitización contra SQL injection (no hay SQL en la v1).

---

## 9. Logging

Sin servicio de logging dedicado en la v1 (TRD, sección 13) — basta el logging que captura la plataforma de hosting (Vercel/Cloudflare).

```typescript
// ✅ BIEN — contexto mínimo, sin librería extra
console.error("Fallo en /api/contacto", {
  error: error instanceof Error ? error.message : String(error),
  timestamp: new Date().toISOString(),
});

// ❌ MAL
console.log("error");
```

Si el proyecto crece a Fase 2/3 (CRM, diagnóstico con BD), se reevalúa sumar un logger estructurado — no antes.

---

## 10. Performance: reglas de oro

Objetivo del PRD: Home **< 2,5 s en móvil** (PRD, sección 7).

- [ ] **Generación estática:** todo lo que no sea `/api/contacto` se sirve pre-generado (SSG).
- [ ] **Imágenes:** siempre optimizadas — `next/image` en Vercel, o el loader/Cloudflare Images si el hosting final es Cloudflare Pages (TRD, sección 3).
- [ ] **Animación acotada:** CSS + Intersection Observer para el scroll-reveal general; Motion solo donde el Brief (#4, sección 12) lo indica, con LazyMotion.
- [ ] **Sin JS innecesario:** no agregar librerías pesadas "por si sirven" — cada dependencia nueva se declara en el TRD (#2) antes de instalarse.
- [ ] **Timeout en llamadas externas** (Resend): no dejar una request colgando indefinidamente si el servicio no responde.

---

## 11. Revisión de código: checklist

Antes de cada commit:

- [ ] ¿Nombres de variables/funciones son claros (sección 3)?
- [ ] ¿Error handling explícito donde algo puede fallar (formulario, lectura de markdown)?
- [ ] ¿Linter pasa (ESLint + Prettier, TRD sección 12)?
- [ ] ¿No hay `console.log` suelto sin contexto (sección 9)?
- [ ] ¿No hay secretos hardcodeados?
- [ ] ¿Sigue la estructura de carpetas fijada en Estructura de Archivos (#9)?
- [ ] ¿Toda dependencia nueva está declarada en el TRD (#2) antes de este commit?

---

## 12. Ubicación en el repo

```
caucedigital-sitio/
├── AGENTS.md              ← este archivo
├── README.md
├── package.json
├── app/
├── components/
├── lib/
├── content/
└── ...
```

---

## 13. Cambios a este documento

Dado el tamaño del equipo (Beto + Claude Code, sin equipo grande que coordinar), el protocolo se simplifica respecto a la plantilla estándar:

- **Cambios pequeños** (agregar un patrón, ajustar una convención): se editan directo, se anota en el próximo handoff.
- **Cambios grandes** (ej. cambiar la estructura de carpetas, sumar una capa nueva): se decide con Beto primero — un paso a la vez, con confirmación (protocolo compartido con `cauce-planificacion`, sección 4).

---

## Anexo A: Comandos frecuentes

```bash
# Desarrollo local
npm run dev                    # Servidor de desarrollo Next.js
npm run lint                   # ESLint check
npm run lint:fix               # Auto-fix

# Build y validación de contenido
npm run build                  # Falla si algún markdown tiene frontmatter incompleto

# Deploy
git push origin main           # Auto-deploy (Vercel o Cloudflare Pages, TRD sección 3)

# Dependencias
npm audit                      # Antes de cada deploy (TRD sección 5)
```

---

*Documento vivo: si la implementación exige ajustar un patrón, se actualiza este archivo directamente (fuente de verdad del repo) y se refleja en el próximo handoff de `cauce-vibecoding`. Cambios grandes se deciden con Beto primero (sección 13).*

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
