import ExportTableMenu, { ExportTableMenuProps } from "./table_header_elements/ExportTableMenu";
import HideColumnsMenu, { HideColumnsMenuProps } from "./table_header_elements/HideColumnsMenu";
import NewTableItemBtn, { NewTableItemBtnProps } from "./table_header_elements/NewTableItemBtn";
import SearchTableBtn, { SearchTableBtnProps } from "./table_header_elements/SearchTableBtn";
import MultiActionMenu, { MultiActionMenuProps } from "./table_header_elements/MultiActionMenu";

export type TableHeaderItem =
  | "exportTable"
  | "searchTable"
  | "newTableItem"
  | "hideColumns" 
  | "multiAction";

type TableHeaderElementProps = {
  tableHeaderItem: TableHeaderItem;
  itemProps:
    | ExportTableMenuProps
    | HideColumnsMenuProps
    | NewTableItemBtnProps
    | SearchTableBtnProps
    | MultiActionMenuProps;
  openSearch?: () => void;
};

function TableHeaderElement(params: TableHeaderElementProps) {
  const { tableHeaderItem } = params;

  const componentToRender = {
    exportTable: (
      <ExportTableMenu {...(params.itemProps as ExportTableMenuProps)} />
    ),
    searchTable: (
      (params.openSearch &&<SearchTableBtn
        {...(params.itemProps as SearchTableBtnProps)}
        openSearch={params.openSearch}
      />)
    ),
    newTableItem: (
      <NewTableItemBtn {...(params.itemProps as NewTableItemBtnProps)} />
    ),
    hideColumns: (
      <HideColumnsMenu {...(params.itemProps as HideColumnsMenuProps)} />
    ),
    multiAction: (
      <MultiActionMenu {...(params.itemProps as MultiActionMenuProps)}/>
    )
  };

  return componentToRender[tableHeaderItem];
}

export default TableHeaderElement;
