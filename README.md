# Reseñas Filosóficas

Sitio web de reseñas de libros de filosofía, al estilo de *Notre Dame Philosophical Reviews*.
Es **gratuito**: se construye con [Hugo](https://gohugo.io), se publica en **GitHub Pages** y se edita con **Pages CMS** (un panel web sencillo).

---

## 1. Publicar el sitio (solo la primera vez)

1. En GitHub, crea un repositorio nuevo **público** llamado, por ejemplo, `resenas-filosoficas` (vacío, sin README).
2. Sube esta carpeta a ese repositorio (ver los comandos al final).
3. En el repositorio ve a **Settings → Pages** y en **Source** elige **GitHub Actions**.
4. Espera 1–2 minutos (pestaña **Actions**). Tu sitio quedará en:
   `https://TU-USUARIO.github.io/resenas-filosoficas/`

> Si nombras el repositorio `TU-USUARIO.github.io`, el sitio queda directamente en `https://TU-USUARIO.github.io/`.

## 2. Escribir reseñas desde el panel

1. Entra en **https://app.pagescms.org** y pulsa **Sign in with GitHub**.
2. Autoriza el acceso y elige el repositorio `resenas-filosoficas`.
3. Verás tres secciones:
   - **Reseñas**: pulsa **Add an entry** para crear una nueva, rellena el formulario y pulsa **Save**.
   - **Texto de bienvenida (portada)**.
   - **Página "Acerca de"**.
4. Al guardar, el sitio se actualiza solo en 1–2 minutos.

Consejos:
- Marca **Borrador** si todavía no quieres publicar una reseña.
- La **fecha de publicación** decide el orden y el año en el **Archivo**.
- Borra las tres reseñas de ejemplo cuando publiques las tuyas.

## 3. Cambiar el nombre, el lema o los colores

- **Nombre y lema del sitio**: archivo `hugo.toml` (líneas `title`, `lema`, `descripcion`).
- **Colores y tipografía**: archivo `static/css/estilo.css` (variables al principio).

Ambos archivos se pueden editar directamente en GitHub (icono del lápiz).

## 4. Estructura

| Carpeta / archivo | Contenido |
|---|---|
| `content/resenas/` | Una reseña por archivo `.md` |
| `content/_index.md` | Texto de bienvenida |
| `content/acerca.md` | Página "Acerca de" |
| `layouts/` | Plantillas HTML del diseño |
| `static/` | CSS, JavaScript del buscador e imágenes subidas |
| `.pages.yml` | Formularios del panel Pages CMS |
| `.github/workflows/publicar.yml` | Publicación automática en GitHub Pages |

## Subir la carpeta a GitHub (primera vez)

```powershell
cd C:\Users\Usuario\Desktop\Anti\resenas-filosoficas
git remote add origin https://github.com/TU-USUARIO/resenas-filosoficas.git
git push -u origin main
```
