import DataTable from "react-data-table-component";
import { useTranslation } from "react-i18next";

export function DataTableTenant(props:any){
  const { columns,tenants } = props;
  const { t } = useTranslation();

  return(
    <DataTable  
      responsive 
      columns={columns} 
      data={tenants}
      noDataComponent={t('users.formTable.noDataText')}
    />
  )
}