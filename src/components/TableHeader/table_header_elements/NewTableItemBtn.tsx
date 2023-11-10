import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import Button from "@mui/material/Button";

export type NewTableItemBtnProps = {
  type: string;
  openSearch?: (open: boolean) => void;
};

function NewTableItemBtn(params: NewTableItemBtnProps) {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const onCreateNew = () => {
    navigate("create");
  };

  return (
    <Button
      onClick={onCreateNew}
      classes={{
        root: "btn-primary btn-primary--medium btn-primary--margin-left btn-primary--btn-big",
      }}
    >
      {t(`${params.type}.newItemBtn`)}
    </Button>
  );
}

export default NewTableItemBtn;
