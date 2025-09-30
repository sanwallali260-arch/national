// app/page.tsx

export default function Home() {
  return (
    <main
      className="flex min-h-screen items-center justify-center bg-cover bg-center"
      style={{ backgroundImage: "url('/hero-bg.jpg')" }}
    >
      <div className="bg-white bg-opacity-80 p-10 rounded-2xl shadow-2xl text-center max-w-lg">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Hello World
        </h1>
        <p className="text-gray-700">
          This is a simple page with a background image and text overlay.
        </p>
      </div>
    </main>
  );
}
