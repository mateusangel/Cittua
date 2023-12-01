import {
  Avatar,
  Button,
  Checkbox,
  CheckboxProps,
  Skeleton,
} from "@mui/material";
import { useTranslation } from "react-i18next";
import DataTable, { SortOrder, TableColumn } from "react-data-table-component";
import IconSelector from "../IconSelector";
import React, {
  useState,
  useRef,
  useEffect,
  useMemo,
  Dispatch,
  SetStateAction,
  ReactNode,
} from "react";
import { TableHeader } from "../TableHeader/TableHeader";
import {
  IGetTableItemsProps,
  getTableItems,
} from "../../services/dataTableApi";
import { TableHeaderItem } from "../TableHeader/TableHeaderElement";

interface Data {
  page: number;
  perPage: string | number;
  sortBy: string;
  order: string;
  searchText: string[];
  configTable: {
    columns: { id: string };
    requestUrls: string[];
  };
  requestType: number;
  tableType: string;
  signal?: AbortSignal | null;
}

interface SearchItem {
  field: string;
  value: string;
}

export type ActionResult =
  | "ConfirmationMessage"
  | "NoSelectionMessage"
  | "ActionSuccessMessage"
  | "ActionFailedMessage";

interface TableProps {
  OptionsData: {
    requestUrls: { [key: number]: string };
    type: string;
    initialOrder: string;
    initialSort: string;
    hiddenColumns: string[];
    tableHeader: TableHeaderItem[];
    hasSelectableRows: boolean;
    actionOptions?: Array<any>;
  };
  columns: TableColumn<any>[];
  tableType: string;
  itemStatusOptions?: {
    setOpenModal: Dispatch<SetStateAction<boolean>>;
    openModal: boolean;
    actionResult: ActionResult;
    setActionResult: Dispatch<SetStateAction<ActionResult>>;
    changeItemStatus: (
      action: string | null,
      selected: any[],
      tableParams: any
    ) => Promise<any>;
  };
}

interface SearchItem {
  field: string;
  value: string;
}

type CustomTableColumn = {
  name: string;
  linkedOmit: string | null;
  omit?: boolean;
  id: string;
} & TableColumn<any>;

export type PageParams = {
  page?: number;
  perPage?: string | number;
  sortBy?: string | null;
  order?: string;
  searchText?: string[];
  configTable?: {
    columns: { id: string };
    requestUrls: string[];
  };
  requestType?: string | number;
  tableType?: string;
  signal?: AbortSignal | null;
};

const CustomCheckbox = React.forwardRef<HTMLButtonElement, CheckboxProps>(
  (props, ref) => (
    <Checkbox
      {...props}
      ref={ref}
      icon={<IconSelector svg={"Checkbox"} classname="icon--table-checkbox" />}
      checkedIcon={
        <IconSelector
          svg={"CheckedCheckbox"}
          classname="icon--table-checkbox-checked"
        />
      }
      indeterminateIcon={<IconSelector svg={"CheckboxIndeterminate"} />}
    />
  )
);

export function Table(props: TableProps) {
  const {
    OptionsData: {
      type,
      initialOrder,
      initialSort,
      hiddenColumns,
      hasSelectableRows,
    },
    columns: column,
    itemStatusOptions,
  } = props;
  const { t } = useTranslation();
  const [loading, setLoading] = useState(true);
  const [tableData, setTableData] = useState([]);
  const [tableParams, setTableParams] = useState({
    page: 1,
    perPage: 10,
    sortBy: initialSort,
    order: initialOrder,
  });
  const [totalRows, setTotalRows] = useState(0);
  const [searchText, setSearchText] = useState<string[]>([]);
  const [action, setAction] = useState<string | null>(null);
  const [updatedSearch, setUpdatedSearch] = useState(0);
  const [reloadTable, setReloadTable] = useState(0);
  const [tableError, setTableError] = useState(false);
  const [selectedRows, setSelectedRows] = useState<any[]>([]);
  const [clearRows, setClearRows] = useState(false);
  const previousController = useRef<HTMLFormElement>(null);
  const requestAborted = useRef(false);
  const isMounted = useRef(true);
  const [hideColumn, setHideColumn] = useState(
    column.map((column: any) => hiddenColumns.includes(column.id))
  );
  // Assigning the state hideColumn to each 'omit' key from each column object//
  const initialColumns = [...column] as CustomTableColumn[];
  initialColumns.forEach((column: CustomTableColumn, index) => {
    const linkedIndex =
      column.linkedOmit !== null
        ? initialColumns.findIndex(
            (element) => element.id === column.linkedOmit
          )
        : index;
    column.omit = hideColumn[linkedIndex];
  });

  const columns = useMemo(() => [...initialColumns], [hideColumn]);

  // Function to get all the arguments to be sent on a table request (get, edit, delete, search)//
  const getRequestParams = (data: Data) => {
    const search: SearchItem[] = [];
    const ativoRegex = /^(ativo|a(t|ti|tiv|vo)?)$/i;
    const inativoRegex =
      /^(inativo|i|in|ina|na|inat|inati|inativ|inativo(in|na|nat|nati|nativo)?)$/i;

    searchText.forEach((text: string, index: number) => {
      if (text) {
        let field = "";
        switch (columns[index].name) {
          case "Nome":
            field = columns[index].id;
            break;
          case "Status":
            if (ativoRegex.test(text.toLowerCase())) {
              field = columns[index].id;
              text = "true";
            } else if (inativoRegex.test(text.toLowerCase())) {
              field = columns[index].id;
              text = "false";
            }
            break;
          default:
            field = columns[index].id;
            break;
        }
        search.push({
          field: field,
          value: text,
        });
      }
    });

    const requestParams: IGetTableItemsProps = {
      options: {
        page: data.page,
        perPage: data.perPage,
        sortBy: data.sortBy,
        order: data.order,
        search: searchText.every((value: string) => value === "") ? [] : search,
      },

      requestUrl: props.OptionsData.requestUrls[data.requestType],
      ...(data.signal && { signal: data.signal }),
    };

    return requestParams;
  };

  // Change flag to show there was a change on the search input//
  const searchUpdateFlag = () => {
    setUpdatedSearch(updatedSearch + 1);
  };

  //Change flag to show there was a request to reload the table//
  const handleReloadTable = () => {
    setReloadTable(reloadTable + 1);
  };

  // Save the values of the selected rows for use//
  const handleSelectedRows = (selected: {
    allSelected: boolean;
    selectedCount: number;
    selectedRows: any[];
  }) => {
    setSelectedRows(selected.selectedRows);
  };

  const handleSort = async (
    column: TableColumn<any>,
    sortDirection: SortOrder
  ) => {
    setLoading(true);

    const pageParams: PageParams = {
      ...tableParams,
      requestType: "get",
      order: sortDirection,
      sortBy:
        typeof column === "object" && column.id ? String(column.id) : null,
    };

    try {
      if (pageParams.sortBy !== null) {
        const response = await getTableItems(
          getRequestParams(pageParams as Data)
        );

        if ((response && response.success) || response) {
          setTableData(response.data);
          setTableParams({
            ...tableParams,
            order: sortDirection,
            sortBy: String(column.id),
          });
        } else {
          setTableError(true);
          setTableData([]);
        }
      } else {
        setTableError(true);
        setTableData([]);
      }

      setLoading(false);
    } catch (error) {
      setTableError(true);
      setTableData([]);
      setLoading(false);
    }
  };

  const handlePageChange = async (page: number) => {
    if (!isMounted.current) return;

    setLoading(true);

    const pageParams: PageParams = {
      ...tableParams,
      requestType: "get",
      page: page,
    };

    try {
      const response = await getTableItems(
        getRequestParams(pageParams as Data)
      );

      if (response && response.success) {
        setTableData(response.data);
        setTableParams({
          ...tableParams,
          page: page,
        });
      } else {
        setTableError(true);
        setTableData([]);
      }
      setLoading(false);
    } catch (error) {
      setTableError(true);
      setTableData([]);
      setLoading(false);
    }
  };

  const handleRowsPerPageChange = async (newPerPage: number) => {
    if (!isMounted.current) return;

    setLoading(true);

    const pageParams: PageParams = {
      ...tableParams,
      requestType: "get",
      perPage: newPerPage,
    };

    try {
      const response = await getTableItems(
        getRequestParams(pageParams as Data)
      );

      if (response && response.success) {
        setTableData(response.data);
        setTableParams({
          ...tableParams,
          perPage: newPerPage,
        });
      } else {
        setTableError(true);
        setTableData([]);
      }
      setLoading(false);
    } catch (error) {
      setTableError(true);
      setTableData([]);
      setLoading(false);
    }
  };

  const handleMultiAction = async () => {
    setLoading(true);
    setClearRows(!clearRows);
    setSelectedRows([]);

    if (itemStatusOptions) {
      const changeStatusResponse = await itemStatusOptions.changeItemStatus(
        action,
        selectedRows,
        tableParams
      );

      if (changeStatusResponse?.success) {
        const pageParams: PageParams = {
          ...tableParams,
          requestType: "get",
        };
        const response = await getTableItems(
          getRequestParams(pageParams as Data)
        );

        if (response?.success) {
          setTotalRows(response.page_info.total);
          setTableData(response.data);
          setLoading(false);
          return;
        }
        setTableError(true);
        setTableData([]);
      }

      setLoading(false);
    }
  };

  // Get initial table data//
  const fetchData = async (page: number) => {
    if (!isMounted.current) return;
    try {
      const pageParams: PageParams = {
        ...tableParams,
        requestType: "get",
        page: page,
      };
      const response = await getTableItems(
        getRequestParams(pageParams as Data)
      );

      if ((response && response.success) || response) {
        setTableData(response.data);
      } else {
        setTableError(true);
        setTableData([]);
      }

      setTableParams({
        ...tableParams,
        page: page,
      });

      setTotalRows(response.page_info.total);
    } catch (error) {
      setTableError(true);
      setTableData([]);
      setLoading(false);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchData(tableParams.page);
  }, [reloadTable, itemStatusOptions?.actionResult]);

  // Update table data on each search input change//
  useEffect(() => {
    const fetchDataSearch = async () => {
      if (previousController.current) {
        previousController.current.abort();
        requestAborted.current = true;
      }

      try {
        const controller = new AbortController();
        const signal: AbortSignal = controller.signal;
        const pageParams: PageParams = {
          ...tableParams,
          page: 1,
          requestType: "get",
          signal: signal,
        };

        const response = await getTableItems(
          getRequestParams(pageParams as Data)
        );
        if (response && response.success) {
          setTableData(response.data);
          requestAborted.current = false;
        } else {
          if (!requestAborted.current) {
            setTableError(true);
          }
          setTableData((prevTableData) => prevTableData || []);
        }

        if (!requestAborted.current) {
          setTableParams({
            ...tableParams,
            page: 1,
          });
          setTotalRows(response.page_info.total);
        }
      } catch (error) {
        setTableError(true);
        setTableData([]);
      }
    };

    fetchDataSearch();
  }, [updatedSearch]);

  useEffect(() => {
    isMounted.current = true;

    return () => {
      isMounted.current = false;
    };
  }, []);

  function getNoData() {
    if (tableError) {
      return (
        <div className="c-error-page theme--light">
          <div className="error-page-content">
            <Avatar classes={{ root: "error-page__icon-wrapper" }}>
              <IconSelector svg="Warning" classname="icon--warning-big" />
            </Avatar>
            <h1 className="error-page-title">
              {t(`${props.tableType}.table.error.title`)}
            </h1>
            <p className="error-page-text">
              {t(`${props.tableType}.table.error.text`)}
            </p>
            <div className="c-controlBtns">
              <Button
                className="btn-primary btn-primary--large"
                onClick={handleReloadTable}
              >
                {t(`${props.tableType}.table.error.btnText`)}
              </Button>
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="c-error-page theme--light">
        <div className="error-page-content">
          <Avatar classes={{ root: "error-page__icon-wrapper" }}>
            <IconSelector svg="Warning" classname="icon--warning-big" />
          </Avatar>
          <h1 className="error-page-title">
            {t(`${props.tableType}.table.noData.title`)}
          </h1>
        </div>
      </div>
    );
  }

  return (
    <DataTable
      columns={columns}
      data={tableData}
      progressPending={loading}
      progressComponent={
        <div className="c-table-loading">
          {[...Array(10)].map((_element: any, index: number) => (
            <Skeleton
              key={index}
              animation="wave"
              variant="rectangular"
              classes={{ root: "skeleton-table-line" }}
            />
          ))}
          <div className="c-skeleton-table-pagination">
            <Skeleton
              animation="wave"
              classes={{ root: "skeleton-table-circle-btn" }}
            />
            <Skeleton
              animation="wave"
              classes={{ root: "skeleton-table-circle-btn" }}
            />
            <Skeleton
              animation="wave"
              classes={{ root: "skeleton-table-circle-btn" }}
            />
            <Skeleton
              animation="wave"
              classes={{ root: "skeleton-table-circle-btn" }}
            />
          </div>
        </div>
      }
      responsive
      paginationTotalRows={totalRows}
      pagination
      paginationServer
      paginationRowsPerPageOptions={[10, 15, 20, 25, 30]}
      paginationIconNext={<IconSelector svg="ChevronRight" />}
      paginationIconPrevious={<IconSelector svg="ChevronLeft" />}
      paginationIconFirstPage={<IconSelector svg="BackToFirst" />}
      paginationIconLastPage={<IconSelector svg="ForwardToLast" />}
      sortIcon={<IconSelector svg="ArrowDown" classname="icon--table-sort" />}
      paginationComponentOptions={{
        rangeSeparatorText: t("common.table.rangeSeparatorText"),
        noRowsPerPage: true,
        selectAllRowsItem: false,
        selectAllRowsItemText: "All",
      }}
      onChangePage={handlePageChange}
      onChangeRowsPerPage={handleRowsPerPageChange}
      onSelectedRowsChange={handleSelectedRows}
      subHeaderComponent={
        <TableHeader
          type={type}
          hideColumn={hideColumn}
          setHideColumn={setHideColumn}
          searchText={searchText}
          setSearchText={setSearchText}
          searchUpdateFlag={searchUpdateFlag}
          loading={loading}
          hasSelectableRows={hasSelectableRows}
          selectedRows={selectedRows}
          action={action}
          setAction={setAction}
          handleMultiAction={handleMultiAction}
          {...props}
        />
      }
      selectableRows={hasSelectableRows}
      selectableRowsHighlight
      selectableRowsComponent={CustomCheckbox as unknown as ReactNode}
      selectableRowsComponentProps={{
        indeterminate: (isIndeterminate: any) => isIndeterminate,
      }}
      clearSelectedRows={clearRows}
      sortServer
      onSort={handleSort}
      noHeader
      subHeader
      noDataComponent={getNoData()}
    />
  );
}
