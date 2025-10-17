
# AccioData

Herramienta online para visualizar tendencias históricas de acciones de empresas.


## Descarga e instalación

Para comenzar, elige una de las siguientes opciones:

* Clona el repositorio: `git clone https://github.com/Jorgerzm/AccioData.git`
* [Fork, Clona o Descarga en GitHub](https://github.com/Jorgerzm/AccioData)


## Cómo iniciar la aplicación

1. Instala las dependencias en la raíz del proyecto:
    ```
    npm install
    ```
2. Instala las dependencias del proxy:
    ```
    cd proxy-server
    npm install
    ```
3. Inicia el servidor proxy (backend):
    ```
    node server-proxy.js
    ```
4. En otra terminal, desde la raíz del proyecto, inicia el frontend Angular:
    ```
    ng serve
    ```
5. Abre tu navegador en [http://localhost:4200](http://localhost:4200)



## Acerca de

AccioData es una herramienta que ayuda a los usuarios a visualizar tendencias históricas de acciones de empresas. Solo tienes que buscar y seleccionar una compañía y se generará el histórico en forma de gráfico de líneas. Puedes seleccionar un rango de fechas y se mostrará el histórico para ese rango específico.

AccioData fue creado y es mantenido por **Jorgerzm**.

* <https://github.com/Jorgerzm>


## Tecnologías utilizadas

* Angular (TypeScript, JavaScript, HTML, CSS)
* Node.js
* Express.js
* Heroku


## Autor

Jorgerzm
