import { Button } from "@mui/material";
import { useTranslation } from "react-i18next";

import IconSelector from "../../IconSelector";
import { Props } from ".";

function ActionFailedMessage(props: Props) {
  const { t } = useTranslation();
  const { type, setOpenModal, setActionResult, action } = props;

  const handleCancelBtn = () => {
    setOpenModal(false);
    setActionResult('ConfirmationMessage');
  }

  return (
    <div className="c-modal-content c-modal-content--align-center">
      <div className="c-modal-icon">
        <IconSelector svg={'Warning'} classname={'icon--failed-modal'}/>
      </div>
      <h2 className="form-result__title">
        {t(`${type}.${action}.actionFailed.title`)}
      </h2>
      <div>
        <p className="form-result__text">
          {t(`${type}.${action}.actionFailed.text`)}
        </p>
        <div>
          <Button className="btn-primary btn-primary--large-full-width" onClick={handleCancelBtn}>
            {t(`${type}.${action}.actionFailed.btn`)}
          </Button>
        </div>
      </div>
    </div>
  )
}

export default ActionFailedMessage