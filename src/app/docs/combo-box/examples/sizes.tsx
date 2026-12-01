import { ComboBox } from "../combo-box";

const fruits = ["Apple", "Banana", "Cherry", "Grape", "Mango", "Orange"];

export default function ComboBoxSizes() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <ComboBox size="sm" aria-label="Small" options={fruits} placeholder="Small" />
      <ComboBox aria-label="Default" options={fruits} placeholder="Default" />
      <ComboBox size="lg" aria-label="Large" options={fruits} placeholder="Large" />
    </div>
  );
}
