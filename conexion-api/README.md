# Refactorización de Conexión a API con Custom Hooks

## Tarea Realizada

Se ha refactorizado la lógica de consumo de la API RESTful de la aplicación de posts utilizando Custom Hooks de React: `useFetch` y `usePosts`/`usePostDetail`.

## 1. Custom Hook `useFetch` 

Este hook se implementó para centralizar y abstraer toda la lógica de la llamada a la función nativa `fetch`.

### Beneficios:
* **Reutilización:** Puede ser utilizado por cualquier componente o hook para consumir cualquier endpoint de la API, simplemente pasándole la ruta como argumento.
* Separación de Responsabilidades: Contiene toda la lógica de manejo de estados de una petición HTTP (cargando, datos, error), liberando a los componentes de esta complejidad.

## 2. Custom Hooks `usePosts` y `usePostDetail` 

Estos hooks se construyeron utilizando `useFetch` para implementar la lógica de negocio específica de la aplicación.

* **`usePosts`:Simplemente llama a `useFetch` con el endpoint de la lista de posts (`/posts?_limit=10`).
* **`usePostDetail`:Maneja una lógica más compleja, llamando a `useFetch` dos veces, combinando sus resultados y gestionando sus estados de carga y error de forma conjunta.

## Conclusión y Reflexión

Antes de esta refactorización, el código de `fetch`, `useState` y `useEffect` estaba duplicado en `ListaPosts.jsx` y `DetallePost.jsx`, lo que dificultaba el mantenimiento.

Con los Custom Hooks, logramos:
1.  Código más Limpio: Los componentes `ListaPosts` y `DetallePost` ahora son mucho más simples, se enfocan solo en el renderizado y ya no contienen lógica de API.
2.  Mantenimiento Sencillo: Si la forma de manejar errores de red cambia, solo se modifica el código en un único lugar: `useFetch.js`.
3.  Claridad en la Lógica: Es fácil ver qué datos usa un componente, mejorando la legibilidad.