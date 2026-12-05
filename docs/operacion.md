# Manual de operación

Guía del día a día para quien administra **aalcuadrado**: correr el sitio en local, agregar productos y fotos, cambiar precios y opciones de los kits y las velas, y publicar. La visión general del sistema está en el [README](../README.md) y las decisiones técnicas en [arquitectura.md](arquitectura.md).

---

## 1. Correr el sitio en tu computadora

Necesitas **Node.js 24** (o 22.22 en adelante). Descárgalo de [nodejs.org](https://nodejs.org) si no lo tienes.

```bash
npm install        # solo la primera vez (o cuando cambien las dependencias)
npm run dev        # abre http://localhost:4321
```

Mientras `npm run dev` esté corriendo, cada cambio que guardes (una foto nueva, un precio) se ve al recargar la página. Para detenerlo, presiona `Ctrl + C` en la terminal.

Otros comandos útiles:

| Comando | Para qué sirve |
| --- | --- |
| `npm run productos:validar` | Revisa los productos y sus fotos y te dice qué falta. |
| `npm run build` | Genera el sitio final en la carpeta `dist/`. |
| `npm run preview` | Muestra el sitio ya compilado, igual que como quedará publicado. |
| `npm run check` | Revisa que el código no tenga errores. |
| `npm run ejemplos:generar` | Vuelve a crear las fotos de ejemplo (no sobrescribe las que ya existen). |
| `npm run og:generar` | Vuelve a crear la imagen para compartir en redes (`public/og.png`). |

---

## 2. Productos y fotos desde Pages CMS

Pages CMS es un panel gratuito que edita los archivos de este repositorio. No necesita servidor: cada vez que guardas, hace un commit en GitHub y Vercel vuelve a publicar el sitio solo en uno o dos minutos. Funciona desde el celular.

### Configurarlo (una sola vez)

1. Asegúrate de que el archivo `.pages.yml` ya esté en la rama `main` en GitHub.
2. Entra a [app.pagescms.org](https://app.pagescms.org) y elige **Sign in with GitHub**.
3. Cuando lo pida, instala la app de Pages CMS en tu cuenta y dale acceso **solo** al repositorio `front-aalcuadrado`.
4. Abre el repositorio y elige la rama `main`. Verás dos secciones: **Productos** y **Galería "Así se ven"**.

### Agregar un producto

1. En **Productos**, toca **Add an entry**.
2. Escribe el **nombre**. De ahí sale el nombre del archivo y el enlace del producto (por ejemplo, "Calavera catrina" → `calavera-catrina`), así que piénsalo bien: no se cambia después.
3. Elige la **colección** y escribe una **descripción** corta.
4. En **Colores**, agrega cada color con su nombre (como lo verá el cliente), su color en hexadecimal (`#E4007C`) y sus fotos. Las fotos se suben ahí mismo.
5. Si tienes fotos que no son de un color (en el puesto, en la caja…), súbelas en **Otras fotos**. La **foto principal** es opcional; si no la pones, se usa la primera del primer color.
6. Revisa **Disponible** y **Destacado**, y guarda con **Save**.

Recomendaciones para las fotos:

- Formatos: `.jpg`, `.jpeg`, `.png`, `.webp` o `.avif`. Las fotos HEIC del iPhone no sirven: compártelas como JPG o cambia la cámara a "Más compatible".
- Las verticales (4:5, por ejemplo 1200 × 1500 px) son las que mejor se ven.
- Súbelas de menos de 1 MB cada una. El sitio las optimiza solo, pero así el repositorio no crece de más.
- Usa nombres distintos para cada foto (por ejemplo `catrina-morado-1.jpg`). Si subes otra foto con el mismo nombre, puede sustituir a la anterior.

### Galería "Así se ven"

En **Galería "Así se ven"** agrega las fotos de ambiente y escribe en **Descripción** qué se ve en cada una (sirve para quien no puede ver la imagen). Salen en el orden de la lista.

### Si prefieres editar a mano

Pages CMS solo escribe archivos normales, así que también puedes editarlos tú:

- Las fotos van en `src/content/fotos/productos/` y `src/content/fotos/galeria/`.
- Cada producto es un archivo `src/content/productos/<nombre-del-producto>.json`:

```json
{
  "nombre": "Calavera catrina",
  "coleccion": "dia-de-muertos",
  "descripcion": "La catrina de Posada, en un arete que casi no pesa.",
  "etiqueta": "Nuevo",
  "disponible": true,
  "destacado": false,
  "orden": 4,
  "colores": [
    {
      "nombre": "Morado",
      "hex": "#3B2A9B",
      "fotos": ["/src/content/fotos/productos/catrina-morado-1.jpg"]
    }
  ],
  "otrasFotos": ["/src/content/fotos/productos/catrina-en-caja.jpg"]
}
```

| Campo | ¿Obligatorio? | Qué poner |
| --- | --- | --- |
| `nombre` | Sí | Nombre del producto. |
| `coleccion` | Sí | Una de estas: `dia-de-muertos`, `mexicanos`, `patrios`, `navidad`, `otros`. |
| `colores` | No | Cada color con `nombre`, `hex` y la lista de sus `fotos`. |
| `portada` | No | Foto principal. Si no hay, se usa la primera del primer color. |
| `otrasFotos` | No | Fotos que no son de un color. |
| `descripcion` | No | Una o dos líneas (máximo 240 caracteres). |
| `etiqueta` | No | `"Nuevo"`, `"Temporada"` o `"Más vendido"`. |
| `disponible` | No | `true` (por defecto) o `false` para marcarlo como agotado. |
| `destacado` | No | `true` para que su foto salga en la portada del sitio. |
| `orden` | No | Número para ordenar el catálogo (1 va primero). |
| `precio` | No | Por ahora no se usa: todos los diseños listos cuestan lo que diga `src/config/sitio.ts`. |

Después revisa que todo esté bien:

```bash
npm run productos:validar
```

Te dirá si falta algo: productos sin fotos, fotos que no existen, errores en el JSON o fotos que no usa nadie. Esta revisión también corre antes de cada publicación en Vercel: si algo está mal, el sitio no se publica y lo verás en **Deployments** del proyecto.

### Quitar los productos de ejemplo

Los tres productos que vienen (`papel-picado-calaverita`, `corazon-talavera`, `nochebuena`) y las fotos de la galería son **de ejemplo** (dicen "Foto de ejemplo"). Bórralos desde Pages CMS o cambia sus fotos por fotos reales. Las fotos que ya no uses puedes borrarlas desde **Media** en Pages CMS.

---

## 3. Cambios frecuentes

### Marcar un producto como agotado

En Pages CMS, abre el producto y apaga **Disponible**. Se mostrará con la etiqueta "Agotado" y el botón "Avísame por WhatsApp".

### Cambiar los precios

Por ahora los precios son fijos y están en `src/config/sitio.ts`:

```ts
precios: {
  listo: 40,          // cualquier diseño del catálogo
  personalizado: 60,  // diseños personalizados
},
```

- **Kits navideños:** precio fijo de $200 por kit (el marmoleado no lo cambia), en `PRECIO_KIT` de `src/config/sitio.ts`.
- **Velas personalizadas:** cada tamaño o molde tiene su precio en la pestaña **Velas** del panel. El formulario muestra el precio de cada uno, "Desde $…" en cada tipo y el total (precio × cantidad). Un tamaño sin precio dice "A cotizar". Después de cambiar un precio, vuelve a publicar el sitio.

### Activar o desactivar la temporada

En `src/config/sitio.ts`, dentro de `temporada`:

```ts
temporada: {
  activa: true,               // false para ocultar la franja
  coleccion: 'dia-de-muertos', // colección a la que lleva el enlace
  titulo: 'Temporada de Día de Muertos',
  texto: 'Llévate 2 pares por',
  precio: 200,
},
```

### Cambiar el número de WhatsApp

En `src/config/sitio.ts`:

```ts
whatsapp: {
  numero: '525510727166',
},
```

Escríbelo **con lada de país y sin espacios, signos ni guiones**. Para un celular de México: `52` + los 10 dígitos.

En el mismo archivo están las redes sociales (ocultas por ahora), el mínimo de mayoreo, las opciones de los kits y las velas, y las preguntas frecuentes (`preguntas.aretes`, `preguntas.kits` y `preguntas.velas`, una lista por página).

### Kits navideños ("Arma tu kit")

Cada kit trae **1 vela aromática de 100 g en frasco (dura de 20 a 25 horas), 2 jabones artesanales y 1 nacimiento pequeño** (`sitio.kits.contenido`), y está listo en una semana. El peso, la duración de la vela y el tiempo de entrega están al inicio de `src/config/sitio.ts`. Los dos jabones salen iguales: el pedido lleva una sola forma, color y aroma de jabón.

No tienen catálogo: quien visita arma su kit en `/kits-navidenos/` y la API guarda el texto tal cual (`POST /api/pedidos`). De dónde sale cada opción:

| Opción | Dónde se cambia |
| --- | --- |
| Colores del jabón y de la vela | Pestaña **Colores** del panel de la API: una lista para el jabón y otra para la vela (la vela del kit y las velas individuales). El mismo nombre puede estar en las dos con otro tono. Solo salen los disponibles. Hay que volver a publicar el sitio. |
| Aromas del jabón y de la vela | Pestaña **Kits** del panel de la API. Solo salen los marcados como disponibles, cada uno en la pieza que le marques (jabón, vela o ambos). Hay que volver a publicar el sitio. |
| Formas del jabón y toppings de la vela | `sitio.kits.jabon.formas` y `TOPPINGS` en `src/config/sitio.ts`, porque cada uno tiene su dibujo en la vista previa. Los toppings son los mismos para las velas individuales. |
| Fotos de "Así quedan" | Pestaña **Kits** del panel (fotos de categoría `kits`). Sin fotos, la sección no sale. |

Si el panel no tiene ningún color o aroma disponible para una pieza (o la API todavía no tiene el módulo de kits), se usan los de `sitio.kits` y el build lo avisa.

```ts
kits: {
  jabon: {
    formas: [{ nombre: 'Copo de nieve', figura: 'copo' }, …],
    // figura: copo, arbol, santa, jengibre, regalo, estrella, cuadrado, ovalo u ovalo-cavidad
  },
},

// Arriba del mismo archivo, compartido con las velas:
const TOPPINGS = [{ nombre: 'Canela en raja', figura: 'canela' }, …];
// figura: naranja, canela, anis, flores, rosas, manzanilla, cafe, piedras o ninguno
```

`figura` solo decide el dibujo de la vista previa; el nombre es lo que le llega al panel.

- **Con `API_URL`**, el pedido se guarda en la API y aparece en la pestaña **Pedidos** del panel. La API debe tener la rama con `/api/pedidos` desplegada y el dominio del sitio en `CORS_ORIGINS`. Si la API no responde, el visitante ve el error y un botón para mandar el mismo pedido por WhatsApp.
- **Sin `API_URL`**, el botón dice "Pedir por WhatsApp" y abre el chat con el pedido ya escrito.

Las reglas (campos obligatorios, largo máximo, correo o teléfono válido) están en `src/domain/kits.ts` y son las mismas que valida la API.

### Velas personalizadas ("Arma tu vela")

Velas individuales en `/velas/`. Quien visita elige **tipo** (en recipiente, de molde o en jícara), **tamaño o molde**, **color**, **aroma**, **topping**, si la quiere **marmoleada** (con un segundo color), **cuántas iguales** (hasta 20) y unas **notas**. El pedido llega a la pestaña **Pedidos** del panel (`POST /api/velas/pedidos`). De dónde sale cada opción:

| Opción | Dónde se cambia |
| --- | --- |
| Tamaños y moldes, sus gramos y si se pueden marmolear | Pestaña **Velas** del panel. Solo salen los disponibles; los gramos se muestran cuando los captures ("Mediana · 180 g"). Un tipo sin tamaños disponibles no aparece. |
| Colores | Los de **vela** de la pestaña **Colores** (también para el marmoleado). |
| Aromas | Los de la pestaña **Kits** marcados para la **vela**. |
| Toppings | `TOPPINGS` en `src/config/sitio.ts` (los mismos de los kits). |
| Fotos de cada tipo | Pestaña **Velas** del panel (categorías `velas-recipiente`, `velas-molde`, `velas-jicara`). Ilustran la tarjeta del tipo, la vista previa y la sección "Así se ven". |
| Textos de cada tipo, tiempo de entrega y preguntas | `sitio.velas` y `preguntas.velas` en `src/config/sitio.ts`. |
| Precio de cada tamaño o molde | Pestaña **Velas** del panel. Sin precio sale "A cotizar". |
| Tamaños bloqueados ("Próximamente") | `sitio.velas.pausadas` en `src/config/sitio.ts` (hoy, `['Pequeña']` en todos los tipos). Se ven pero no se pueden elegir; para quitarlos del todo, desactívalos en el panel. |

En jícara el marmoleado nunca se ofrece, aunque el panel lo permitiera. Si la API todavía no tiene el módulo de velas, se usan los tamaños de `sitio.velas.presentaciones` (los mismos que carga el back de inicio, con los gramos pendientes). Las reglas están en `src/domain/velas.ts`.

### Kits: marmoleado

La vela del kit se puede pedir marmoleada, con vetas de un segundo color distinto al de la vela. La API de kits todavía no tiene un campo para eso, así que el marmoleado llega escrito en el color de la vela: "Lavanda, marmoleada con Blanco". La regla está en `pedidoKitParaApi` (`src/domain/kits.ts`).

### Categorías de aretes

Se administran en la pestaña **Categorías** del panel de la API (arracadas, broqueles…). `npm run api:sincronizar` las descarga junto con los productos y el catálogo muestra un segundo filtro, **Tipo**, cuando sirve (más de una categoría, o una que no tienen todos). Si la API todavía no tiene categorías, el filtro no aparece.

### Diseñador ("Diseña tus aretes")

La sección no menciona la IA en ningún texto visible. Llama a `POST /api/disenos` de [back-aalcuadrado](https://github.com/AIMtonio/back-aalcuadrado) desde el navegador del visitante. Para que aparezca:

1. Define `API_URL` al compilar: en `.env` para local (`API_URL=http://localhost:3000`) y en las variables del proyecto en Vercel para producción. Es la misma variable que usa `npm run api:sincronizar`. **Queda escrita en la página**, así que debe ser la URL pública del túnel, nunca una con credenciales.
2. En la API, agrega el dominio del sitio a `CORS_ORIGINS` (`https://aalcuadrado.antonioalonso.com.mx` y `https://front-aalcuadrado.vercel.app`).
3. La sección arranca oculta y se muestra solo si `GET /api/disenos` responde `disponible: true`. Si la API está apagada, sin llave de OpenAI o sin cupo del día, no se ve.

Las palabras que no se aceptan están en `src/domain/palabras-prohibidas.ts`. Agrega o quita palabras ahí, en minúsculas y sin acentos. La revisión es del lado del navegador: evita gastar imágenes en ideas que no se van a aceptar, pero alguien que llame a la API directamente se la puede saltar.

### Calculadora de insumos (privada)

En `/calculadora/` hay dos calculadoras. En las dos pones los gramos de agua que le caben al molde:

- **Velas:** cera bruta (agua × 0.9), esencia (9 % de la cera bruta) y cera neta que hay que pesar (bruta − esencia). Abajo está la nota de temperaturas.
- **Jabones:** glicerina bruta (agua × 1.05), esencia (2 % de la glicerina bruta) y glicerina neta (bruta − esencia).

 Ningún enlace del sitio lleva ahí, no sale en el sitemap, pide a los buscadores no indexarla y no carga Analytics; pero no tiene contraseña: quien conozca la dirección la puede abrir. Los factores y porcentajes están en `RECETAS`, en `src/domain/calculadora.ts`.

---

## 4. Publicar los cambios

El sitio está en **Vercel** y se publica solo cada vez que hay cambios en la rama `main` (un `git push`, un merge o un cambio desde Pages CMS). En uno o dos minutos queda en `https://aalcuadrado.antonioalonso.com.mx`.

```bash
npm run productos:validar   # opcional, para revisar antes
git add .
git commit -m "Agrego calavera catrina"
git push
```

Antes de compilar, Vercel corre `npm run api:sincronizar` y `npm run productos:validar` (script `prebuild`). Si la API no responde o un producto tiene errores, el despliegue falla y el sitio se queda como estaba; el detalle se ve en **Deployments** del proyecto en Vercel.

Variables del proyecto en Vercel (*Settings → Environment Variables*):

| Variable | Para qué |
| --- | --- |
| `API_URL`, `API_USUARIO`, `API_PASSWORD` | Descargar productos y fotos de la API, y la URL del diseñador. |
| `SITE_URL` | Opcional. Si no está, se usa el dominio de producción del proyecto. |

Si cambias algo en el panel de la API, usa su botón **Publicar sitio** (Deploy Hook de Vercel) para volver a compilar sin hacer commit.

---

## 5. Cómo está organizado el proyecto

```
src/
  content/
    productos/<producto>.json ← datos de cada producto (los edita Pages CMS)
    galeria.json             ← fotos de ambiente y su descripción
    fotos/productos/         ← fotos de los productos
    fotos/galeria/           ← fotos de ambiente
  config/sitio.ts            ← WhatsApp, redes, temporada, precios, opciones de kits y velas, preguntas
  config/rutas.ts            ← direcciones de las páginas (/, /aretes/, /kits-navidenos/, /velas/)
  domain/                    ← tipos y reglas de los datos (esquemas Zod, pedidos de kit y de vela)
  data/                      ← lectura del catálogo (JSON del repositorio y de la API)
  services/pedidos.ts        ← arma los enlaces de WhatsApp
  services/disenos.ts        ← cliente del diseñador con IA (/api/disenos)
  services/encargos.ts       ← cliente de pedidos de kits y velas (/api/pedidos, /api/velas/pedidos)
  pages/                     ← portada, aretes/, kits-navidenos/ y velas/
  components/                ← secciones (inicio/, catalogo/, kits/, velas/, visor/ y las comunes)
  scripts/                   ← interactividad (visor, tarjetas, colores, diseñador, kit, vela)
  styles/                    ← colores, tipografía y estilos base
scripts/                     ← validar productos, generar ejemplos e imagen OG
docs/                        ← arquitectura, decisiones (adr/) y este manual
.pages.yml                   ← campos del panel de Pages CMS
```
