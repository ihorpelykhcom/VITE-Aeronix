import { Input } from '../ui/input';
import { Label } from '../ui/label';
import type { InputHTMLAttributes } from 'react';
import { FIELD_LABEL_CLASSES } from './fieldClasses';

interface TextFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

export function TextField({ label, ...inputProps }: TextFieldProps) {
  return (
    <Label className={FIELD_LABEL_CLASSES}>
      <span>{label}</span>
      <Input {...inputProps} />
    </Label>
  );
}
