import { Button } from "@mui/material";
import { useTranslation } from "react-i18next";
import IconSelector from "../../IconSelector";
import { Props } from ".";

function ActionSuccessMessage(props: Props) {
  const { t } = useTranslation();
  const { type, setOpenModal, setActionResult, action } = props;

  const handleCancelBtn = () => {
    setOpenModal(false);
    setActionResult('ConfirmationMessage');
  }

  return (
    <div className="c-modal-content c-modal-content--align-center">
      <div className="c-modal-icon">
        <IconSelector svg={'Check'} classname={'icon--success-modal'}/>
      </div>
      <h2 className="form-result__title">
        {t(`${type}.${action}.actionSuccess.title`)}
      </h2>
      <div>
        <p className="form-result__text">
          {t(`${type}.${action}.actionSuccess.text`)}
        </p>
        <div>
          <Button className="btn-primary btn-primary--large-full-width" onClick={handleCancelBtn}>
            {t(`${type}.${action}.actionSuccess.btn`)}
          </Button>
        </div>
      </div>
    </div>
  )
}

export default ActionSuccessMessage