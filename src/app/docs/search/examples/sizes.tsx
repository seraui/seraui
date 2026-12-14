import { SearchInput } from "../search";

export default function SearchSizes() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <SearchInput size="sm" aria-label="Small search" placeholder="Small" />
      <SearchInput aria-label="Default search" placeholder="Default" />
      <SearchInput size="lg" aria-label="Large search" placeholder="Large" />
    </div>
  );
}
