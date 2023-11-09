
import Button from '@mui/material/Button';
import { useTranslation } from 'react-i18next';
import IconSelector from '../IconSelector';

export function EditButton() {

  const { t } = useTranslation();

  return (
    <div className='c-action-btn'>
      <Button className='btn-table-edit'>
        <IconSelector svg='Edit' classname='icon--edit-btn' />
        <p className='edit-btn-text'>{t('tenant.table.action-btn.edit')}</p>
      </Button>
    </div>
  )
}
