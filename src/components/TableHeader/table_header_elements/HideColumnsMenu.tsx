import { useState } from "react";
import { useTranslation } from "react-i18next";
import Button from "@mui/material/Button";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import Checkbox from "@mui/material/Checkbox";
import IconSelector from "../../IconSelector";

function HideColumnsMenu({ params }: any) {
  const { t } = useTranslation();

  const { hideColumn, columns } = params;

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
    params.setHideColumn(newState);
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
              checked={params.hideColumn[index]}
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
            {t(`tableColumns.${column.name}`)}
          </MenuItem>
        ))}
      </Menu>
    </div>
  );
}

export default HideColumnsMenu;
