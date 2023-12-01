import React, { SetStateAction } from 'react';
import Dialog from '@mui/material/Dialog';
import Button from '@mui/material/Button';

import IconSelector from '../IconSelector';

type TModalparams = {
  openModal: boolean;
  closeModal: (value: SetStateAction<boolean>) => void;
  style: string;
}

function GeneralModal({ params, children }: {params: TModalparams, children: React.ReactNode}) {
  return (
    <Dialog
      open={params.openModal}
      onClose={() => params.closeModal(false)}
      classes={{
        root: 'theme--light',
        paper: params.style,
      }}
    >
      <>
        <Button
          onClick={() => params.closeModal(false)}
          className='btn-modal'
        >
          <IconSelector svg={'CloseLine'} classname='icon--close'/>
        </Button>
        {children}
      </>
    </Dialog>
  )
}

export default GeneralModal