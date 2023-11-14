import { FormikProps } from 'formik';

export type TDateRange = {
  end: string;
  start: string;
}

export type TenantsFormValues = {
  tenant_name: string;
  cnpj: number;
  status_tenant: number;
  tenant_email: string;
  first_name: string;
  last_name: string;
  date_range: TDateRange;
  email: string;
  location: unknown[];
}

export type TenantApiResponse = {
  tenant_name: string;
  cnpj: number;
  status_tenant: number;
  email: string;
  owner: {
    first_name: string;
    last_name: string;
    email: string;
  },
  date_start_effective: string;
  date_end_effective: string;
  location: unknown[];
}

export type TFormTabs = {
  BusinessData: (props: TenantFormProps) => React.JSX.Element
	AdminData: (props: TenantFormProps) => React.JSX.Element,
  CoverageData: (props: TenantFormProps) => React.JSX.Element
}

export type TenantFormProps = {
  formProps: FormikProps<{[field: string]: unknown}>;
  itemId?: string
}

