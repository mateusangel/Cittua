import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { StatusButton } from "../../components/Table/status/StatusButton";
import { EditButton } from "../../components/Edit/EditButton";
import { Table } from "../../components/Table/Table";
import Header from "../../components/Header";
import { TableHeaderItem } from "../../components/TableHeader/TableHeaderElement";

type TableOptions = {
  hiddenColumns: string[];
  type: string;
  tableHeader: TableHeaderItem[];
  initialSort: string;
  initialOrder: string;
  hasSelectableRows: boolean;
  requestUrls: {
    get: string;
    delete: string;
    updateStatus: string;
  };
};

type TableData = {
  tenant_id?: string;
  tenant_name: string;
  cnpj: string;
  email: string;
  dt_register: string;
  date_update: string;
  Editar: number;
  status_tenant: boolean;
  linkedOmit: string | null;
  date_create: string;
  date_end_effective: string;
  date_start_effective: string;
};

const textStatus = { ativo: "Ativo", inativo: "Inativo" };

const tableColumns = [
  {
    id: "tenant_name",
    name: "Nome",
    selector: (data: TableData) => data.tenant_name,
    sortable: true,
    searchable: true,
    linkedOmit: null,
  },
  {
    id: "email",
    name: "E-mail",
    selector: (data: TableData) => data.email,
    sortable: true,
    searchable: false,
    linkedOmit: null,
  },
  {
    id: "cnpj",
    name: "cnpj",
    selector: (data: TableData) => data.cnpj,
    sortable: true,
    searchable: false,
    linkedOmit: null,
  },
  {
    id: "date_create",
    name: "Cadastro",
    selector: (data: TableData) => data.date_create?.split(" ")[0],
    sortable: true,
    searchable: false,
    linkedOmit: null,
  },
  {
    id: "date_update",
    name: "Atualização",
    selector: (data: TableData) => data.date_update?.split(" ")[0],
    sortable: true,
    searchable: false,
    linkedOmit: null,
  },
  {
    id: "date_start_effective",
    name: "Vigência",
    cell: (data: TableData) =>
      data.date_start_effective && data.date_end_effective
        ? `${data.date_start_effective.split(" ")[0]}-${
            data.date_end_effective.split(" ")[0]
          }`
        : "",
    sortable: true,
    searchable: false,
    linkedOmit: null,
  },
  {
    id: "status_tenant",
    name: "Status",
    cell: (data: TableData) => (
      <StatusButton isActive={data.status_tenant} textStatus={textStatus} />
    ),
    sortable: false,
    searchable: true,
    linkedOmit: null,
  },
  {
    id: "Editar",
    name: "Editar",
    cell: (row: TableData) => <EditButton tableType={'tenants'} id={row.tenant_id}/>,
    sortable: false,
    searchable: false,
    linkedOmit: null,
  },
];

export const tableConfig: TableOptions = {
  hiddenColumns: [],
  type: "tenant",
  tableHeader: ["hideColumns", "searchTable", "newTableItem"],
  initialSort: "date_create",
  initialOrder: "desc",
  hasSelectableRows: true,
  requestUrls: {
    get: "api/adm/tenants",
    delete: "",
    updateStatus: "",
  },
};

function Tenants() {
  const { t } = useTranslation();

  useEffect(() => {
    document.title = t("tenants.pageTitle");
  });

  return (
    <>
      <Header>
        <h1 className="page-title">{t("tenants.pageTitle")}</h1>
      </Header>
      <div className="c-main-content c-main-content--table">
        <Table
          columns={tableColumns}
          OptionsData={tableConfig}
          tableType="tenant"
        />
      </div>
    </>
  );
}

export default Tenants;
