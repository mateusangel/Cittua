import { Dispatch, SetStateAction, useState } from "react";
import { useTranslation } from "react-i18next";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import Skeleton from "@mui/material/Skeleton";
import IconSelector from "../IconSelector";
import TableHeaderElement, { TableHeaderItem } from "./TableHeaderElement";
import { TableColumn } from "react-data-table-component";

export interface Column {
  id?: string;
  linkedOmit?: string | null;
  searchable?: boolean;
  omit?: boolean;
  name?: string;
  action?: string;
}

type TableHeaderProps = {
  loading: boolean;
  setSearchText: any;
  columns: TableColumn<any>[];
  OptionsData: {
    tableHeader: TableHeaderItem[];
    actionOptions?: Array<any>;
  };
  type: string;
  searchUpdateFlag: any;
  searchText: any;
  hasSelectableRows: boolean;
  selectedRows: unknown;
  hideColumn: boolean[];
  setHideColumn: any;
  action?: string | null;
  setAction?: Dispatch<SetStateAction<any>>;
  openModal?: boolean;
  setOpenModal?: Dispatch<SetStateAction<boolean>>;
  handleMultiAction?: () => Promise<void>;
};

export function TableHeader(params: TableHeaderProps) {
  const { t } = useTranslation();

  const {
    loading,
    setSearchText,
    columns,
    OptionsData: { tableHeader },
  } = params;
  const [open, setOpen] = useState(false);

  const onOpen = () => {
    setOpen(!open);
  };

  const handleChange = (value: string, index: number) => {
    params.searchUpdateFlag();
    const newState = [...params.searchText];
    newState[index] = value ?? "";
    setSearchText(newState);
  };

  return (
    <Accordion expanded={open} classes={{ root: "table-header" }}>
      <AccordionSummary
        classes={{ root: "header-summary", content: "header-summary-content" }}
      >
        {tableHeader.map((element: TableHeaderItem, index: number) => {
          if (loading) {
            return (
              <Skeleton
                key={index}
                animation="wave"
                variant="rectangular"
                classes={{
                  root:
                    index === 0
                      ? "skeleton-table-rect-btn btn-secondary--margin-right-auto"
                      : "skeleton-table-rect-btn btn-primary--margin-left",
                }}
              />
            );
          } else {
            return (
              <TableHeaderElement
                {...params}
                itemProps={{ ...params }}
                key={index}
                tableHeaderItem={element}
                openSearch={onOpen}
              />
            );
          }
        })}
      </AccordionSummary>
      <AccordionDetails classes={{ root: "header-details" }}>
        {columns.map(
          (column: any, index: number) =>
            !column.omit && (
              <div
                key={index}
                className={
                  column.linkedOmit === null
                    ? "c-input-search"
                    : `c-input-search--avatar ${
                        !params.hasSelectableRows ? "table-search-width" : ""
                      }`
                }
              >
                {column.linkedOmit === null && (
                  <>
                    <IconSelector
                      svg="Search"
                      classname={
                        column.searchable
                          ? "icon--search"
                          : "icon--search input-search--hidden"
                      }
                    />
                    <input
                      value={
                        params.searchText[index] === undefined
                          ? ""
                          : params.searchText[index]
                      }
                      onChange={(event) =>
                        handleChange(event.target.value, index)
                      }
                      className={
                        column.searchable
                          ? "input-search"
                          : "input-search input-search--hidden"
                      }
                      placeholder={t(`common.table.search.${column.id}`)}
                    />
                  </>
                )}
              </div>
            )
        )}
      </AccordionDetails>
    </Accordion>
  );
}
