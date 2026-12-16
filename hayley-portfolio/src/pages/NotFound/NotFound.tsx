import { Link } from "react-router-dom";

function NotFoundPage() {
  return (
    <main id="main-content" tabIndex={-1} style={{ padding: "calc(var(--nav-height) + 60px) 8%" }}>
      <h1>Page not found.</h1>
      <p>The page you're looking for doesn't exist.</p>
      <Link to="/">Back to home</Link>
    </main>
  );
}

export default NotFoundPage;
