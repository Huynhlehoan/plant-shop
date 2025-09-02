import { Link } from "react-router-dom";

export default function Landing() {
  return (
    <section
      className="min-h-[70vh] bg-cover bg-center grid place-items-center"
      style={{
        backgroundImage:
          "url('https://images.pexels.com/photos/1982095/pexels-photo-1982095.jpeg')",
      }}
    >
      <div className="bg-white bg-opacity-90 p-10 rounded-xl text-center max-w-lg">
        <h1 className="text-4xl font-bold mb-4">Plantify</h1>
        <p className="mb-6 text-gray-700">
          We bring fresh greenery to your home. Healthy houseplants, fast delivery, and easy care tips.
        </p>
        <Link
          to="/products"
          className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700"
        >
          Get Started
        </Link>
      </div>
    </section>
  );
}
