"use client";

import React from "react";
import { Select } from "@demo/design-system";
import { useCountries } from "../../../hooks";
import { CountryFlag } from "../CountryFlag";

interface CountrySelectProps {
  id?: string;
  onChange?: (id?: string) => void;
}

const NONE = "__none__";

export function CountrySelect(props: CountrySelectProps) {
  const countries = useCountries();

  const options = React.useMemo(
    () => [
      { value: NONE, label: <span className="ml-1">None</span> },
      ...(countries ?? []).map((country) => ({
        value: country.id,
        label: (
          <span className="flex items-center gap-1 overflow-hidden">
            <CountryFlag code={country.code} />
            <span className="truncate">{country.name}</span>
          </span>
        ),
      })),
    ],
    [countries],
  );

  return (
    <Select
      value={props.id ?? NONE}
      options={options}
      onChange={(value) => props.onChange?.(value === NONE ? undefined : value)}
    />
  );
}
