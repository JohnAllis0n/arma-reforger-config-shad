import { JSX } from "react";

export interface TextAreaInputProps
{
  parameter: string;
  id: string;
  placeholder?: string;
  change: ( v: unknown ) => void;
  name: string;
  buttons?: JSX.Element[];
}
