# SECURITY.md — Sitio Web Cauce Digital

**Requisitos y protocolo de seguridad de este repo.** Origen: documento de planificación #8 (Requisitos de Seguridad), aprobado en la fase de planificación. Se consulta junto con `AGENTS.md` al trabajar cualquier cambio que toque `/api/contacto`, secretos o el manejo de datos del visitante. Actualizado el 5 de agosto de 2026.

---

## 1. Identificación

**Nombre del proyecto:** Sitio web de Cauce Digital (`caucedigital.cl`)

**Nivel de riesgo:** **Bajo.** Sitio público, sin cuentas de usuario, sin datos persistidos, sin dinero transando por el sitio. El riesgo real no es "robo de datos" (no hay dónde robarlos) sino **abuso del único endpoint público** y **costos por tráfico malicioso** (TRD, sección 7).

**Versión:** 1.0 (MVP)

**Fecha de redacción:** 3 de agosto de 2026

**Responsable de seguridad:** Luis Valdés (Beto), con asistencia de Claude (planificación)

---

## 2. Clasificación de datos y riesgo

No hay tablas de usuarios ni historial — lo que circula por el sitio es más simple, pero igual merece precisión.

| Dato | Sensibilidad | Dónde vive | Protección |
|---|---|---|---|
| **Datos del formulario** (nombre, teléfono, correo, empresa, mensaje) | Media — son datos personales de un tercero, aunque de tránsito | En memoria durante la request; **no se persiste** (Esquema de Backend #5, sección 4) | HTTPS en tránsito; no se loguea el contenido del mensaje en texto plano en logs de error (solo metadata: timestamp, éxito/fallo) |
| **`RESEND_API_KEY`** | Crítica | Variable de entorno | Nunca en código, nunca en estos documentos (regla de la skill, sección 4) |
| **Credenciales del proveedor de rate limiting** (sección 6) | Crítica | Variable de entorno | Igual que arriba |
| **Contenido markdown** (casos, blog) | Baja — es contenido que de todas formas se publica | Repositorio git | Repo privado (TRD, sección 12); no hay dato sensible en el contenido, solo control de quién puede editarlo |
| **Contadores de rate limit** (IP + timestamp, ventana corta) | Baja | Redis del proveedor externo (sección 6) | Retención corta (minutos), solo para contar abuso, no identifica a nadie más allá de lo necesario |

**Por qué el riesgo es bajo y no medio:** la clasificación de la plantilla estándar sube a "medio" cuando hay "datos de usuarios" persistidos. Aquí los datos del visitante existen solo durante el procesamiento de una request — la arquitectura ya minimiza el riesgo por diseño (TRD, sección 7: "no se almacena información sensible de visitantes en una base de datos propia").

---

## 3. Autenticación — no aplica

Este sitio es una vitrina pública sin cuentas de usuario, sin login y sin roles (Flujo #3, nota de adaptación). Ninguna sección de autenticación de la plantilla estándar (JWT, bcrypt, cookies de sesión) aplica aquí. Si en Fase 2+ se suma un panel CMS con login para Beto, esta sección se redacta entonces — no antes (principio de no documentar lo que aún no es un caso de uso real, skill sección 1).

---

## 4. Autorización — no aplica

Sin cuentas, no hay roles que distinguir ni escalada de privilegios que prevenir. Mismo razonamiento que la sección 3.

---

## 5. Protección contra ataques comunes

Solo los vectores reales de este proyecto — no se documentan ataques contra superficies que no existen (ej. SQL injection sin SQL).

### XSS (Cross-Site Scripting)

React escapa el contenido por defecto. Regla fija:

```
❌ NUNCA usar dangerouslySetInnerHTML con datos del formulario de contacto
✅ El contenido markdown (casos, blog) pasa por remark/rehype (TRD, sección 4)
   antes de renderizarse — sanitiza aunque lo escriba Beto, no un visitante
```

**Riesgo real:** bajo — el único input de un desconocido es el formulario, y ese contenido nunca se renderiza de vuelta en una página pública (se envía por correo, no se muestra en el sitio).

### Inyección de cabeceras de correo (Email Header Injection)

Vector específico de este proyecto: el formulario envía datos del visitante a Resend. Si un campo como "nombre" o "empresa" permitiera saltos de línea sin sanitizar, alguien podría intentar inyectar cabeceras SMTP adicionales (`Bcc:`, `Subject:` falsos) para usar el formulario como relay de spam.

**Mitigación ya presente, se confirma aquí:**
- El esquema Zod (Esquema de Backend #5, sección 4) valida formato antes de llegar a Resend.
- Resend arma la request como JSON estructurado (SDK), no concatenando texto crudo en cabeceras — esto elimina el vector clásico por diseño del proveedor.
- **Regla adicional:** nunca interpolar el campo `mensaje` del visitante directamente en el asunto (`subject`) del correo sin sanitizar saltos de línea, aunque el SDK ya proteja el cuerpo.

### CSRF (Cross-Site Request Forgery) — no aplica

No hay sesiones ni cookies de autenticación que un atacante pueda aprovechar; el endpoint es público, sin estado, y cualquiera puede invocarlo intencionalmente (para eso está el rate limiting, sección 6).

### SQL Injection — no aplica

No hay SQL en la v1 (Esquema de Backend #5, sección 2).

### Content Security Policy (CSP)

No es obligatorio dado el riesgo bajo, pero es gratis de agregar y reduce superficie de XSS igual — se configura vía headers en `next.config.ts`. Se deja como buena práctica de bajo costo, no como requisito bloqueante.

---

## 6. Anti-abuso del formulario de contacto (resuelve el pendiente de Estructura de Archivos #9)

El TRD (sección 7) ya fijó que honeypot + rate limiting son obligatorios en `/api/contacto`. Lo que faltaba decidir era **el mecanismo** de rate limiting — se resuelve aquí.

### Por qué no basta con "en memoria"

Un contador en memoria dentro de la función serverless **no protege de forma confiable**: cada invocación puede caer en una instancia distinta (especialmente en Vercel/Cloudflare, donde las funciones escalan horizontalmente), así que el conteo se resetea sin aviso y dos requests "consecutivas" del mismo atacante pueden caer en instancias que no se hablan entre sí.

### Decisión: Upstash Redis + `@upstash/ratelimit`

**Por qué esta opción y no otra:**
- Es un servicio HTTP externo (no requiere conexión persistente ni driver de BD) — funciona igual de bien en Vercel que en Cloudflare Pages, así que **no depende de la decisión de hosting que el TRD dejó abierta hasta el deploy** (TRD, sección 3).
- Free tier generoso para el volumen de tráfico esperado de este sitio (~10 leads/mes, PRD sección 3).
- Es la solución estándar recomendada para rate limiting en runtimes serverless/edge — mantenida activamente, MIT.

**Alternativa considerada y descartada por ahora:** rate limiting nativo de la plataforma (Vercel Firewall / Cloudflare Rate Limiting Rules). Es una capa adicional legítima *una vez* que el hosting esté decidido en el deploy, pero no puede ser **la** solución hoy porque el TRD todavía no fija el hosting — se puede sumar como defensa en profundidad después, sin reemplazar a Upstash.

**Nueva dependencia — se declara aquí y se agrega al TRD (#2):**

| Recurso | Rol | Plan | Costo |
|---|---|---|---|
| **Upstash Redis** | Contador de rate limiting para `/api/contacto` | Free tier | CLP 0 al volumen esperado |
| **`@upstash/ratelimit`** | Librería que implementa la ventana deslizante sobre Upstash | MIT | — |

```typescript
// ✅ lib/rate-limit.ts
import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

const redis = Redis.fromEnv(); // lee UPSTASH_REDIS_REST_URL / UPSTASH_REDIS_REST_TOKEN

const ratelimit = new Ratelimit({
  redis,
  limiter: Ratelimit.slidingWindow(5, "10 m"), // 5 envíos por IP cada 10 minutos
});

export async function checkRateLimit(req: Request): Promise<boolean> {
  const ip = req.headers.get("x-forwarded-for") ?? "unknown";
  const { success } = await ratelimit.limit(ip);
  return success;
}
```

**Por qué 5 cada 10 minutos:** un visitante real envía el formulario una vez, quizás dos si se equivocó. Cinco intentos en diez minutos ya es un margen cómodo para error humano sin abrir la puerta a un bot que reintenta en loop. Se puede ajustar tras observar tráfico real — no es un número final.

**Honeypot:** ya definido en el Contrato del Agente (#7, sección 5) — campo oculto que un humano nunca completa; si llega lleno, se descarta en silencio sin consumir cuota de rate limit ni disparar el envío a Resend.

---

## 7. Gestión de secretos

Variables de entorno reales de este proyecto (nunca en código ni en documentos de planificación — regla general de la skill, sección 4):

```
RESEND_API_KEY=              # Correo transaccional
UPSTASH_REDIS_REST_URL=      # Rate limiting (sección 6)
UPSTASH_REDIS_REST_TOKEN=
```

Viven en `.env.local` (desarrollo, no se commitea) y en las variables de entorno del hosting elegido (producción). El `.env.example` (Estructura de Archivos #9, sección 9) lista las claves sin valores.

---

## 8. Protección de costos (denial of wallet)

Ya desarrollado en profundidad en el TRD, sección 7 — aquí solo el checklist operable:

- [ ] Si el hosting final es **Vercel**: configurar Spend Management con tope de gasto **desde el día uno**, con la acción de pausar el proyecto al alcanzarlo (TRD, sección 7).
- [ ] Si el hosting final es **Cloudflare Pages**: no requiere tope — la exposición es estructuralmente nula (ancho de banda ilimitado, DDoS incluido).
- [ ] En ambos casos: rate limiting de la sección 6 activo antes del primer deploy público, no como tarea "post-lanzamiento".

---

## 9. Auditoría y logging — alcance mínimo

No hay audit log de acciones de usuario porque no hay usuarios que actúen sobre datos propios (sección 4). El único evento que vale la pena registrar es el resultado del envío del formulario, ya cubierto en el Contrato del Agente (#7, sección 9): `console.error` con contexto mínimo, capturado por el logging de la plataforma de hosting. No se monta un servicio de logging dedicado en la v1.

---

## 10. Cumplimiento regulatorio (Chile)

**Ley 21.719 de Protección de Datos Personales:** publicada en diciembre de 2024, **entra en plena vigencia el 1 de diciembre de 2026** — reemplaza a la Ley 19.628. Aplica a toda entidad que trate datos personales en Chile, sin excluir a las PYMEs (aunque durante el primer año de vigencia, diciembre 2026–2027, las PYMEs solo enfrentan amonestaciones, no multas). El sitio de Cauce trata datos personales de terceros (nombre, correo, teléfono del visitante) a través del formulario, así que aplica.

**Cómo este proyecto ya se alinea, sin trabajo extra:**
- **Minimización de datos:** el dato no se persiste (Esquema de Backend #5, sección 4) — no hay una base que resguardar ni de la que alguien pueda pedir eliminación, porque no queda guardada en ningún lado propio del sitio.
- **Transparencia:** el copy del formulario ya explica para qué se piden los datos (contactar al visitante, PRD Caso 4).

**Página de Política de Privacidad:** ya sumada al alcance del Flujo #3 — ver sección 14 para el detalle de la decisión y qué documentos se actualizaron.

**Fase 2/3 (fuera de la v1):** si se persiste el lead en un CRM (TRD, roadmap Fase 2) o se suma BD (Fase 3), ahí sí aplican obligaciones adicionales de la Ley 21.719 (registro de tratamiento, posible designación de encargado según volumen) — se evalúa en ese momento, no antes.

---

## 11. Backups y disaster recovery

No hay base de datos que respaldar en la v1. El contenido (casos, blog, código) vive en git — el propio historial de commits **es** el backup, sin configuración adicional. Si Supabase llega en Fase 3, el TRD (sección 6) ya fija el protocolo de migraciones, que incluye no desarrollar contra producción.

---

## 12. Monitoreo — alcance mínimo

| Señal | Causa probable | Acción |
|---|---|---|
| Rate limit activado repetidamente desde una IP | Bot o ataque de spam al formulario | Ya bloqueado automáticamente (sección 6); revisar logs si persiste |
| Certificado SSL por expirar | Mantenimiento | Automático en Vercel/Cloudflare, sin acción manual |
| Gasto acercándose al tope (si Vercel) | Tráfico anómalo o pico legítimo | Revisar Spend Management (sección 8) antes de que pause el sitio |

No se monta Sentry/DataDog en la v1 — el logging de la plataforma de hosting es suficiente para el riesgo de este proyecto (sección 9).

---

## 13. Checklist de seguridad pre-deploy

- [ ] `RESEND_API_KEY` y credenciales de Upstash en variables de entorno del hosting, no en el código
- [ ] HTTPS habilitado (automático en Vercel/Cloudflare)
- [ ] Honeypot + rate limiting activos en `/api/contacto` (sección 6) — el único endpoint público
- [ ] Tope de gasto configurado si el hosting final es Vercel (sección 8)
- [ ] `npm audit` sin vulnerabilidades críticas sin resolver (TRD, sección 5)
- [ ] Mensajes de error al visitante no exponen detalles internos (Contrato Agente #7, sección 8)
- [ ] Decisión tomada sobre la política de privacidad (sección 10) — aprobada o conscientemente pospuesta

---

## 14. Decisión de alcance: página de Política de Privacidad — resuelta

**Decisión (confirmada por Beto):** Opción B, **página `/privacidad` dedicada**, enlazada solo desde el footer (no desde el menú principal — no es una página de producto). Se suma:

- **Página `/privacidad`** (Flujo #3, nueva sección de página; Estructura de Archivos #9, `app/privacidad/page.tsx`): declara qué datos pide el formulario, para qué, que no se almacenan, y con quién se comparten.
- **Mensaje breve al pie del formulario de contacto** (`/contacto` y el cierre de la Home), con enlace a `/privacidad` — referencia explícita a la Ley 21.719 (Flujo #3, sección 4, página Contacto).
- **El mismo mensaje y enlace en la copia del correo** que recibe el visitante tras enviar el formulario (Flujo #3, sección 5, estado Éxito) — es texto fijo del template de correo, no un dato nuevo del esquema (Esquema de Backend #5, sección 4).

Propagado a PRD (#1), Flujo (#3), Esquema de Backend (#5) y Estructura de Archivos (#9) — todos actualizados en esta sesión.

---

## Anexo A: Comandos de seguridad

```bash
# Verificar vulnerabilidades de dependencias
npm audit
npm audit fix

# Verificar que no se haya commiteado un secreto por error
git log -p | grep -i "resend_api_key\|upstash"

# Generar un token aleatorio (si se necesita para otra integración futura)
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

---

## Anexo B: Alcance de comandos de terminal

Requisito complementario a `AGENTS.md` §3 ("Alcance de archivos, sin excepción" / "Alcance de comandos de terminal") — mismo principio, visto desde el ángulo de seguridad: un comando que escribe fuera de la carpeta del proyecto es superficie no auditada, aunque el resultado sea inofensivo.

- **Todo comando ejecuta y escribe exclusivamente dentro de la carpeta del proyecto** — incluye harness de verificación, compilaciones de prueba y cualquier script temporal.
- **`/tmp` queda fuera de alcance**, igual que cualquier ruta del sistema ajena al repo (sección 2, clasificación de riesgo: la superficie de ataque relevante aquí no es solo qué se lee, sino dónde queda escrito algo que nadie audita).
- Los temporales de sesión van en `./scratch/` (ignorada por git, ver `.gitignore`) — nunca en `/tmp` ni fuera del proyecto.
- Ningún acceso o escritura fuera del proyecto se autoriza por una instrucción acotada; requiere aprobación explícita y separada (mismo criterio que AGENTS.md §3).

**Origen:** hallazgo en la Rebanada 2 (17-ago-2026) — un harness de verificación corrió en `/tmp` en vez de en `./scratch/` dentro del proyecto.

---

*Documento vivo: si la implementación exige ajustar un requisito, se actualiza este archivo directamente (fuente de verdad del repo) y se refleja en el próximo handoff. La auditoría de seguridad pre-entrega (Rebanada 9) verifica su checklist de la sección 13 contra el código real.*
