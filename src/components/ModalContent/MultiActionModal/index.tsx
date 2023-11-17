import { Dispatch, SetStateAction } from "react";

import { ActionResult } from "../../Table/Table";
import ConfirmationMessage from "./ConfirmationMessage";
import NoSelectionMessage from "./NoSelectionMessage";
import ActionSuccessMessage from "./ActionSuccessMessage";
import ActionFailedMessage from "./ActionFailedMessage";

export type Props = {
  actionResult: ActionResult;
  setActionResult: Dispatch<SetStateAction<ActionResult>>;
  type: string;
  setOpenModal: Dispatch<SetStateAction<boolean>>;
  handleMultiAction: () => Promise<any>;
  action: string;
}

type ModalMessages = {
  ConfirmationMessage: (props: Props) => React.JSX.Element;
  NoSelectionMessage: (props: Props) => React.JSX.Element;
  ActionSuccessMessage: (props: Props) => React.JSX.Element;
  ActionFailedMessage: (props: Props) => React.JSX.Element;
}

function MultiActionModal(props: Props) {

  function ModalMessage(params: Props) {
    const Messages: ModalMessages = {
      ConfirmationMessage,
      NoSelectionMessage,
      ActionSuccessMessage,
      ActionFailedMessage,
    }

    const Message = Messages[props.actionResult as keyof ModalMessages]

    return Message !== undefined ? <Message {...params}/> : null
  }

  return (
    <ModalMessage {...props}/>
  )
}

export default MultiActionModal