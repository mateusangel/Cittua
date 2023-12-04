import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next'
import Select from '@mui/material/Select'
import MenuItem from '@mui/material/MenuItem'

import IconSelector from '../IconSelector'
import { getSelectOptions } from '../../services/dataFormAPI';
import { BasicInputParams } from './types';
import { MethodOptions } from '../../services/dataFormAPI';

type SelectInputParams = {
  optionsConfig: {
    optionsUrl: string;
    optionsMethod: MethodOptions;
  }
  multiple: boolean;
} & BasicInputParams;

function SelectInput(params: SelectInputParams) {
  const { t } = useTranslation()
  const { id, formProps, formType, isRequired, optionsConfig: {optionsUrl, optionsMethod}, multiple } = params
  const [selectOptions, setSelectOptions] = useState<Array<any>>([])
 
  useEffect(() => {
    getSelectOptions(optionsUrl, optionsMethod).then((response) => {
      if (response.success) {
        if (Array.isArray(response.data)) {
          setSelectOptions(response.data)
          return
        }

        setSelectOptions(response.data[`${id}s`].map((options: any) => ({id: options.name, name: options.value})))
      }
     
    })
  }, [])

  const handleSelectChange = (event: any) => {
    const selectedValues: Array<string> = event.target.value;
	
    if (selectedValues.length) {
      const filteredValues = selectedValues.filter(value => value !== 'none');
      formProps.handleChange({
        target: {
          name: id,
          value: filteredValues,
        },
      });
    }
  };

  return (
    <>
      <label className='label' htmlFor={id}>
        {t(`${formType}.fields.${id}`)}
        {isRequired && '*'}
      </label>
      <Select
        id={id}
        name={id}
        multiple={multiple}
        className={(formProps.errors[id] && formProps.touched[id]) ? 'select--error' : 'select'}
        IconComponent={(props) => (
          <IconSelector svg='ChevronDown' classname={`icon--arrow-select icon--arrow-select-form ${props.className}`} />
        )}
        MenuProps={{
          classes: {
            paper: 'menu menu--form',
            root: `theme--light`,
          },
        }}
        value={Array.isArray(formProps.values[id]) ? formProps.values[id] : [formProps.values[id]]}
        onChange={multiple ? handleSelectChange : formProps.handleChange}
        onBlur={formProps.handleBlur}
        disabled={formProps.isSubmitting}
      >
       <MenuItem className='menu-item--hidden' disabled value='none'>{t(`${formType}.fieldPlaceholder.${id}`)}</MenuItem>
      {
        (selectOptions.length !== 0) && selectOptions.map(option => (
          <MenuItem className='menu-item' key={option.id} value={option.id}>{option.name}</MenuItem>
        ))
      }
      </Select>
      <div className={(formProps.errors[id] && formProps.touched[id]) ? 'c-error-text' : 'c-error-text c-error-text--hidden'}>
        <IconSelector svg={'ErrorWarningLine'} classname={'icon--warning'} />
        <span className='error-text'>{String(formProps.errors[id])}</span>
      </div>
    </>
  );
}

export default SelectInput