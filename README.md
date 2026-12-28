# Book Shop 📚

Tienda de libros hecha con **Angular 14**, **Tailwind CSS** y **Firebase Authentication**. Es un proyecto de 2023 para practicar el lado frontend: componentes, services, rutas, formularios y autenticación.

> **EN:** Bookstore built with Angular 14, Tailwind CSS and Firebase Authentication. It has a catalog, an in-memory cart, and sign-in and sign-up forms. A 2023 project to practice components, services, routing, forms and authentication.

![Catálogo con dos libros agregados al carrito](docs/catalogo.png)

| Carrito | Login | Registro |
|---|---|---|
| ![Carrito con dos libros](docs/carrito.png) | ![Formulario de login](docs/login.png) | ![Formulario de registro](docs/registro.png) |

## Funciones

- **Catálogo:** muestra cada libro con su tapa, autor y precio.
- **Carrito:** permite agregar y quitar libros desde el catálogo, y ver los elegidos en `/cart`.
- **Registro y login:** con email y contraseña, usando Firebase Authentication. Los formularios validan los campos obligatorios y muestran los errores. Al entrar, el menú muestra el email y un botón para cerrar sesión.

## Cómo está organizado

```
src/app/
├── books/     → catálogo: BooksService entrega los libros y BookComponent muestra cada uno
├── cart/      → CartService guarda el carrito y CartComponent lo muestra
├── auth/      → login, registro y configuración de Firebase
├── Types/     → interfaces de TypeScript (Book, LoginForm, RegisterForm)
└── app-routing.module.ts → rutas: /, /cart, /login y /register
```

El catálogo y el carrito son páginas distintas que comparten datos a través de `CartService`, que Angular inyecta como una única instancia para toda la aplicación.

## Cómo correrlo

**Requisitos:** [Node.js](https://nodejs.org/) con npm. Probado con Node 26.

```bash
git clone https://github.com/Ianbpn/ecommerce-angular-learning.git
cd ecommerce-angular-learning
npm ci
npm start
```

Abrí `http://localhost:4200`.

Para usar tu propio proyecto de Firebase, reemplazá los datos de `src/app/auth/firebase.config.ts` y habilitá el acceso con email y contraseña en la consola de Firebase.

## Pruebas

Las pruebas usan Jasmine y Karma, y necesitan Chrome:

```bash
npm test
```

## Estado y limitaciones

- Los libros están cargados en el código (`books.service.ts`), sin backend.
- El carrito vive en memoria: se vacía al recargar la página, y todavía no muestra precios ni total.
- Todas las páginas se pueden ver sin iniciar sesión: todavía no hay rutas protegidas.

## Autor

**Ian Pereyra Noreiko** · [GitHub](https://github.com/Ianbpn) · [LinkedIn](https://www.linkedin.com/in/ian-pereyra-noreiko/) · [Portafolio](https://ian-pereyra.pages.dev/)
