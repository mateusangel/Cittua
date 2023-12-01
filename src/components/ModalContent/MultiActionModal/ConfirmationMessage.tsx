import { Button } from "@mui/material";
import { useTranslation } from "react-i18next";

import IconSelector from "../../IconSelector";
import { Props } from ".";


function ConfirmationMessage(props: Props) {
  const { t } = useTranslation();
  const { type, setOpenModal, setActionResult, action, handleMultiAction } = props;

  const handleCancelBtn = () => {
    setOpenModal(false);
    setActionResult('ConfirmationMessage');
  }

  return (
    <div className="c-modal-content c-modal-content--align-center">
      <div className="c-modal-icon">
        <IconSelector svg={'Megaphone'} classname={'icon--success-modal'}/>
      </div>
      <h2 className="form-result__title">
        {t(`${type}.${action}.confirm.title`)}
      </h2>
      <div>
        <p className="form-result__text">
          {t(`${type}.${action}.confirm.text`)}
        </p>
        <div>
          <Button className="btn-primary btn-primary--large-full-width" onClick={handleMultiAction}>
            {t(`${type}.${action}.confirm.confirmBtn`)}
          </Button>
          <Button className="btn-secondary btn-secondary--large-full-width btn-secondary--margin-top-2" onClick={handleCancelBtn}>
            {t(`${type}.${action}.confirm.cancelBtn`)}
          </Button>
        </div>
      </div>
    </div>
  )
}

export default ConfirmationMessage