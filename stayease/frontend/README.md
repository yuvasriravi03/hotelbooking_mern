# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

## StayEase API connection

The frontend uses `VITE_API_URL` for backend authentication requests. Copy
`.env.example` to `.env` when the backend URL is not
`http://localhost:5000/api`.

```env
VITE_API_URL=http://localhost:5000/api
```

Run the backend before using Sign Up or Sign In. User records are stored in the
MongoDB database configured by the backend's `MONGO_URI`.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.
