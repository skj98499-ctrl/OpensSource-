"use client";

import Input from "@/components/ui/Input";

type SearchBarProps = {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  id?: string;
  label?: string;
};

export default function SearchBar({
  value,
  onChange,
  placeholder = "Search projects...",
  id = "project-search",
  label = "Search projects",
}: SearchBarProps) {
  return (
    <Input
      id={id}
      type="search"
      label={label}
      hideLabel
      inputSize="lg"
      value={value}
      onChange={(event) => onChange(event.target.value)}
      placeholder={placeholder}
      icon="⌕"
    />
  );
}
