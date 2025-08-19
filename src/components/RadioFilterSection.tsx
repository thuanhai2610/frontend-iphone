import { FilterSection } from "./FilterSection";

export const RadioFilterSection = ({ 
  title, 
  options, 
  labels, 
  selected, 
  onChange, 
  name 
}: { 
  title: string;
  options: string[];
  labels: string[];
  selected: string;
  onChange: (value: string) => void;
  name: string;
}) => (
  <FilterSection title={title}>
    <div className="space-y-2">
      {options.map((option, index) => (
        <label key={option} className="flex items-center cursor-pointer">
          <input 
            type="radio" 
            name={name}
            value={option} 
            checked={selected === option} 
            onChange={e => onChange(e.target.value)} 
            className="mr-2"
          />
          <span>{labels[index]}</span>
        </label>
      ))}
    </div>
  </FilterSection>
);