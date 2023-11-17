import { Dispatch, SetStateAction, useState } from 'react'
import { useTranslation } from 'react-i18next';

import Button from '@mui/material/Button'
import Menu from '@mui/material/Menu'
import MenuItem from '@mui/material/MenuItem'
import IconSelector from '../../IconSelector'
import GeneralModal from '../../GeneralModal';
import MultiActionModal from '../../ModalContent/MultiActionModal';
import { ActionResult } from '../../Table/Table';

export type MultiActionMenuProps = {
  type: string;
  setAction: Dispatch<SetStateAction<any>>;
  action: string;
  handleMultiAction: () => Promise<any>;
  itemStatusOptions: {
    setOpenModal: Dispatch<SetStateAction<boolean>>;
    openModal: boolean;
    actionResult: ActionResult;
    setActionResult: Dispatch<SetStateAction<ActionResult>>;
  }
  OptionsData: {
    actionOptions: Array<any>;
  }
}

function MultiActionMenu(params: MultiActionMenuProps) {
  const { t } = useTranslation();
  const {
    type,
    action,
    setAction, 
    itemStatusOptions: { setOpenModal, openModal, actionResult, setActionResult }, 
    OptionsData: { actionOptions },
    handleMultiAction,
   } = params;
	const [menuRef, setMenuRef] = useState(null)

	const onOpenMenu = (event: any) => {
        setMenuRef(event.currentTarget)
	}

	const onCloseMenu = () => {
        setMenuRef(null)
	}
	
	const onClickMenuItem = (_event: any, option: string) => {
        setAction(option);
        setActionResult('ConfirmationMessage');
        onCloseMenu();
        setOpenModal(true);
	}
	
	return (
    <>
      <div className='btn-secondary--margin-right-auto'>
        <Button 
          onClick={onOpenMenu}
          classes={{root: 'btn-secondary btn-secondary--medium'}}
          endIcon={<IconSelector svg='ChevronDown'/>}
        >
          {t('common.table.multiActionBtn')}
        </Button>
        <Menu
          anchorEl={menuRef}
          open={Boolean(menuRef)}
          onClose={onCloseMenu}
          anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
          transformOrigin={{ vertical: "top", horizontal: "right" }}
          classes={{paper: 'menu', root: `theme--light`}}
          disableScrollLock={true}
        >
          {actionOptions.map((option, index) => (
            <MenuItem key={index} onClick={(event) => onClickMenuItem(event,option.id)} classes={{root: 'menu-item'}}>
              <IconSelector svg={option.icon} classname='icon--menu-item'/>
              {option.name}
            </MenuItem>
          ))}
        </Menu>
      </div>
      <GeneralModal
        params={{
          openModal: openModal,
          closeModal: setOpenModal,
          style: 'modal modal--result-modal',
        }}
      >
        <MultiActionModal
          actionResult={actionResult}
          setActionResult={setActionResult}
          handleMultiAction={handleMultiAction}
          type={type}
          setOpenModal={setOpenModal}
          action={action}
        />
      </GeneralModal>
    </>
	)
}

export default MultiActionMenu