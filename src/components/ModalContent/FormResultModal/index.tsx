import { SetStateAction } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router";
import { Button } from "@mui/material";

import IconSelector from "../../../components/IconSelector";

export type Props = {
  submitSuccess: boolean;
  setModalStatus: (value: SetStateAction<boolean>) => void;
  itemId?: string;
  formType: string;
}

function FormResultModal(params: Props) {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { submitSuccess, setModalStatus, itemId, formType } = params;

  function getModalTitle() {
    if (submitSuccess) {
      return itemId ? t(`${formType}.edit.success.title`) : t(`${formType}.create.success.title`)
    }

    return itemId ? t(`${formType}.edit.failed.title`) : t(`${formType}.create.failed.title`)
  }

  function getModalText() {
    if (submitSuccess) {
      return itemId ? t(`${formType}.edit.success.text`) : t(`${formType}.create.success.text`)
    }

    return itemId ? t(`${formType}.edit.failed.text`) : t(`${formType}.create.failed.text`)
  }

  function handleModalBtn() {
    setModalStatus(false)

    if (submitSuccess) {
      return navigate(`/${formType}`);
    }
  }

  return (
    <div className="c-modal-content c-modal-content--align-center">
      <div className="c-modal-icon">
        <IconSelector svg={submitSuccess ? 'Check' : 'Warning'} classname={submitSuccess ? 'icon--success-modal': 'icon--failed-modal'}/>
      </div>
      <h2 className="form-result__title">
        {getModalTitle()}
      </h2>
      <div>
          <p className="form-result__text">
            {getModalText()}
          </p>
        <Button className="btn-primary btn-primary--large-full-width" onClick={handleModalBtn}>
          {t('common.form.resultModalBtn')}
        </Button>
      </div>
    </div>
  )
}

export default FormResultModal