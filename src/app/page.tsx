"use client";
import React, { useMemo, useState } from "react";
import AiSearch from "../components/AiSearch";

type Listing = {
  id: number;
  title: string;
  price: string;
  location: string;
  category: string;
  img?: string;
  featured?: boolean;
  dateAdded: string;
  // Real Estate
  rooms?: number;
  area?: number;
  bathrooms?: number;
  // Auto
  brand?: string;
  model?: string;
  year?: number;
  mileage?: number;
  fuel?: string;
  transmission?: string;
  // Electronics
  storage?: string;
  ram?: string;
  condition?: "new" | "used" | "refurbished";
  // Furniture
  material?: string;
  color?: string;
  dimensions?: string;
  // Jobs
  position?: string;
  experience?: string;
  salaryMin?: number;
  salaryMax?: number;
  employmentType?: "full-time" | "part-time" | "contract";
  // Services
  serviceType?: string;
  duration?: string;
  // General
  priceType?: "fixed" | "negotiable" | "range" | "sector";
  currency?: string;
  urgency?: "hot" | "new" | "normal";
  tags?: string[];
};

const mockCategories = [
  "Авто",
  "Үл хөдлөх",
  "Ажил",
  "Хэрэглээний бараа",
  "Үйлчилгээ",
  "Тавилга",
];

const mockListings: Listing[] = [
  {
    id: 1,
    title: "Toyota Prius 2020",
    price: "25,000 USD",
    location: "Ulaanbaatar",
    category: "Авто",
    brand: "Toyota",
    model: "Prius",
    year: 2020,
    mileage: 45000,
    fuel: "Hybrid",
    transmission: "Automatic",
    condition: "used",
    featured: true,
    dateAdded: "2024-01-15",
  },
  {
    id: 2,
    title: "2 өрөө орон сууц, Сүхбаатар дүүрэг",
    price: "45,000 USD",
    location: "Ulaanbaatar",
    category: "Үл хөдлөх",
    rooms: 2,
    area: 65,
    bathrooms: 1,
    condition: "new",
    featured: true,
    dateAdded: "2024-01-14",
  },
  {
    id: 3,
    title: "Front-end инженер ажилд авна",
    price: "Салбарын дагуу",
    location: "Ulaanbaatar",
    category: "Ажил",
    position: "Front-end Developer",
    experience: "2+ years",
    salaryMin: 2000,
    salaryMax: 3500,
    employmentType: "full-time",
    dateAdded: "2024-01-16",
  },
  {
    id: 4,
    title: "iPhone 15 Pro 256GB",
    price: "1,200 USD",
    location: "Erdenet",
    category: "Хэрэглээний бараа",
    brand: "Apple",
    model: "iPhone 15 Pro",
    storage: "256GB",
    ram: "8GB",
    condition: "new",
    dateAdded: "2024-01-13",
  },
  {
    id: 5,
    title: "Гэрийн цэвэрлэгээ үйлчилгээ",
    price: "50,000 MNT",
    location: "Ulaanbaatar",
    category: "Үйлчилгээ",
    serviceType: "Цэвэрлэгээ",
    duration: "2 цаг",
    dateAdded: "2024-01-12",
  },
  {
    id: 6,
    title: "Орны тавилга",
    price: "450,000 MNT",
    location: "Darkhan",
    category: "Тавилга",
    material: "Мод",
    color: "Цагаан",
    condition: "new",
    dimensions: "200x180x100",
    dateAdded: "2024-01-16",
  },
  {
    id: 7,
    title: "Honda Fit 2018",
    price: "15,500 USD",
    location: "Ulaanbaatar",
    category: "Авто",
    brand: "Honda",
    model: "Fit",
    year: 2018,
    mileage: 62000,
    fuel: "Gasoline",
    transmission: "Automatic",
    condition: "used",
    dateAdded: "2024-01-10",
  },
  {
    id: 8,
    title: "3 өрөө байр хямд зарна - Хан-Уул",
    price: "88,000 USD",
    location: "Ulaanbaatar",
    category: "Үл хөдлөх",
    rooms: 3,
    area: 85,
    bathrooms: 2,
    condition: "new",
    featured: false,
    dateAdded: "2024-01-09",
  },
  {
    id: 9,
    title: "Backend Developer ажилд авна",
    price: "Салбарын дагуу",
    location: "Ulaanbaatar",
    category: "Ажил",
    position: "Backend Developer",
    experience: "3+ years",
    salaryMin: 2500,
    salaryMax: 4000,
    employmentType: "remote",
    dateAdded: "2024-01-08",
  },
  {
    id: 10,
    title: "Samsung Galaxy S24 Ultra 512GB",
    price: "1,600 USD",
    location: "Ulaanbaatar",
    category: "Хэрэглээний бараа",
    brand: "Samsung",
    model: "Galaxy S24 Ultra",
    storage: "512GB",
    ram: "12GB",
    condition: "new",
    dateAdded: "2024-01-07",
  },
  {
    id: 11,
    title: "Вэб сайт хөгжүүлэх үйлчилгээ",
    price: "500,000 MNT",
    location: "Ulaanbaatar",
    category: "Үйлчилгээ",
    serviceType: "Web Development",
    duration: "7 хоногийн дотор",
    dateAdded: "2024-01-06",
  },
  {
    id: 12,
    title: "Гал тогооны ширээ",
    price: "250,000 MNT",
    location: "Darkhan",
    category: "Тавилга",
    material: "Мод",
    color: "Хар хүрэн",
    condition: "new",
    dimensions: "120x70x75",
    dateAdded: "2024-01-05",
  },
  {
    id: 13,
    title: "Mercedes-Benz C200 2017",
    price: "38,000 USD",
    location: "Ulaanbaatar",
    category: "Авто",
    brand: "Mercedes-Benz",
    model: "C200",
    year: 2017,
    mileage: 78000,
    fuel: "Petrol",
    transmission: "Automatic",
    condition: "used",
    featured: true,
    dateAdded: "2024-01-04",
  },
  {
    id: 14,
    title: "Оффис түрээслүүлнэ - Чингэлтэй",
    price: "1,200,000 MNT / сар",
    location: "Ulaanbaatar",
    category: "Үл хөдлөх",
    area: 40,
    rooms: 2,
    bathrooms: 1,
    condition: "used",
    dateAdded: "2024-01-03",
  },
  {
    id: 15,
    title: "Барьцаагүй зээл олгоно",
    price: "Санал болгоно",
    location: "Ulaanbaatar",
    category: "Үйлчилгээ",
    serviceType: "Санхүүгийн үйлчилгээ",
    duration: "1 жил хүртэл",
    dateAdded: "2024-01-02",
  },
];

// Filter options
const filterOptions = {
  // Auto
  brands: ["Toyota", "Honda", "Hyundai", "BMW", "Mercedes", "Nissan"],
  fuelTypes: ["Бензин", "Дизель", "Hybrid", "Цахилгаан"],
  transmissions: ["Автомат", "Механик"],

  // Real Estate
  rooms: [1, 2, 3, 4, 5],
  bathrooms: [1, 2, 3],

  // Electronics
  conditions: ["new", "used", "refurbished"],
  storageOptions: ["64GB", "128GB", "256GB", "512GB", "1TB"],
  ramOptions: ["4GB", "8GB", "16GB", "32GB"],

  // Furniture
  materials: ["Мод", "Төмөр", "Хүрээ", "Хөвөн"],
  colors: ["Цагаан", "Хар", "Саарал", "Хүрэн"],

  // Jobs
  positions: [
    "Front-end Developer",
    "Back-end Developer",
    "UX Designer",
    "Data Scientist",
  ],
  experienceLevels: ["1-2 years", "2-5 years", "5+ years"],
  employmentTypes: ["full-time", "part-time", "contract"],

  // Services
  serviceTypes: ["Цэвэрлэгээ", "Засалт", "Зөөлт", "Суурилуулалт"],
};

type Filters = {
  // General
  priceMin: number | null;
  priceMax: number | null;
  condition: string | null;
  location: string | null;
  category: string | null;

  // Auto
  brand: string | null;
  model: string | null;
  yearMin: number | null;
  yearMax: number | null;
  mileageMax: number | null;
  fuel: string | null;
  transmission: string | null;

  // Real Estate
  rooms: number | null;
  areaMin: number | null;
  areaMax: number | null;
  bathrooms: number | null;

  // Electronics
  storage: string | null;
  ram: string | null;

  // Furniture
  material: string | null;
  color: string | null;

  // Jobs
  position: string | null;
  experience: string | null;
  salaryMin: number | null;
  salaryMax: number | null;
  employmentType: string | null;

  // Services
  serviceType: string | null;
};

// Add this function to convert AI search results to filter parameters
const aiResultToFilters = (aiResult: any): Partial<Filters> => {
  const newFilters: Partial<Filters> = {};

  // Map category from AI result to our category names
  if (aiResult.category) {
    const categoryMap: Record<string, string> = {
      real_estate: "Үл хөдлөх",
      car: "Авто",
      job: "Ажил",
      electronics: "Хэрэглээний бараа",
      service: "Үйлчилгээ",
      furniture: "Тавилга",
    };

    if (categoryMap[aiResult.category]) {
      newFilters.category = categoryMap[aiResult.category];
    }
  }

  // General filters
  if (aiResult.price) {
    newFilters.priceMax = aiResult.price;
  }
  if (aiResult.location) {
    newFilters.location = aiResult.location;
  }
  if (aiResult.condition) {
    newFilters.condition = aiResult.condition;
  }

  // Real Estate filters
  if (aiResult.rooms) {
    newFilters.rooms = aiResult.rooms;
  }
  if (aiResult.areaMin) {
    newFilters.areaMin = aiResult.areaMin;
  }
  if (aiResult.areaMax) {
    newFilters.areaMax = aiResult.areaMax;
  }
  if (aiResult.bathrooms) {
    newFilters.bathrooms = aiResult.bathrooms;
  }

  // Car filters
  if (aiResult.brand) {
    newFilters.brand = aiResult.brand;
  }
  if (aiResult.model) {
    newFilters.model = aiResult.model;
  }
  if (aiResult.year) {
    newFilters.yearMin = aiResult.year;
    newFilters.yearMax = aiResult.year;
  }
  if (aiResult.mileage) {
    newFilters.mileageMax = aiResult.mileage;
  }
  if (aiResult.fuel) {
    newFilters.fuel = aiResult.fuel;
  }
  if (aiResult.transmission) {
    newFilters.transmission = aiResult.transmission;
  }

  // Electronics filters
  if (aiResult.storage) {
    newFilters.storage = aiResult.storage;
  }
  if (aiResult.ram) {
    newFilters.ram = aiResult.ram;
  }

  // Furniture filters
  if (aiResult.material) {
    newFilters.material = aiResult.material;
  }
  if (aiResult.color) {
    newFilters.color = aiResult.color;
  }

  // Job filters
  if (aiResult.position) {
    newFilters.position = aiResult.position;
  }
  if (aiResult.experience) {
    newFilters.experience = aiResult.experience;
  }
  if (aiResult.salaryMin) {
    newFilters.salaryMin = aiResult.salaryMin;
  }
  if (aiResult.salaryMax) {
    newFilters.salaryMax = aiResult.salaryMax;
  }
  if (aiResult.employmentType) {
    newFilters.employmentType = aiResult.employmentType;
  }

  // Service filters
  if (aiResult.serviceType) {
    newFilters.serviceType = aiResult.serviceType;
  }

  return newFilters;
};

export default function Home() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string | null>(null);
  const [filters, setFilters] = useState<Filters>({
    priceMin: null,
    priceMax: null,
    condition: null,
    location: null,
    category: null,
    brand: null,
    model: null,
    yearMin: null,
    yearMax: null,
    mileageMax: null,
    fuel: null,
    transmission: null,
    rooms: null,
    areaMin: null,
    areaMax: null,
    bathrooms: null,
    storage: null,
    ram: null,
    material: null,
    color: null,
    position: null,
    experience: null,
    salaryMin: null,
    salaryMax: null,
    employmentType: null,
    serviceType: null,
  });
  const [showFilters, setShowFilters] = useState(false);
  const [aiSearchActive, setAiSearchActive] = useState(false);

  // Function to handle AI search results
  const handleAiSearchResult = (result: any) => {
    if (!result) return;

    // Convert AI result to filters
    const newFilters = aiResultToFilters(result);

    // Update filters state
    setFilters((prevFilters) => ({
      ...prevFilters,
      ...newFilters,
    }));

    // Set category if provided
    if (newFilters.category) {
      setCategory(newFilters.category);
      setShowFilters(true);
    }

    // Set AI search active flag
    setAiSearchActive(true);
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();

    // Regular filtering
    return mockListings.filter((listing) => {
      // Category filter
      if (category && listing.category !== category) return false;

      // Text search
      if (
        q &&
        !(
          listing.title.toLowerCase().includes(q) ||
          listing.location.toLowerCase().includes(q) ||
          listing.category.toLowerCase().includes(q) ||
          listing.brand?.toLowerCase().includes(q) ||
          listing.model?.toLowerCase().includes(q)
        )
      )
        return false;

      // Price filtering
      if (filters.priceMin || filters.priceMax) {
        // Extract numeric value from price string
        const priceStr = listing.price.replace(/[^0-9]/g, "");
        const priceNum = parseInt(priceStr);

        if (filters.priceMin && priceNum < filters.priceMin) return false;
        if (filters.priceMax && priceNum > filters.priceMax) return false;
      }

      // Dynamic filters based on category
      if (category === "Авто") {
        if (filters.brand && listing.brand !== filters.brand) return false;
        if (filters.fuel && listing.fuel !== filters.fuel) return false;
        if (
          filters.transmission &&
          listing.transmission !== filters.transmission
        )
          return false;
        if (filters.yearMin && (listing.year || 0) < filters.yearMin)
          return false;
        if (filters.yearMax && (listing.year || 0) > filters.yearMax)
          return false;
        if (filters.mileageMax && (listing.mileage || 0) > filters.mileageMax)
          return false;
      }

      if (category === "Үл хөдлөх") {
        if (filters.rooms && listing.rooms !== filters.rooms) return false;
        if (filters.areaMin && (listing.area || 0) < filters.areaMin)
          return false;
        if (filters.areaMax && (listing.area || 0) > filters.areaMax)
          return false;
        if (filters.bathrooms && listing.bathrooms !== filters.bathrooms)
          return false;
      }

      if (category === "Ажил") {
        if (filters.position && listing.position !== filters.position)
          return false;
        if (filters.experience && listing.experience !== filters.experience)
          return false;
        if (
          filters.employmentType &&
          listing.employmentType !== filters.employmentType
        )
          return false;
      }

      if (category === "Хэрэглээний бараа") {
        if (filters.brand && listing.brand !== filters.brand) return false;
        if (filters.storage && listing.storage !== filters.storage)
          return false;
        if (filters.ram && listing.ram !== filters.ram) return false;
      }

      if (category === "Тавилга") {
        if (filters.material && listing.material !== filters.material)
          return false;
        if (filters.color && listing.color !== filters.color) return false;
      }

      if (category === "Үйлчилгээ") {
        if (filters.serviceType && listing.serviceType !== filters.serviceType)
          return false;
      }

      // General filters
      if (filters.condition && listing.condition !== filters.condition)
        return false;
      if (filters.location && !listing.location.includes(filters.location))
        return false;

      return true;
    });
  }, [query, category, filters]);

  const featuredListings = mockListings.filter((l) => l.featured);
  const newListings = mockListings
    .sort(
      (a, b) =>
        new Date(b.dateAdded).getTime() - new Date(a.dateAdded).getTime()
    )
    .slice(0, 4);

  const clearFilters = () => {
    setQuery("");
    setCategory(null);
    setFilters({
      priceMin: null,
      priceMax: null,
      condition: null,
      location: null,
      category: null,
      brand: null,
      model: null,
      yearMin: null,
      yearMax: null,
      mileageMax: null,
      fuel: null,
      transmission: null,
      rooms: null,
      areaMin: null,
      areaMax: null,
      bathrooms: null,
      storage: null,
      ram: null,
      material: null,
      color: null,
      position: null,
      experience: null,
      salaryMin: null,
      salaryMax: null,
      employmentType: null,
      serviceType: null,
    });
    setAiSearchActive(false);
  };

  const updateFilter = (key: keyof Filters, value: any) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
    setAiSearchActive(false); // Reset AI search flag when manually changing filters
  };

  const getActiveFiltersCount = () => {
    return Object.values(filters).filter((value) => value !== null).length;
  };

  const renderCategoryFilters = () => {
    if (!category) return null;

    switch (category) {
      case "Авто":
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                🚗 Брэнд
              </label>
              <select
                value={filters.brand || ""}
                onChange={(e) => updateFilter("brand", e.target.value || null)}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-white"
              >
                <option value="">Бүх брэнд</option>
                {filterOptions.brands.map((brand) => (
                  <option key={brand} value={brand}>
                    {brand}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                ⛽ Түлш
              </label>
              <select
                value={filters.fuel || ""}
                onChange={(e) => updateFilter("fuel", e.target.value || null)}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-white"
              >
                <option value="">Бүх төрөл</option>
                {filterOptions.fuelTypes.map((fuel) => (
                  <option key={fuel} value={fuel}>
                    {fuel}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                🎛️ Хурдны хайрцаг
              </label>
              <select
                value={filters.transmission || ""}
                onChange={(e) =>
                  updateFilter("transmission", e.target.value || null)
                }
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-white"
              >
                <option value="">Бүх төрөл</option>
                {filterOptions.transmissions.map((trans) => (
                  <option key={trans} value={trans}>
                    {trans}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                📊 Макс. миль
              </label>
              <input
                type="number"
                value={filters.mileageMax || ""}
                onChange={(e) =>
                  updateFilter(
                    "mileageMax",
                    e.target.value ? parseInt(e.target.value) : null
                  )
                }
                placeholder="50000"
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-white"
              />
            </div>
          </div>
        );

      case "Үл хөдлөх":
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                🏠 Өрөө
              </label>
              <select
                value={filters.rooms || ""}
                onChange={(e) =>
                  updateFilter(
                    "rooms",
                    e.target.value ? parseInt(e.target.value) : null
                  )
                }
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-white"
              >
                <option value="">Бүх өрөө</option>
                {filterOptions.rooms.map((room) => (
                  <option key={room} value={room}>
                    {room} өрөө
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                🚿 Нойлон
              </label>
              <select
                value={filters.bathrooms || ""}
                onChange={(e) =>
                  updateFilter(
                    "bathrooms",
                    e.target.value ? parseInt(e.target.value) : null
                  )
                }
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-white"
              >
                <option value="">Бүх нойлон</option>
                {filterOptions.bathrooms.map((bath) => (
                  <option key={bath} value={bath}>
                    {bath} нойлон
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                📐 Мин. талбай (м²)
              </label>
              <input
                type="number"
                value={filters.areaMin || ""}
                onChange={(e) =>
                  updateFilter(
                    "areaMin",
                    e.target.value ? parseInt(e.target.value) : null
                  )
                }
                placeholder="50"
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-white"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                📏 Макс. талбай (м²)
              </label>
              <input
                type="number"
                value={filters.areaMax || ""}
                onChange={(e) =>
                  updateFilter(
                    "areaMax",
                    e.target.value ? parseInt(e.target.value) : null
                  )
                }
                placeholder="150"
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-white"
              />
            </div>
          </div>
        );

      case "Ажил":
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                💼 Албан тушаал
              </label>
              <select
                value={filters.position || ""}
                onChange={(e) =>
                  updateFilter("position", e.target.value || null)
                }
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-white"
              >
                <option value="">Бүх албан тушаал</option>
                {filterOptions.positions.map((pos) => (
                  <option key={pos} value={pos}>
                    {pos}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                📈 Туршлага
              </label>
              <select
                value={filters.experience || ""}
                onChange={(e) =>
                  updateFilter("experience", e.target.value || null)
                }
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-white"
              >
                <option value="">Бүх туршлага</option>
                {filterOptions.experienceLevels.map((exp) => (
                  <option key={exp} value={exp}>
                    {exp}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                ⏰ Ажилын төрөл
              </label>
              <select
                value={filters.employmentType || ""}
                onChange={(e) =>
                  updateFilter("employmentType", e.target.value || null)
                }
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-white"
              >
                <option value="">Бүх төрөл</option>
                {filterOptions.employmentTypes.map((type) => (
                  <option key={type} value={type}>
                    {type === "full-time"
                      ? "Бүтэн цаг"
                      : type === "part-time"
                      ? "Цагийн"
                      : "Гэрээт"}
                  </option>
                ))}
              </select>
            </div>
          </div>
        );

      case "Хэрэглээний бараа":
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                📱 Брэнд
              </label>
              <select
                value={filters.brand || ""}
                onChange={(e) => updateFilter("brand", e.target.value || null)}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-white"
              >
                <option value="">Бүх брэнд</option>
                {filterOptions.brands.map((brand) => (
                  <option key={brand} value={brand}>
                    {brand}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                💾 Хадгалах орон зай
              </label>
              <select
                value={filters.storage || ""}
                onChange={(e) =>
                  updateFilter("storage", e.target.value || null)
                }
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-white"
              >
                <option value="">Бүх хэмжээ</option>
                {filterOptions.storageOptions.map((storage) => (
                  <option key={storage} value={storage}>
                    {storage}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                🧠 RAM
              </label>
              <select
                value={filters.ram || ""}
                onChange={(e) => updateFilter("ram", e.target.value || null)}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-white"
              >
                <option value="">Бүх хэмжээ</option>
                {filterOptions.ramOptions.map((ram) => (
                  <option key={ram} value={ram}>
                    {ram}
                  </option>
                ))}
              </select>
            </div>
          </div>
        );

      case "Тавилга":
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                🪵 Материал
              </label>
              <select
                value={filters.material || ""}
                onChange={(e) =>
                  updateFilter("material", e.target.value || null)
                }
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-white"
              >
                <option value="">Бүх материал</option>
                {filterOptions.materials.map((mat) => (
                  <option key={mat} value={mat}>
                    {mat}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                🎨 Өнгө
              </label>
              <select
                value={filters.color || ""}
                onChange={(e) => updateFilter("color", e.target.value || null)}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-white"
              >
                <option value="">Бүх өнгө</option>
                {filterOptions.colors.map((color) => (
                  <option key={color} value={color}>
                    {color}
                  </option>
                ))}
              </select>
            </div>
          </div>
        );

      case "Үйлчилгээ":
        return (
          <div className="grid grid-cols-1 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                🔧 Үйлчилгээний төрөл
              </label>
              <select
                value={filters.serviceType || ""}
                onChange={(e) =>
                  updateFilter("serviceType", e.target.value || null)
                }
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-white"
              >
                <option value="">Бүх төрөл</option>
                {filterOptions.serviceTypes.map((service) => (
                  <option key={service} value={service}>
                    {service}
                  </option>
                ))}
              </select>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      {/* Enhanced Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-lg">З</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-gray-900 to-blue-600 bg-clip-text text-transparent">
                  Зарын.мн
                </h1>
                <p className="text-xs text-gray-500">Онлайн зарын платформ</p>
              </div>
            </div>
            <button
              onClick={() => alert("Зар оруулах форм руу шилжих")}
              className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl hover:scale-105 flex items-center gap-2"
            >
              <span>✨</span>
              Шинэ зар оруулах
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Enhanced Hero Section */}
        <section className="text-center mb-16">
          <div className="relative">
            <h2 className="text-5xl font-bold text-gray-900 mb-6 leading-tight">
              Хүссэн{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                бараагаа
              </span>{" "}
              олоорой
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Хүссэн бараа, ажил, үйлчилгээгээ хурдан бөгөөд хялбараар олох
              боломжтой
            </p>
          </div>
        </section>

        {/* Enhanced Search Section */}
        <section className="mb-16">
          <div className="bg-white rounded-3xl shadow-2xl p-8 border border-gray-100">
            {/* Add AI Search Component */}
            <AiSearch onSearchResult={handleAiSearchResult} />

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 mb-6 mt-6">
              <div className="lg:col-span-2 relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <span className="text-gray-400">🔍</span>
                </div>
                <input
                  aria-label="Хайлт"
                  placeholder="Хайх: нэр, байршил, категори..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 border border-gray-200 rounded-xl focus:ring-3 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300 bg-gray-50/50"
                />
              </div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <span className="text-gray-400">📂</span>
                </div>
                <select
                  value={category ?? ""}
                  onChange={(e) => {
                    setCategory(e.target.value || null);
                    setShowFilters(!!e.target.value);
                    setAiSearchActive(false); // Reset AI search flag when manually changing category
                  }}
                  className="w-full pl-12 pr-4 py-4 border border-gray-200 rounded-xl focus:ring-3 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300 bg-gray-50/50 appearance-none"
                >
                  <option value="">Бүх категори</option>
                  {mockCategories.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <button
                onClick={clearFilters}
                className="px-6 py-4 border-2 border-gray-200 text-gray-600 rounded-xl hover:bg-gray-50 hover:border-gray-300 transition-all duration-200 font-semibold flex items-center justify-center gap-2"
              >
                <span>🔄</span>
                Цэвэрлэх
              </button>
            </div>

            {/* Enhanced Dynamic Filters */}
            {category && (
              <div className="mb-6">
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className="flex items-center gap-3 text-blue-600 hover:text-blue-700 font-semibold bg-blue-50 px-4 py-3 rounded-xl hover:bg-blue-100 transition-all duration-200 w-full justify-between"
                >
                  <div className="flex items-center gap-2">
                    <span>🎛️</span>
                    <span>Дэлгэрэнгүй шүүлтүүр</span>
                    {getActiveFiltersCount() > 0 && (
                      <span className="bg-blue-500 text-white text-xs px-2 py-1 rounded-full">
                        {getActiveFiltersCount()} идэвхтэй
                      </span>
                    )}
                  </div>
                  <span
                    className={`transform transition-transform duration-200 ${
                      showFilters ? "rotate-180" : ""
                    }`}
                  >
                    ▼
                  </span>
                </button>
              </div>
            )}

            {/* Enhanced Category Filters */}
            {showFilters && category && (
              <div className="mb-6 p-6 bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl border border-blue-100">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-2 h-8 bg-gradient-to-b from-blue-500 to-purple-500 rounded-full"></div>
                  <h3 className="font-bold text-gray-900 text-lg">
                    {category} - Дэлгэрэнгүй шүүлтүүрүүд
                  </h3>
                  {aiSearchActive && (
                    <span className="ml-auto px-3 py-1 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs rounded-full font-semibold">
                      🤖 AI хайлтаар сонгогдсон
                    </span>
                  )}
                </div>
                {renderCategoryFilters()}

                {/* Enhanced General Filters */}
                <div className="mt-6 pt-6 border-t border-blue-200">
                  <h4 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                    <span>⚙️</span>
                    Ерөнхий шүүлтүүр
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        🏷️ Төлөв
                      </label>
                      <select
                        value={filters.condition || ""}
                        onChange={(e) =>
                          updateFilter("condition", e.target.value || null)
                        }
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-white"
                      >
                        <option value="">Бүх төлөв</option>
                        <option value="new">🆕 Шинэ</option>
                        <option value="used">🔄 Хэрэглэсэн</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        📍 Байршил
                      </label>
                      <input
                        type="text"
                        value={filters.location || ""}
                        onChange={(e) =>
                          updateFilter("location", e.target.value || null)
                        }
                        placeholder="Хот, дүүрэг"
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-white"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Enhanced Active Filters */}
        {(query || category || getActiveFiltersCount() > 0) && (
          <section className="mb-8">
            <div className="flex items-center gap-3 flex-wrap">
              <span className="text-sm font-semibold text-gray-700">
                🔍 Идэвхтэй шүүлтүүр:
              </span>
              {query && (
                <span className="inline-flex items-center px-4 py-2 rounded-full text-sm bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg">
                  📝 {query}
                  <button
                    onClick={() => setQuery("")}
                    className="ml-2 hover:text-blue-200 transition-colors"
                  >
                    ×
                  </button>
                </span>
              )}
              {category && (
                <span className="inline-flex items-center px-4 py-2 rounded-full text-sm bg-gradient-to-r from-green-500 to-green-600 text-white shadow-lg">
                  📂 {category}
                  <button
                    onClick={() => setCategory(null)}
                    className="ml-2 hover:text-green-200 transition-colors"
                  >
                    ×
                  </button>
                </span>
              )}
              {Object.entries(filters).map(
                ([key, value]) =>
                  value !== null && (
                    <span
                      key={key}
                      className="inline-flex items-center px-4 py-2 rounded-full text-sm bg-gradient-to-r from-purple-500 to-purple-600 text-white shadow-lg"
                    >
                      ⚙️ {key}: {value}
                      <button
                        onClick={() => updateFilter(key as keyof Filters, null)}
                        className="ml-2 hover:text-purple-200 transition-colors"
                      >
                        ×
                      </button>
                    </span>
                  )
              )}
              {aiSearchActive && (
                <span className="inline-flex items-center px-4 py-2 rounded-full text-sm bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg">
                  🤖 AI хайлт
                  <button
                    onClick={() => setAiSearchActive(false)}
                    className="ml-2 hover:text-purple-200 transition-colors"
                  >
                    ×
                  </button>
                </span>
              )}
            </div>
          </section>
        )}

        {/* Enhanced Categories */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            🗂️ Категориуд
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {mockCategories.map((c) => (
              <button
                key={c}
                onClick={() => {
                  setCategory((cur) => (cur === c ? null : c));
                  setShowFilters(c !== null && c !== category);
                  setAiSearchActive(false); // Reset AI search flag when manually changing category
                }}
                className={`p-6 rounded-2xl border-2 transition-all duration-300 text-left hover:shadow-xl hover:scale-105 group ${
                  category === c
                    ? "border-blue-500 bg-gradient-to-br from-blue-50 to-blue-100 shadow-lg"
                    : "border-gray-200 bg-white hover:border-blue-300"
                }`}
              >
                <div className="text-3xl mb-3 group-hover:scale-110 transition-transform duration-300">
                  {c === "Авто" && "🚗"}
                  {c === "Үл хөдлөх" && "🏠"}
                  {c === "Ажил" && "💼"}
                  {c === "Хэрэглээний бараа" && "📱"}
                  {c === "Үйлчилгээ" && "🔧"}
                  {c === "Тавилга" && "🛋️"}
                </div>
                <div className="font-bold text-gray-900 text-sm mb-1">{c}</div>
                <div className="text-xs text-gray-500">
                  {mockListings.filter((l) => l.category === c).length} зар
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Enhanced Featured Listings */}
        <section className="mb-16">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900">
                ⭐ Онцлох зар
              </h2>
              <p className="text-gray-600 mt-2">Хамгийн чанартай сонголтууд</p>
            </div>
            <button className="px-6 py-3 bg-gradient-to-r from-gray-100 to-gray-200 text-gray-700 rounded-xl hover:from-gray-200 hover:to-gray-300 transition-all duration-200 font-semibold shadow-lg hover:shadow-xl">
              Бүгдийг харах →
            </button>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {featuredListings.map((listing) => (
              <div
                key={listing.id}
                className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-2xl transition-all duration-300 group"
              >
                <div className="p-8">
                  <div className="flex items-start justify-between mb-4">
                    <span className="px-4 py-2 bg-gradient-to-r from-yellow-400 to-orange-500 text-white text-sm rounded-full font-semibold shadow-lg">
                      ⭐ Онцлох
                    </span>
                    <div className="text-3xl group-hover:scale-110 transition-transform duration-300">
                      {listing.category === "Авто" && "🚗"}
                      {listing.category === "Үл хөдлөх" && "🏠"}
                      {listing.category === "Ажил" && "💼"}
                      {listing.category === "Хэрэглээний бараа" && "📱"}
                      {listing.category === "Үйлчилгээ" && "🔧"}
                      {listing.category === "Тавилга" && "🛋️"}
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors duration-200">
                    {listing.title}
                  </h3>
                  <div className="flex items-center text-gray-500 mb-4">
                    <span className="flex items-center gap-2 mr-4">
                      📍 {listing.location}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-2 ml-4">
                      📂 {listing.category}
                    </span>
                  </div>
                  {listing.brand && (
                    <div className="text-sm text-gray-600 mb-3 flex items-center gap-2">
                      🏷️ Брэнд: {listing.brand}
                    </div>
                  )}
                  {listing.rooms && (
                    <div className="text-sm text-gray-600 mb-3 flex items-center gap-2">
                      🏠 {listing.rooms} өрөө
                    </div>
                  )}
                  <div className="flex justify-between items-center mt-6">
                    <span className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                      {listing.price}
                    </span>
                    <button className="px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl hover:from-blue-600 hover:to-blue-700 transition-all duration-200 font-semibold shadow-lg hover:shadow-xl">
                      Дэлгэрэнгүй
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Enhanced New Listings */}
        <section>
          <div className="flex justify-between items-center mb-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900">
                🆕 Шинээр нэмэгдсэн
              </h2>
              <p className="text-gray-600 mt-2">
                Хамгийн сүүлийн үеийн шинэ зарууд
              </p>
            </div>
            <span className="text-lg font-semibold text-gray-700 bg-gray-100 px-4 py-2 rounded-xl">
              Нийт {filtered.length} зар олдлоо
            </span>
          </div>

          {filtered.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-3xl shadow-lg border border-gray-100">
              <div className="text-8xl mb-6">🔍</div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-3">
                Хайлтанд тохирох зар олдсонгүй
              </h3>
              <p className="text-gray-600 mb-6 text-lg">
                Өөр нөхцөлөөр хайлт хийж үзээрэй
              </p>
              <button
                onClick={clearFilters}
                className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all duration-200 font-semibold text-lg shadow-lg hover:shadow-xl"
              >
                🔄 Шүүлтүүрийг цэвэрлэх
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filtered.map((listing) => (
                <div
                  key={listing.id}
                  className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-2xl transition-all duration-300 group hover:scale-105"
                >
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <span className="px-3 py-1 bg-gradient-to-r from-gray-100 to-gray-200 text-gray-700 text-xs rounded-lg font-semibold">
                        {listing.category}
                      </span>
                      <span className="text-xs text-gray-500 bg-gray-50 px-2 py-1 rounded-md">
                        📅 {listing.dateAdded}
                      </span>
                    </div>
                    <h3 className="font-bold text-gray-900 mb-3 text-lg group-hover:text-blue-600 transition-colors duration-200 line-clamp-2">
                      {listing.title}
                    </h3>
                    <div className="flex items-center text-gray-500 text-sm mb-4">
                      📍 {listing.location}
                    </div>

                    {/* Enhanced Dynamic details */}
                    <div className="space-y-2 mb-4">
                      {listing.brand && (
                        <div className="text-sm text-gray-600 flex items-center gap-2">
                          🏷️ <span>Брэнд: {listing.brand}</span>
                        </div>
                      )}
                      {listing.rooms && (
                        <div className="text-sm text-gray-600 flex items-center gap-2">
                          🏠{" "}
                          <span>
                            {listing.rooms} өрөө, {listing.area}м²
                          </span>
                        </div>
                      )}
                      {listing.year && (
                        <div className="text-sm text-gray-600 flex items-center gap-2">
                          🚗{" "}
                          <span>
                            {listing.year} он, {listing.mileage}км
                          </span>
                        </div>
                      )}
                      {listing.position && (
                        <div className="text-sm text-gray-600 flex items-center gap-2">
                          💼 <span>{listing.position}</span>
                        </div>
                      )}
                      {listing.storage && (
                        <div className="text-sm text-gray-600 flex items-center gap-2">
                          💾{" "}
                          <span>
                            {listing.storage} RAM: {listing.ram}
                          </span>
                        </div>
                      )}
                      {listing.material && (
                        <div className="text-sm text-gray-600 flex items-center gap-2">
                          🪵{" "}
                          <span>
                            {listing.material}, {listing.color}
                          </span>
                        </div>
                      )}
                      {listing.serviceType && (
                        <div className="text-sm text-gray-600 flex items-center gap-2">
                          🔧 <span>{listing.serviceType}</span>
                        </div>
                      )}
                    </div>

                    <div className="flex justify-between items-center pt-4 border-t border-gray-100">
                      <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                        {listing.price}
                      </span>
                      <button className="px-4 py-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white text-sm rounded-lg hover:from-blue-600 hover:to-blue-700 transition-all duration-200 font-semibold shadow-lg hover:shadow-xl">
                        👀 Харах
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
