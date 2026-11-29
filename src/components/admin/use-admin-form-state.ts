"use client";

import { useEffect, useMemo, useRef, useState } from "react";

export function useAdminFormState<T extends Record<string, string>>(
  initial: T,
  resetKey: string | number | boolean
) {
  const [values, setValues] = useState(initial);
  const [saved, setSaved] = useState(false);
  const baselineRef = useRef(initial);

  useEffect(() => {
    baselineRef.current = initial;
    setValues(initial);
    setSaved(false);
    // Reset only when the form identity changes (open/item), not on every parent render.
    // eslint-disable-next-line react-hooks/exhaustive-deps -- intentional: keyed by resetKey
  }, [resetKey]);

  const dirty = useMemo(() => {
    const baseline = baselineRef.current;
    return (Object.keys(baseline) as Array<keyof T>).some(
      (key) => (values[key] ?? "") !== (baseline[key] ?? "")
    );
  }, [values]);

  function setField<K extends keyof T>(key: K, value: string) {
    setSaved(false);
    setValues((prev) => ({ ...prev, [key]: value }));
  }

  return { values, setField, dirty, saved, setSaved };
}
