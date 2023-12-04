import { FormikProps } from "formik";

export type TDateRange = {
  end: string;
  start: string;
}

export type NotificationFormValues = {
  type: string;
  behavior: string;
  title: string;
  message: string;
  date_range: TDateRange;
  clients: Array<any>;
  profiles: Array<any>;
}

export type NotificationApiResponse = {
  type: {
    name: string;
    value: string;
  }
  behavior: {
    name: string;
    value: string;
  }
  title: string;
  message: string;
  start_at: string;
  end_at: string;
  tenants: Array<any>;
  profiles: Array<any>;
}

export type NotificationFormProps = {
  formProps: FormikProps<{[field: string]: unknown}>;
  itemId?: string
}

export type TFormTabs = {
  NotificationData: (props: NotificationFormProps) => React.JSX.Element,
	DispatchData: (props: NotificationFormProps) => React.JSX.Element,
}