import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import Header from "../../components/Header";
import { ActionResult, Table } from "../../components/Table/Table";
import i18n from "../../utils/i18n";
import { StatusButton } from "../../components/Table/status/StatusButton";
import { TableHeaderItem } from "../../components/TableHeader/TableHeaderElement";
import { NotificationsTableItemStatus } from "../../services/dataTableApi";
import dayjs from "dayjs";
import { EditButton } from "../../components/Edit/EditButton";

type ActionOption = {
  id: string;
  name: string;
  icon: string;
};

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
  actionOptions: Array<ActionOption>;
};

type TableData = {
  photo: string;
  name: string;
  tenants: string;
  email: string;
  date_create: string;
  status: boolean;
  start_at: string;
  notifications_list: string[];
  end_at: string;
  profiles: string;
  deleted: boolean;
  id:number;
  type: {
    id: string;
    value: string;
  };
  behavior: {
    id: string;
    value: string;
  };
  Detalhes: string;
};

type TextStatusType = {
  active: string;
  inactive: string;
};

const textStatus: TextStatusType = {
  active: i18n.t("common.activeStatus"),
  inactive: i18n.t("common.inactiveStatus"),
};

const tableColumns = [
  {
    id: "type",
    name: i18n.t("notifications.tableColumns.Tipo"),
    selector: (data: TableData) => data.type.value,
    sortable: true,
    searchable: false,
    linkedOmit: null,
  },
  {
    id: "tenants",
    name: i18n.t("notifications.tableColumns.tenants"),
    selector: (data: TableData) => data.tenants,
    sortable: true,
    searchable: true,
    linkedOmit: null,
  },
  {
    id: "profiles",
    name: i18n.t("notifications.tableColumns.profiles"),
    selector: (data: TableData) => data.profiles,
    sortable: true,
    searchable: true,
    linkedOmit: null,
  },
  {
    id: "start_at",
    name: i18n.t("notifications.tableColumns.start_at"),
    cell: (data: TableData) =>
      data.start_at && data.end_at
        ? `${dayjs(data.start_at).format("DD/MM/YYYY")}-${dayjs(
            data.end_at
          ).format("DD/MM/YYYY")}`
        : `${dayjs(data.start_at).format("DD/MM/YYYY")}`,
    sortable: false,
    searchable: false,
    linkedOmit: null,
  },
  {
    id: "behavior",
    name: i18n.t("notifications.tableColumns.behavior"),
    selector: (data: TableData) => data.behavior.value,
    sortable: false,
    searchable: false,
    linkedOmit: null,
  },
  {
    id: "deleted",
    name: i18n.t("notifications.tableColumns.deleted"),
    cell: (data: TableData) => (
      <StatusButton isActive={data.deleted} textStatus={textStatus} />
    ),
    sortable: false,
    searchable: false,
    linkedOmit: null,
  },
  {
    id: "Editar",
    name: "Editar",
    cell: (row: TableData) => <EditButton tableType={'notifications'} id={row.id} />,
    sortable: false,
    searchable: false,
  },
  // Temporariamente ocultado. Aguardando o serviço.
  // {
  //   id: "Detalhes",
  //   name: i18n.t("notifications.tableColumns.Detalhes"),
  //   cell: () => <Seedetails />,
  //   sortable: false,
  //   searchable: false,
  //   linkedOmit: null,
  // },
];

const tableConfig: TableOptions = {
  hiddenColumns: [],
  type: "notifications",
  tableHeader: ["multiAction", "hideColumns", "searchTable", "newTableItem"],
  initialSort: "behavior",
  initialOrder: "asc",
  hasSelectableRows: true,
  actionOptions: [
    {
      id: "activate",
      name: "Ativar status",
      icon: "CheckCircle",
    },
    {
      id: "deactivate",
      name: "Desativar status",
      icon: "CloseCircle",
    },
  ],
  requestUrls: {
    get: "api/notifications",
    delete: "",
    updateStatus: "",
  },
};

function Notifications() {
  const { t } = useTranslation();
  const [openConfirmModal, setOpenConfirmModal] = useState(false);
  const [actionResult, setActionResult] = useState<ActionResult>(
    "ConfirmationMessage"
  );

  useEffect(() => {
    document.title = t("notifications.pageTitle");
  });

  const changeItemStatus = async (action: string | null, selected: any[]) => {
    let actionResponse = null;

    if (selected.length === 0) {
      setActionResult("NoSelectionMessage");
      setOpenConfirmModal(true);
      return;
    }

    const selectedIDs: any[] = [];
    const deactivatedIDs: any[] = [];

    let activatetBody: any;
    let deactivateBody: any;

    selected.forEach((item) => {
      selectedIDs.push(item.id);
      activatetBody = {
        ids: selectedIDs,
      };

      deactivatedIDs.push(item.id);
      deactivateBody = {
        isverb: true,
      };
    });

    switch (action) {
      case "activate":
        actionResponse = await NotificationsTableItemStatus({
          requestUrl: `api/notifications/active`,
          body: activatetBody,
        });

        break;

      case "deactivate":
        actionResponse = await NotificationsTableItemStatus({
          requestUrl: `api/notifications/${deactivatedIDs}`,
          body: deactivateBody,
        });

        break;
    }

    if (actionResponse) {
      setActionResult("ActionSuccessMessage");
      setOpenConfirmModal(true);
    } else {
      setActionResult("ActionFailedMessage");
      setOpenConfirmModal(true);
    }

    return actionResponse;
  };

  return (
    <>
      <Header>
        <h1 className="page-title">{t("notifications.pageTitle")}</h1>
      </Header>
      <div className="c-main-content c-main-content--table">
        <Table
          columns={tableColumns}
          OptionsData={tableConfig}
          tableType="notifications"
          itemStatusOptions={{
            changeItemStatus,
            setOpenModal: setOpenConfirmModal,
            openModal: openConfirmModal,
            actionResult: actionResult,
            setActionResult,
          }}
        />
      </div>
    </>
  );
}

export default Notifications;