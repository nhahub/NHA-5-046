import { useState } from 'react';

const allTouched = (values) => Object.fromEntries(Object.keys(values).map((name) => [name, true]));

export function useForm({ initialValues, validate }) {
  const [values, setValues] = useState(initialValues);
  const [touched, setTouched] = useState({});
  const errors = validate(values);

  const setValue = (name, value) => setValues((current) => ({ ...current, [name]: value }));

  const reset = (nextValues = initialValues) => {
    setValues(nextValues);
    setTouched({});
  };

  const handleSubmit = (onValid) => (event) => {
    event.preventDefault();
    const firstWrong = Object.keys(values).find((name) => errors[name]);
    if (!firstWrong) {
      onValid(values);
      return;
    }
    setTouched(allTouched(values));
    event.currentTarget.elements[firstWrong]?.focus();
  };

  return {
    values,
    setValue,
    reset,
    handleSubmit,
    errorOf: (name) => (touched[name] ? errors[name] : undefined),
    field: (name) => ({
      name,
      value: values[name],
      onChange: (event) => setValue(name, event.target.value),
      onBlur: () => setTouched((current) => ({ ...current, [name]: true })),
    }),
  };
}
