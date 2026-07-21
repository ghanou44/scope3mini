"use client";

import { useState } from "react";
import { countriesList } from "@/lib/countries";
import type { SingleValue } from "react-select";

import Select from "react-select";

export default function CountrySelect({
  defaultValue,
}: {
  defaultValue?: string;
}) {
  const [country, setCountry] = useState(defaultValue || "");

  return (
    <>
      <Select
        instanceId="profile-country"
        options={countriesList}
        value={
          country
            ? {
                value: country,
                label: country,
              }
            : null
        }
        placeholder="Search country..."
isSearchable
onChange={(selected: SingleValue<{ value: string; label: string }>) => {
  const value = selected?.value || "";
          setCountry(value);

          const input = document.getElementById(
            "country"
          ) as HTMLInputElement;

          if (input) {
            input.value = value;
          }
        }}
        styles={{
          control: (base, state) => ({
            ...base,
            backgroundColor: "#020617",
            borderColor: state.isFocused
              ? "#10b981"
              : "#334155",
            borderRadius: "12px",
            minHeight: "48px",
            boxShadow: "none",
          }),

          menu: (base) => ({
            ...base,
            backgroundColor: "#020617",
            borderRadius: "12px",
          }),

          option: (base, state) => ({
            ...base,
            backgroundColor: state.isFocused
              ? "#10b981"
              : "#020617",
            color: "white",
            cursor: "pointer",
          }),

          singleValue: (base) => ({
            ...base,
            color: "white",
          }),

          input: (base) => ({
            ...base,
            color: "white",
          }),

          placeholder: (base) => ({
            ...base,
            color: "#94a3b8",
          }),
        }}
      />

      <input
        type="hidden"
        name="country"
        id="country"
        value={country}
        readOnly
      />
    </>
  );
}