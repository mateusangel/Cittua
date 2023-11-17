import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import Avatar from '@mui/material/Avatar';

import { ActionResult, Table } from '../../components/Table/Table';
import { TableHeaderItem } from "../../components/TableHeader/TableHeaderElement";
import { EditButton } from '../../components/Edit/EditButton';
import { changeTableItemStatus } from '../../services/dataTableApi';
import Header from "../../components/Header"
import IconSelector from '../../components/IconSelector';
import i18n from '../../utils/i18n';
import { StatusButton } from '../../components/Table/status/StatusButton';

type ActionOption = {
  id: string;
  name: string;
  icon: string;
}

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

type TenantInfo = {
  id: string;
  name: string;
}

type TableData = {
  photo: string;
  name: string;
  tenants: Array<TenantInfo>;
  email: string;
  date_create: string;
  status: boolean;
  user_id: string;
}

type TextStatusType = {
  active: string;
  inactive: string;
}

const textStatus: TextStatusType = {
  active: i18n.t('common.activeStatus'),
  inactive: i18n.t('common.inactiveStatus')
}

const tableColumns = [
  {
    id: 'photo',
    cell: (data: TableData) => (
      <Avatar className='icon--table-avatar' src={data.photo}><IconSelector svg='User' classname='icon--table-avatar'/></Avatar>
    ),
    sortable: false,
    searchable: false,
    width: '6.3rem',
    linkedOmit: 'name',
  },
  {
    id: 'name',
    name: i18n.t('users.tableColumns.name'),
    selector: (data: TableData) => data.name,
    sortable: true,
    searchable: true,
    linkedOmit: null,
  },
  {
    id: 'tenants',
    name: i18n.t('users.tableColumns.tenants'),
    selector: (data: TableData) => data.tenants.map(tenant => tenant.name).join(', '),
    sortable: false,
    searchable: false,
    linkedOmit: null,
    wrap: true,
  },
  {
    id: 'email',
    name: i18n.t('users.tableColumns.email'),
    selector: (data: TableData) => data.email,
    sortable: true,
    searchable: true,
    linkedOmit: null,
  },
  {
    id: 'date_create',
    name: i18n.t('users.tableColumns.date_create'),
    selector: (data: TableData) =>data.date_create.split(" ")[0],
    sortable: true,
    searchable: false,
    linkedOmit: null,
  },
  {
    id: 'status',
    name: i18n.t('users.tableColumns.status'),
    cell: (data: TableData) => <StatusButton isActive={data.status} textStatus={textStatus}/>,
    sortable: true,
    searchable: false,
    linkedOmit: null
  },
  {
    id: 'edit',
    name: i18n.t('users.tableColumns.edit'),
    cell: (data: TableData) => <EditButton tableType={'users'} id={data.user_id}/>
  }
]

const tableConfig: TableOptions = {
  hiddenColumns: [],
  type: 'users',
  tableHeader: ["multiAction", "hideColumns", "searchTable", "newTableItem"],
  initialSort: 'name',
  initialOrder: 'asc',
  hasSelectableRows: true,
  actionOptions: [
    {
      id: 'activate',
      name: 'Ativar status',
      icon: 'CheckCircle'
    },
    {
      id: 'deactivate',
      name: 'Desativar status',
      icon: 'CloseCircle',
    }
  ],
  requestUrls: {
    get: 'api/adm/users',
    delete: '',
    updateStatus: 'api/cittua/users/activate',
  }
}

function Users() {
  const { t } = useTranslation();
  const [openConfirmModal, setOpenConfirmModal] = useState(false);
  const [actionResult, setActionResult] = useState<ActionResult>('ConfirmationMessage');

  useEffect(() => {
    document.title = t('users.pageTitle');
  })

  const changeItemStatus = async (action: string | null, selected: any[]) => {
    let actionResponse = null;

    if (selected.length === 0) {
      setActionResult('NoSelectionMessage')
      setOpenConfirmModal(true)
      return
    }

    const selectedIDs: any[] = []

    selected.forEach(item => {
      selectedIDs.push(item.user_id)
    })

    switch (action) {
      case 'activate': 
      actionResponse = await changeTableItemStatus({
        requestUrl: 'api/cittua/users/activate',
        body: { activate: true, users_list: selectedIDs}
      })
      break;

      case 'deactivate':
        actionResponse = await changeTableItemStatus({
          requestUrl: 'api/cittua/users/activate',
          body: { activate: false, users_list: selectedIDs}
        })
    }

    if (actionResponse?.success) {
      setActionResult('ActionSuccessMessage')
      setOpenConfirmModal(true)
      return actionResponse
    }
  
    setActionResult('ActionFailedMessage')
    setOpenConfirmModal(true)
    return actionResponse

  }

  return (
    <>
      <Header>
        <h1 className="page-title">{t('users.pageTitle')}</h1>
      </Header>
      <div className="c-main-content c-main-content--table">
        <Table
          columns={tableColumns}
          OptionsData={tableConfig}
          tableType='users'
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
  )
}

export default Users