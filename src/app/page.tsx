// src/app/page.tsx
import Image from "next/image";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-100 p-6">
      {/* Title */}
      <h1 className="text-4xl font-bold text-red-800 mb-4">
        Rice Mill
      </h1>

      {/* Picture */}
      <div className="rounded-xl shadow-lg overflow-hidden mb-4">
        <Image
          src="/rice.jpeg" // Put your image inside public/mypic.jpg
          alt="My Picture"
          width={300}
          height={300}
          className="object-cover"
        />
      </div>

      {/* Info */}
      <p className="text-lg text-blue-600 text-center max-w-lg">
    A rice mill is a food-processing facility that processes paddy (unmilled rice) by cleaning, hulling, sorting, and packaging rice to make it ready for consumer sale. The process typically involves wet or dry methods to remove the husk from the paddy before the rice is dried and then milled into white rice.  
      </p>
    </main>
  );
}