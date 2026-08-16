import { categories } from "@/data/categories";
import { CategoryCard } from "@/components/services/category-card";
import { SimplePage } from "@/components/common/simple-page";

export const metadata = { title: "Services" };

export default function ServicesPage() {
  return (
    <SimplePage title="Services" description="Browse Purple Squad service categories. AC services are active in this first phase.">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((category) => <CategoryCard key={category.id} category={category} />)}
      </div>
    </SimplePage>
  );
}
