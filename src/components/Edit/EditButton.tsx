
import Button from '@mui/material/Button';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router';

import IconSelector from '../IconSelector';

export function EditButton({tableType, id}: {tableType: string, id: unknown}) {
  const navigate = useNavigate();
  const { t } = useTranslation();

  function navigateToPage() {
    navigate(`/${tableType}/edit/${id}`)
  }

  return (
    <div className='c-action-btn'>
      <Button className='btn-table-edit' onClick={navigateToPage}>
        <IconSelector svg='Edit' classname='icon--edit-btn' />
        <p className='edit-btn-text'>{t('tenant.table.action-btn.edit')}</p>
      </Button>
    </div>
  )
}
