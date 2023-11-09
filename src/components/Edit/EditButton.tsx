
import Button from '@mui/material/Button';
import { useTranslation } from 'react-i18next';
import IconSelector from '../IconSelector';

export function EditButton({ id }){

  const { t } = useTranslation();


  return (
    <>
      <div className='c-action-btn'>
        <Button className='btn-table-edit'>
          <IconSelector svg='Edit' classname='icon--edit-btn'/>
          <p className='edit-btn-text'>{t('tanent.table.action-btn.edit')}</p>
        </Button>
      </div>
    </>
  )
}
