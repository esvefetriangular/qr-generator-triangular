import { Slider as RadixSlider } from "radix-ui";

interface SliderProps {
  id: string;
  label: string;
  describedBy?: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onValueChange: (value: number) => void;
}

/** `.slider` — Radix Slider de un solo valor. */
export function Slider({ id, label, describedBy, value, min, max, step, onValueChange }: SliderProps) {
  return (
    <RadixSlider.Root
      className="slider"
      value={[value]}
      min={min}
      max={max}
      step={step}
      onValueChange={([next]) => onValueChange(next)}
    >
      <RadixSlider.Track className="slider__track">
        <RadixSlider.Range className="slider__range" />
      </RadixSlider.Track>
      <RadixSlider.Thumb id={id} className="slider__thumb" aria-label={label} aria-describedby={describedBy} />
    </RadixSlider.Root>
  );
}
