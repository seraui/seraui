import { SearchInput } from "../search";

export default function SearchBasic() {
  return (
    <div className="w-full max-w-sm">
      <SearchInput aria-label="Search" placeholder="Search documents..." />
    </div>
  );
}
