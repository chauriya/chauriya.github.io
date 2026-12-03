import { Link } from "react-router-dom";

const NotFound = () => (
  <main className="resume-site grid min-h-screen place-items-center px-6">
    <div className="resume-panel w-full max-w-md">
      <p className="eyebrow">404</p>
      <h1 className="mb-6 mt-3 text-4xl font-bold tracking-tight">Page not found</h1>
      <Link className="resume-button resume-button-primary" to="/">Return to portfolio</Link>
    </div>
  </main>
);

export default NotFound;
