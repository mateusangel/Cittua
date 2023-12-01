import { SetStateAction } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router";
import { Button } from "@mui/material";
import IconSelector from "../../../components/IconSelector";

export type Props = {
  submitSuccess: boolean;
  setModalStatus: (value: SetStateAction<boolean>) => void;
  itemId?: string;
  errorType?: string;
};

function ResultModalContent({
  submitSuccess,
  setModalStatus,
  itemId,
  errorType,
}: Props) {
  const navigate = useNavigate();
  const { t } = useTranslation();

  function getModalTitle() {
    if (submitSuccess) {
      return t(`tenants.${itemId ? "edit" : "create"}.success.title`);
    }

    return t(
      `tenants.${itemId ? "edit" : "create"}.failed.${
        errorType === "tenant_name.conflict" ? errorType : "title"
      }`
    );
  }

  function getModalText() {
    if (submitSuccess) {
      return t(`tenants.${itemId ? "edit" : "create"}.success.text`);
    }

    return t(`tenants.${itemId ? "edit" : "create"}.failed.text`);
  }

  function handleModalBtn() {
    setModalStatus(false);

    if (submitSuccess) {
      return navigate("/tenants");
    }
  }

  return (
    <div className="c-modal-content c-modal-content--align-center">
      <div className="c-modal-icon">
        <IconSelector
          svg={submitSuccess ? "Check" : "Warning"}
          classname={
            submitSuccess ? "icon--success-modal" : "icon--failed-modal"
          }
        />
      </div>
      <h2 className="form-result__title">{getModalTitle()}</h2>
      <div>
        <p className="form-result__text">{getModalText()}</p>
        <Button
          className="btn-primary btn-primary--large-full-width"
          onClick={handleModalBtn}
        >
          {t("common.form.resultModalBtn")}
        </Button>
      </div>
    </div>
  );
}

export default ResultModalContent;
