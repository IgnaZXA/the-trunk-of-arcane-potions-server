1. Creas una carpeta vacía y con la terminal te situas en dentro de ella:
```bash 
cd <ruta del proyecto> 
```

2.  Escribimos el comando de inicialización de un proyecto nodeJS (hay que tener instalado NodeJSy npm):
	- npm init -y

Con npm init creamos el archivo package.json de node y con la flag -y nos ahorramos los pasos de configuración iniciales que se suelen pedir rellenando las partes esenciales del archivo automaticamente.

3. Instalamos las dependencias: 
```bash 
npm i -D nodemon
```
 
- `npm i` : 
Comando para instalar paquetes, `i` es la abreviatura de `install`, la flag `-D` es la abreviatura de `--save-dev`, esto significa que el paquete a instalar será solo para desarrollo, no para producción. Esto quiere decir: 

- Este paquete no se necesita cuando se despliega en un servidor, como por ejemplo render
- Que se usa para, por ejemplo hacer pruebas, compilación o  reinicio automatico
- Que se guarda en la sección `devDependencies` del `package.json`.

nodemon reinicia la aplicación automáticamente cuando se detectan cambios en el proyecto (cada vez que guardas - `ctrl + s` - )

Si es la primera vez que se usa `npm i` se creará también el archivo `package-lock.json`

```bash 
npm i express
```
`Express` : Es un framework que para Node.js que facilita crear servidores web y APIs
Ayuda a: 
- Manejar rutas (p.e. `/users` , `/` , ...).
- Procesar solicitudes `HTTP` ( Las operaciones CRUD--> GET, POST, PUT / PATCH, DELETE).  {Supongo que en el que suele ser el archivo routes.js / routes.ts  es donde se ve}

- Gestionar `middlewares`, funciones que se ejecutan antes de enviar una respuesta.

```bash 
npm i mongoose
```

`Mongoose`: Es un **ODM** (Object Data Modeling) para MongoDB.
Sirve para: 
- Conectar tu aplicación Node.js con una base de datos MongoDB.
- Definir **Schemas** para los datos (Para que tengan ka estructura de las colecciones de tu BD).

```bash 
npm i body-parser
```

Es un middleware para Express, se usa para analizar los datos que llegan en el cuerpo de las solicitudes HTTP (Como cuando envías un formulario o JSON).



4. Una vez instaladas las librerías necesarias montamos el sistema de archivos del servicos basándonos en la arquitectura en 3 niveles.
- Crear la carpeta src
- Crear el archivo index.js
- Crear las carpetas `controllers`, `models`, `services`, `routes` 
- en routes crear un único archivo routes.js
- en las otras 3 carpetas vas a crear tantos archivos como colecciones de la BD conectada vaya a usar tu servidor (si tienes una collección potions tendras que crear una 3 archivos para pociones --> potionController.js, potionService.js y potionModel.js)


4. Una vez creado el sistema de archivos básico de tu servidor ve al fichero `package.json` crearemos un nuevo script, tendrá una property "scripts" ahí dentro escribe: 

```bash 
“dev”: “nodemon src/index.js”
```


5. 