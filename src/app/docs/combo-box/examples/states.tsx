import { ComboBox } from "../combo-box";

const fruits = ["Apple", "Banana", "Cherry"];

export default function ComboBoxStates() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-5">
      <div className="flex flex-col gap-2">
        <label htmlFor="fruit-error" className="text-sm font-medium text-title">Favorite fruit</label>
        <ComboBox id="fruit-error" options={fruits} invalid aria-describedby="fruit-error-msg" />
        <p id="fruit-error-msg" className="text-sm text-destructive">Please choose a fruit.</p>
      </div>
      <ComboBox aria-label="Disabled" options={fruits} defaultValue="Banana" disabled />
    </div>
  );
}
