import { useState } from "react";
import { useTranslation } from "react-i18next";
import Button from "@mui/material/Button";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import Checkbox from "@mui/material/Checkbox";
import IconSelector from "../../IconSelector";

export type HideColumnsMenuProps = {
  hideColumn: any[];
  columns: any[];
  setHideColumn: (state: any) => void;
  type: string;
};

function HideColumnsMenu({
  hideColumn = [],
  columns,
  setHideColumn,
  type,
}: HideColumnsMenuProps) {
  const { t } = useTranslation();

  const [menuRef, setMenuRef] = useState(null);

  const onOpenMenu = (event: any) => {
    setMenuRef(event.currentTarget);
  };

  const onCloseMenu = () => {
    setMenuRef(null);
  };

  const onHideColumn = (index: any) => {
    const newState = [...hideColumn];
    newState[index] = !hideColumn[index];
    setHideColumn(newState);
  };

  return (
    <div className="btn-secondary--margin-left">
      <Button
        onClick={onOpenMenu}
        classes={{ root: "btn-secondary btn-secondary--medium" }}
      >
        {t(`actionbutton.hideColumns`)}
      </Button>
      <Menu
        anchorEl={menuRef}
        open={Boolean(menuRef)}
        onClose={onCloseMenu}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        transformOrigin={{ vertical: "top", horizontal: "right" }}
        classes={{ paper: "menu", root: `theme--light` }}
        disableScrollLock={true}
      >
        {columns.map((column: any, index: any) => (
          <MenuItem
            key={index}
            classes={{
              root:
                column.linkedOmit === null ? "menu-item" : "menu-item--hidden",
            }}
            onClick={() => onHideColumn(index)}
          >
            <Checkbox
              checked={hideColumn[index]}
              icon={
                <IconSelector
                  svg={"Checkbox"}
                  classname={"icon--table-checkbox"}
                />
              }
              checkedIcon={
                <IconSelector
                  svg={"CheckedCheckbox"}
                  classname={"icon--table-checkbox-checked"}
                />
              }
            />
            {t(`${type}.tableColumnList.${column.id}`)}
          </MenuItem>
        ))}
      </Menu>
    </div>
  );
}

export default HideColumnsMenu;
