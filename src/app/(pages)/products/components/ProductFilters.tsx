import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface Props {
  categories: string[];
  selected: string;
  onSelect: (v: string) => void;
  sortOrder: string;
  onSortChange: (v: string) => void;
}

export default function ProductFilters({
  categories,
  selected,
  onSelect,
  sortOrder,
  onSortChange,
}: Props) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Select value={selected} onValueChange={onSelect}>
        <SelectTrigger className="w-[180px] bg-card">
          <SelectValue placeholder="Semua Kategori" />
        </SelectTrigger>
        <SelectContent className="bg-card">
          <SelectItem value="all">Semua Kategori</SelectItem>
          {categories.map((c) => (
            <SelectItem key={c} value={c}>
              {c.charAt(0).toUpperCase() + c.slice(1).replace(/-/g, " ")}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select value={sortOrder} onValueChange={onSortChange}>
        <SelectTrigger className="w-[180px] bg-card">
          <SelectValue placeholder="Urutkan Harga" />
        </SelectTrigger>
        <SelectContent className="bg-card">
          <SelectItem value="default">Default</SelectItem>
          <SelectItem value="asc">Harga: Rendah → Tinggi</SelectItem>
          <SelectItem value="desc">Harga: Tinggi → Rendah</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}
