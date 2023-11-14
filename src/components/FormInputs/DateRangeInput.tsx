import { PatternFormat } from 'react-number-format';
import { useTranslation } from 'react-i18next';

import IconSelector from '../IconSelector';
import { BasicInputParams, TInputMask } from './types';

type DateRangeInput = {
  maskOptions: TInputMask;
} & BasicInputParams

function DateRangeInput(params: DateRangeInput) {
  const { t } = useTranslation();
  const { id, formType, formProps, isRequired, maskOptions, isEditing, isEditDisabled } = params;

  function selectClassname() {    
    const endField = 'end'
    const startField = 'start'

    if ((formProps.errors[id] && 
    (formProps.touched[id]?.[startField as keyof typeof formProps.touched[`${typeof id}`] || 
    formProps.touched[id]?.[endField as keyof typeof formProps.touched[`${typeof id}`]]]))) {
      return 'input input--error'
    }

    return 'input'
  }

  function fieldTouchedStatus() {
    const endField = 'end'
    const startField = 'start'

    return (formProps.touched[id]?.[startField as keyof typeof formProps.touched[`${typeof id}`] || 
      formProps.touched[id]?.[endField as keyof typeof formProps.touched[`${typeof id}`]]])
  }

  return (
    <>
      <label className='label'>{t(`${formType}.fields.${id}`)}{isRequired && '*'}</label>
      <div className='c-range-input'>
        <div className='c-input'>
          <PatternFormat
            id={`${id}.start`}
            name={`${id}.start`}
            value={formProps.values[id]['start']}
            className={selectClassname()}
            onValueChange={(values) => {
              const { formattedValue, value } = values
              if (maskOptions.unformatValue) {
                formProps.setFieldValue(`${id}.start`,value)
              } else {
                formProps.setFieldValue(`${id}.start`,formattedValue)
              }
            }}
            valueIsNumericString={maskOptions.unformatValue}
            onBlur={formProps.handleBlur}
            format={maskOptions.format}
            mask={maskOptions.placeholder}
            disabled={formProps.isSubmitting || (isEditDisabled && isEditing)}
            placeholder={t(`${formType}.fieldPlaceholder.${id}`)}
          />
        </div>
        <span className='separator-label'>{t('common.input.separator_label')}</span>
        <div className='c-input'>
          <PatternFormat
            id={`${id}.end`}
            name={`${id}.end`}
            value={formProps.values[id]['end']}
            className={selectClassname()}
            onValueChange={(values) => {
              const { formattedValue, value } = values
              if (maskOptions.unformatValue) {
                formProps.setFieldValue(`${id}.end`,value)
              } else {
                formProps.setFieldValue(`${id}.end`,formattedValue)
              }
            }}
            valueIsNumericString={maskOptions.unformatValue}
            onBlur={formProps.handleBlur}
            format={maskOptions.format}
            mask={maskOptions.placeholder}
            disabled={formProps.isSubmitting || (isEditDisabled && isEditing)}
            placeholder={t(`${formType}.fieldPlaceholder.${id}`)}
          />
        </div>
      </div>
      <div className={(formProps.errors[id] && fieldTouchedStatus()) ? 'c-error-text' : 'c-error-text c-error-text--hidden'}>
        <IconSelector svg={'ErrorWarningLine'} classname={'icon--warning'}/>
        <span className='error-text'>{String(formProps.errors[id])}</span>
      </div>
    </>
  ) 
}

export default DateRangeInput