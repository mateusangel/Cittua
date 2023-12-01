import { PatternFormat } from 'react-number-format'
import { useTranslation } from 'react-i18next'

import { NumericOrTextInput } from './types';

function Input(params: NumericOrTextInput) {
	const { t } = useTranslation()
	const { id, formType, maskOptions, formProps, isEditing, isEditDisabled, maxLengthValue } = params

	function disableInput() {
		return formProps.isSubmitting || (isEditDisabled && Boolean(isEditing))
	}

	if (maskOptions) {
		//numeric input with mask//
		return (
			<PatternFormat
				id={id}
				name={id}
				value={formProps.values[id]}
						className={(formProps.errors[id] && formProps.touched[id]) ? 'input input--error' : 'input'}
						onValueChange={(values) => {
							const { formattedValue, value } = values
							if (maskOptions.unformatValue) {
								formProps.setFieldValue(id,value)
							} else {
								formProps.setFieldValue(id,formattedValue)
							}
						}}
						valueIsNumericString={maskOptions.unformatValue}
						onBlur={formProps.handleBlur}
						format={maskOptions.format}
						mask={maskOptions.placeholder}
						disabled={disableInput()}
						placeholder={t(`${formType}.fieldPlaceholder.${id}`)}
			/>
		)
	}
	//regular input//
	return (
		<input
			id={id}
			name={id}
			className={(formProps.errors[id] && formProps.touched[id]) ? 'input input--error' : 'input'}
			value={formProps.values[id]}
			onChange={formProps.handleChange}
			onBlur={formProps.handleBlur}
			disabled={disableInput()}
			placeholder={t(`${formType}.fieldPlaceholder.${id}`)}
			maxLength={maxLengthValue}
		/>
	)
}

export default Input
