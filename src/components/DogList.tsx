"use client";

import { useState } from "react";
import DogCard, { type Dog } from "./DogCard";

const dogs: Dog[] = [
  {
    id: 1,
    name: "Buddy",
    breed: "Golden Retriever",
    age: "2 years",
    size: "Large",
    gender: "Male",
    description: "A gentle giant who loves belly rubs and long walks. Great with kids and other pets.",
  },
  {
    id: 2,
    name: "Luna",
    breed: "Border Collie",
    age: "1 year",
    size: "Medium",
    gender: "Female",
    description: "Energetic and smart — she'll be your best running partner. Knows basic commands.",
  },
  {
    id: 3,
    name: "Max",
    breed: "Beagle",
    age: "3 years",
    size: "Small",
    gender: "Male",
    description: "Curious and playful with a nose that never quits. Loves sniffing around the yard.",
  },
  {
    id: 4,
    name: "Daisy",
    breed: "Labrador Mix",
    age: "4 years",
    size: "Large",
    gender: "Female",
    description: "Sweet-natured and loyal. Daisy is house-trained and adores cuddling on the couch.",
  },
  {
    id: 5,
    name: "Rocky",
    breed: "Husky",
    age: "2 years",
    size: "Medium",
    gender: "Male",
    description: "Stunning blue eyes and a big personality. Rocky is vocal, playful, and loves the cold.",
  },
  {
    id: 6,
    name: "Coco",
    breed: "Shih Tzu",
    age: "5 years",
    size: "Small",
    gender: "Female",
    description: "A calm lap dog who's happy with short walks and lots of naps. Perfect for apartments.",
  },
];

const filters = ["All", "Small", "Medium", "Large"] as const;

export default function DogList() {
  const [activeFilter, setActiveFilter] = useState<string>("All");

  const filtered = activeFilter === "All" ? dogs : dogs.filter((d) => d.size === activeFilter);

  return (
    <section id="dogs" className="py-20 px-4 max-w-6xl mx-auto">
      <div className="text-center mb-12">
        <span className="inline-block mb-3 rounded-full bg-amber-100 px-4 py-1 text-sm font-medium text-amber-700">
          Meet Our Dogs
        </span>
        <h2 className="text-3xl md:text-4xl font-extrabold text-stone-900">
          Find Your Perfect Match
        </h2>
        <p className="mt-3 text-stone-500 max-w-lg mx-auto">
          Every one of these dogs is healthy, vaccinated, and ready for a loving home.
        </p>
      </div>

      <div className="flex items-center justify-center gap-2 mb-10">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setActiveFilter(f)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              activeFilter === f
                ? "bg-amber-500 text-white"
                : "bg-amber-50 text-stone-600 hover:bg-amber-100"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {filtered.map((dog) => (
          <DogCard key={dog.id} dog={dog} />
        ))}
      </div>
    </section>
  );
}
