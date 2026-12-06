import hotCoffeeIcon from '../../assets/cat-hot-coffee.svg';
import coldCoffeeIcon from '../../assets/cat-cold-coffee.svg';
import cupCoffeeIcon from '../../assets/cat-cup-coffee.svg';
import dessertIcon from '../../assets/cat-dessert.svg';

const CATEGORIES = [
  { id: 'Hot Coffee', label: 'Hot Coffee', icon: hotCoffeeIcon },
  { id: 'Cold Coffee', label: 'Cold Coffee', icon: coldCoffeeIcon },
  { id: 'Cup Coffee', label: 'Cup Coffee', icon: cupCoffeeIcon },
  { id: 'Dessert', label: 'Dessert', icon: dessertIcon },
];

export default function CategoriesSection({ selectedCategory, onSelectCategory }) {
  const handleSelect = (categoryId) => {
    onSelectCategory(selectedCategory === categoryId ? '' : categoryId);
  };

  return (
    <section
      id="categories"
      aria-label="Filter kategori menu"
      className="w-full bg-cream-strip py-10 lg:py-12"
    >
      <div className="mx-auto max-w-5xl px-6">
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-4 lg:gap-12">
          {CATEGORIES.map((category) => {
            const isActive = selectedCategory === category.id;

            return (
              <button
                key={category.id}
                type="button"
                onClick={() => handleSelect(category.id)}
                aria-pressed={isActive}
                className={`group flex cursor-pointer flex-col items-center gap-3 rounded-card border px-4 py-4 transition-all ${
                  isActive
                    ? 'border-espresso-dark bg-surface-white/70'
                    : 'border-transparent hover:bg-surface-white/40'
                }`}
              >
                <span className="flex h-20 w-20 items-center justify-center transition-transform group-hover:scale-105">
                  <img
                    src={category.icon}
                    alt=""
                    className="max-h-full max-w-full object-contain"
                  />
                </span>
                <span
                  className={`font-ui text-body font-medium ${
                    isActive ? 'text-espresso-dark' : 'text-coffee-muted'
                  }`}
                >
                  {category.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
