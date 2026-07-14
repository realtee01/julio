# Custom User Instructions

When generating React websites, ALWAYS build them using `BrowserRouter` with proper SPA routing so URLs like `/about`, `/contact`, and `/projects` work correctly after deployment without using `#` in the URL.

- Do not use `HashRouter`.
- Include the correct hosting configuration for SPA (Single Page Application) routing so all unknown routes serve `index.html`.
- Generate appropriate configuration files for hosting platforms (e.g. `vercel.json`, `netlify.toml`, `firebase.json`, `public/.htaccess`, `public/_redirects`).
- Ensure all internal navigation uses React Router (`Link` or `useNavigate`) instead of normal anchor tags where appropriate.
- Keep SEO, page titles, and navigation working correctly.
