import { useTranslation } from 'react-i18next'
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';

import IconSelector from '../IconSelector';
import { BasicInputParams, TOption } from './types';

export type ToggleButtonInput = {
  options: Array<TOption>;
} & BasicInputParams

function ToggleButtonInput(params: ToggleButtonInput) {
  const { formProps, formType, id, isEditing, isEditDisabled, isRequired, options} = params;
  const { t } = useTranslation();

  function handleToggleChange(_event: any, value: unknown) {
    formProps.setFieldValue(id, value)
  }

  return (
    <>
      <label className='label'>{t(`${formType}.fields.${id}`)}{isRequired && '*'}</label>
      <ToggleButtonGroup
        id={id}
        exclusive
        className='toggle-group-input'
        value={formProps.values[id]}
        onChange={(_event, value) => handleToggleChange(_event, value)}
        disabled={formProps.isSubmitting || (isEditDisabled && isEditing)}
      >
        {options?.map((option: any, index: number) => (
          <ToggleButton
            key={index} 
            value={option.value}
            className='toggle-btn'
          >
            {option.label}
          </ToggleButton>
        ))}
      </ToggleButtonGroup>
      <div className={(formProps.errors[id] && formProps.touched[id]) ? 'c-error-text' : 'c-error-text c-error-text--hidden'}>
        <IconSelector svg={'ErrorWarningLine'} classname={'icon--warning'}/>
        <span className='error-text'>{String(formProps.errors[id])}</span>
      </div>
    </>
  )
}

export default ToggleButtonInput
