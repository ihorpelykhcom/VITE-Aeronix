import { Textarea } from '../ui/textarea';
import { Label } from '../ui/label';
import type { TextareaHTMLAttributes } from 'react';
import { FIELD_LABEL_CLASSES } from './fieldClasses';

interface TextAreaFieldProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
}

export function TextAreaField({ label, ...textareaProps }: TextAreaFieldProps) {
  return (
    <Label className={FIELD_LABEL_CLASSES}>
      <span>{label}</span>
      <Textarea className="min-h-32 sm:min-h-36 resize-y" {...textareaProps} />
    </Label>
  );
}
