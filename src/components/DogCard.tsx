export interface Dog {
  id: number;
  name: string;
  breed: string;
  age: string;
  size: "Small" | "Medium" | "Large";
  gender: "Male" | "Female";
  description: string;
}

const sizeBadge = {
  Small: "bg-green-100 text-green-700",
  Medium: "bg-blue-100 text-blue-700",
  Large: "bg-purple-100 text-purple-700",
};

const placeholderImages: Record<number, string> = {
  1: "https://images.unsplash.com/photo-1552053831-71594a27632d?w=400&h=400&fit=crop",
  2: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400&h=400&fit=crop",
  3: "https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?w=400&h=400&fit=crop",
  4: "https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=400&h=400&fit=crop",
  5: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=400&h=400&fit=crop",
  6: "https://images.unsplash.com/photo-1568572933382-74d440642117?w=400&h=400&fit=crop",
};

export default function DogCard({ dog }: { dog: Dog }) {
  return (
    <div className="group rounded-2xl bg-white border border-amber-100 overflow-hidden shadow-sm hover:shadow-xl hover:shadow-amber-100 transition-all duration-300">
      <div className="aspect-square overflow-hidden bg-amber-50">
        <img
          src={placeholderImages[dog.id] || `https://images.unsplash.com/photo-1552053831-71594a27632d?w=400&h=400&fit=crop`}
          alt={dog.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>
      <div className="p-5">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-lg font-bold text-stone-900">{dog.name}</h3>
          <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${sizeBadge[dog.size]}`}>
            {dog.size}
          </span>
        </div>
        <p className="text-sm text-stone-500 mb-3">{dog.breed} · {dog.age} · {dog.gender}</p>
        <p className="text-sm text-stone-600 line-clamp-2">{dog.description}</p>
        <a
          href="#adopt"
          className="mt-4 inline-block w-full text-center rounded-lg bg-amber-500 px-4 py-2.5 text-sm font-semibold text-white hover:bg-amber-600 transition-colors"
        >
          Adopt Me
        </a>
      </div>
    </div>
  );
}
