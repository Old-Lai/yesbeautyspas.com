export default function NotFound() {
  return (
    <div className="bg-warm-50 text-warm-900 flex min-h-screen flex-col items-center justify-center px-6 text-center transition-colors duration-300 dark:bg-slate-950 dark:text-slate-100">
      <h1 className="text-4xl font-bold">Page Not Found</h1>
      <p className="text-warm-700 mt-4 text-lg dark:text-slate-300">
        The page you are looking for does not exist.
      </p>
      {/* Additional content or a link back to the home page can go here */}
    </div>
  );
}
