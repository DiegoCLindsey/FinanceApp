# Conectar Dropbox y Google Drive con inicio de sesión

La app guarda una copia **cifrada en el dispositivo** (AES-GCM con tu clave) en
Dropbox o en Google Drive. Para que el usuario pueda «Iniciar sesión en
Dropbox» o «Continuar con Google» en lugar de pegar tokens, cada proveedor
necesita que la app esté registrada una vez. El resultado son dos
identificadores **públicos** que van en [`auth/nube-config.js`](../auth/nube-config.js):

```js
window.NUBE_CONFIG = {
  dropboxAppKey: '…',
  googleClientId: '….apps.googleusercontent.com',
};
```

Mientras un identificador esté vacío, el botón de ese proveedor no aparece (en
Dropbox queda el token manual de siempre).

En las dos consolas hay que dar de alta la **URL de retorno**: la dirección
exacta con la que se abre la app, terminada en `/` y sin `index.html`. Para el
despliegue de GitHub Pages es:

```
https://diegoclindsey.github.io/FinanceApp/
```

(Si la abres con otra dirección —otra mayúscula, un dominio propio, una vista
previa— añade también esa.)

## Dropbox (unos 5 minutos)

1. Entra en <https://www.dropbox.com/developers/apps>.
   - Si ya tienes la app que usabas para generar el token, ábrela y sigue en el
     paso 3: así la copia sigue en la misma carpeta.
   - Si no: **Create app** → **Scoped access** → **App folder** → ponle nombre
     (por ejemplo `FinanceApp`) → **Create app**.
2. Pestaña **Permissions**: marca `files.content.read` y `files.content.write`
   (`account_info.read` viene marcado de serie) → **Submit**.
3. Pestaña **Settings**, sección **OAuth 2**:
   - **Redirect URIs**: añade la URL de retorno de arriba → **Add**.
   - **Allow public clients (Implicit Grant & PKCE)**: debe estar en **Allow**.
4. Copia el **App key** (no el *App secret*: no hace falta ni debe ir al código).

Mientras la app esté en modo *Development* sirve para tu cuenta y hasta 500
usuarios más; no hace falta pedir producción para uso personal.

## Google Drive (unos 10 minutos)

1. Entra en <https://console.cloud.google.com/> y crea un proyecto (por ejemplo
   `FinanceApp`).
2. **APIs y servicios → Biblioteca** → busca **Google Drive API** → **Habilitar**.
3. **Google Auth Platform** (o «Pantalla de consentimiento de OAuth»):
   - **Información de la marca**: nombre de la app y tu correo.
   - **Público**: tipo **Externo**. Mientras esté en **Prueba**, añade en
     **Usuarios de prueba** los correos de Google que vayan a usarla (el tuyo).
   - **Acceso a datos**: añade el permiso
     `https://www.googleapis.com/auth/drive.file` («ver, editar, crear y
     eliminar solo los archivos de Google Drive que uses con esta app»). Es un
     permiso no sensible: Google no exige verificación para usarlo.
4. **Clientes** → **Crear cliente** → tipo **Aplicación web**:
   - **Orígenes de JavaScript autorizados**: `https://diegoclindsey.github.io`
   - **URIs de redireccionamiento autorizados**: la URL de retorno de arriba.
5. Copia el **ID de cliente** (`….apps.googleusercontent.com`). No hace falta el
   secreto de cliente: este flujo no lo usa y no debe ir al código.

### Cómo se comporta Google Drive

- La copia queda en una carpeta **FinanceApp** de tu Drive, como
  `financeapp_backup.enc` (un fichero por proyecto). Es texto cifrado.
- La app solo puede ver los ficheros que ella misma ha creado (`drive.file`),
  no el resto de tu Drive.
- Google da a una web sin servidor permisos de **una hora**. Al abrir la app
  sin permiso vigente, va a Google y vuelve al momento sin preguntar nada si
  sigues con la sesión de Google abierta; si Google necesita preguntar, sale
  el botón «Continuar con Google». Si el permiso caduca con la app abierta,
  aparece un aviso «Reconectar»: los cambios siguen en el dispositivo y se
  suben al volver.

## Qué ve cada proveedor

Solo un fichero de texto cifrado. La clave de cifrado no sale nunca del
dispositivo; sin ella la copia no se puede leer, tampoco por nosotros. Si la
pierdes, la copia no se puede recuperar.
