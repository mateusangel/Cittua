import { useTranslation } from 'react-i18next'

import IconSelector from '../IconSelector'
import Input from './Input';
import { NumericOrTextInput } from './types';

function TextInput(params: NumericOrTextInput) {
	const { t } = useTranslation()
	const { id, formType, formProps, isCounterVisible, isRequired, maxLengthValue } = params

	return (
		<>
			<label className='label'>{t(`${formType}.fields.${id}`)}{isRequired && '*'}</label>
			<Input {...params}/>
			{isCounterVisible &&
				<div className='c-text-counter'>
					<span className='counter-text'>
						{t('common.form.counterText', {value: maxLengthValue && (maxLengthValue - formProps.values[id].length)})}
					</span>
				</div>
			}
			<div className={(formProps.errors[id] && formProps.touched[id]) ? 'c-error-text' : 'c-error-text c-error-text--hidden'}>
				<IconSelector svg={'ErrorWarningLine'} classname={'icon--warning'}/>
				<span className='error-text'>{String(formProps.errors[id])}</span>
			</div>
		</>
	)
}

export default TextInput
