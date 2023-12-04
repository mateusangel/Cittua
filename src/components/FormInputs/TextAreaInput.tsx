import { useTranslation } from 'react-i18next'

import IconSelector from '../IconSelector'
import { BasicInputParams } from './types'

function TextAreaInput(params: BasicInputParams) {
	const { t } = useTranslation()
	const { id, formType, formProps, isEditing, isEditDisabled, isRequired } = params

	return (
		<>
			<label className='label'>
				{t(`${formType}.fields.${id}`)}{isRequired && '*'}
			</label>
			<textarea
				id={id}
				name={id}
				className={(formProps.errors[id] && params.formProps.touched[id]) ? 'input input--area input--error' : 'input input--area'}
				value={formProps.values[id]}
				onChange={formProps.handleChange}
				onBlur={formProps.handleBlur}
				disabled={formProps.isSubmitting || (isEditing && isEditDisabled)}
			>				
			</textarea>
			<div className={formProps.errors[id] && formProps.touched[id] ? 'c-error-text' : 'c-error-text c-error-text--hidden'}>
				<IconSelector svg={'ErrorWarningLine'} classname={'icon--warning'}/>
				<span className='error-text'>{String(formProps.errors[id])}</span>
			</div>
		</>
	)
}

export default TextAreaInput