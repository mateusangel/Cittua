import { FormikProps } from "formik"

export type TInputMask = {
  format: string;
  placeholder: string[];
  unformatValue: boolean;
}

export type TOption = {
  [key: string]: unknown;
}

export type BasicInputParams = {
  id: string;
  formType: string;
  isRequired: boolean;
  formProps: FormikProps<any>;
  isEditDisabled?: boolean;
  isEditing?: boolean;
}

export type NumericOrTextInput = {
  maskOptions?: TInputMask;
  maxLengthValue?: number;
  isCounterVisible?: boolean;
  option?:string
} & BasicInputParams