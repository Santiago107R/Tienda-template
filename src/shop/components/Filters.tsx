import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";

interface FiltersProps {
  selectedSizes: string[];
  onSizeChange: (sizes: string[]) => void;
  priceRange: [number, number];
  onPriceChange: (range: [number, number]) => void;
  selectedGenders: string[];
  onGenderChange: (genders: string[]) => void;
}

const sizes = ["XS", "S", "M", "L", "XL", "XXL", "7", "7.5", "8", "8.25", "8.5"];
const genders = [
  { id: "hombre", label: "Hombre" },
  { id: "mujer", label: "Mujer" },
  { id: "unisex", label: "Unisex" },
];

const Filters = ({
  selectedSizes,
  onSizeChange,
  priceRange,
  onPriceChange,
  selectedGenders,
  onGenderChange,
}: FiltersProps) => {
  const handleSizeToggle = (size: string) => {
    if (selectedSizes.includes(size)) {
      onSizeChange(selectedSizes.filter((s) => s !== size));
    } else {
      onSizeChange([...selectedSizes, size]);
    }
  };

  const handleGenderToggle = (gender: string) => {
    if (selectedGenders.includes(gender)) {
      onGenderChange(selectedGenders.filter((g) => g !== gender));
    } else {
      onGenderChange([...selectedGenders, gender]);
    }
  };

  return (
    <aside className="w-full lg:w-64 p-6 bg-card border shadow rounded-lg">
      <h2 className="font-display text-2xl mb-6">Filtros</h2>

      {/* Gender Filter */}
      <div className="filter-section">
        <h3 className="font-semibold mb-4 text-foreground">Género</h3>
        <div className="space-y-3">
          {genders.map((gender) => (
            <div key={gender.id} className="flex items-center gap-3">
              <Checkbox
                id={gender.id}
                checked={selectedGenders.includes(gender.id)}
                onCheckedChange={() => handleGenderToggle(gender.id)}
              />
              <Label htmlFor={gender.id} className="text-sm cursor-pointer text-muted-foreground hover:text-foreground transition-colors">
                {gender.label}
              </Label>
            </div>
          ))}
        </div>
      </div>

      {/* Size Filter */}
      <div className="filter-section">
        <h3 className="font-semibold mt-2 mb-4 text-foreground">Talla</h3>
        <div className="flex flex-wrap gap-2">
          {sizes.map((size) => (
            <button
              key={size}
              onClick={() => handleSizeToggle(size)}
              className={`px-3 py-1.5 text-sm rounded-md border transition-all duration-200 ${
                selectedSizes.includes(size)
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-secondary border-border text-muted-foreground hover:border-primary hover:text-foreground"
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      {/* Price Filter */}
      <div className="filter-section border-b-0">
        <h3 className="font-semibold mt-2 mb-4 text-foreground">Precio</h3>
        <div className="px-2">
          <Slider
            value={priceRange}
            onValueChange={(value) => onPriceChange(value as [number, number])}
            max={500}
            min={0}
            step={10}
            className="mb-4"
          />
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>${priceRange[0]}</span>
            <span>${priceRange[1]}</span>
          </div>
        </div>
      </div>

      {/* Clear Filters */}
      <button
        onClick={() => {
          onSizeChange([]);
          onGenderChange([]);
          onPriceChange([0, 500]);
        }}
        className="w-full mt-4 py-2 text-sm text-primary hover:text-primary/80 transition-colors"
      >
        Limpiar filtros
      </button>
    </aside>
  );
};

export default Filters;