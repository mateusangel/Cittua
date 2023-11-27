import { FormikProps } from 'formik';
import { TableColumn } from 'react-data-table-component';

export type UsersFormValues = {
  first_name: string;
  last_name: string;
  email: string;
  social_name:string;
  cpf:string;
  profile_ids:string[];
  tenants:string[];
  birth_date:string;
  list: Array<any>;
  photo: string;
}

export type UsersApiResponse = {
  first_name: string;
  last_name: string;
  email: string;
  social_name:string;
  cpf:string;
  birth_date:string;
  photo:string;
  profile_ids:string[];
  tenants:string[];
  list: Array<any>;
}

export type TableDataUsers = {
  tenants: {
    label: string;
    value: string | number;
  }
  profile_ids: Array<any>;
};

export type TFormTabs = {
  PersonalData: (props: UserFormProps) => React.JSX.Element
	AccountData: (props: UserFormProps) => React.JSX.Element,
  TenantsData: (props: UserFormProps) => React.JSX.Element
}

export type UserFormProps = {
  formProps: FormikProps<{[field: string]: unknown}>;
  itemId?: string
}

export type TableUsersProps = {
  columns: TableColumn<TableDataUsers>[];
  tenants: TableDataUsers[]; 
};