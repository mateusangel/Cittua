
import Button from '@mui/material/Button';
import { useTranslation } from 'react-i18next';
import IconSelector from '../IconSelector';

export function Seedetails({ id }){

  const { t } = useTranslation();

  
  return (
    <>
      <div className='c-action-btn'>
        <Button className='btn-table-edit'>
          <p className='edit-btn-text'>{t('notifications.Seedetails')}</p>
          <IconSelector svg='Details' classname='icon--edit-btn-two'/>
        </Button>
      </div>
    </>
  )
}
