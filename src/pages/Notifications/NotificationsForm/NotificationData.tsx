import { useTranslation } from "react-i18next";

import TextInput from "../../../components/FormInputs/TextInput";
import TextAreaInput from "../../../components/FormInputs/TextAreaInput";
import SelectInput from "../../../components/FormInputs/SelectInput";
import DateRangeInput from "../../../components/FormInputs/DateRangeInput";
import { NotificationFormProps } from "./types";

function NotificationData(params: NotificationFormProps) {
  const { t } = useTranslation();
  const { formProps, itemId } = params;

  return (
    <div className='form-content'>
      <p className="form-info-text">{t('common.form.requiredFieldsText')}</p>
      <div className="c-input">
        <SelectInput
          id={'type'}
          isEditDisabled={false}
          isRequired={true}
          formType={'notifications'}
          formProps={formProps}
          isEditing={Boolean(itemId)}
          optionsConfig={{
            optionsUrl: 'api/notifications/configs',
            optionsMethod: 'get',
          }}
          multiple={false}
        />
      </div>
      <div className="c-input">
        <DateRangeInput
          id={'date_range'}
          isEditDisabled={false}
          maskOptions={{
            format: '##/##/####',
            placeholder: ['D','D','M','M','A','A','A','A'],
            unformatValue: false,
          }}
          formType={'notifications'}
          formProps={formProps}
          isRequired={true}
          isEditing={Boolean(itemId)}
        />
      </div>
      <div className="c-input">
        <SelectInput
          id={'behavior'}
          isEditDisabled={false}
          isRequired={true}
          formType={'notifications'}
          formProps={formProps}
          isEditing={Boolean(itemId)}
          optionsConfig={{
            optionsUrl: 'api/notifications/configs',
            optionsMethod: 'get',
          }}
          multiple={false}
        />
      </div>
      <div className="c-input">
        <TextInput
          id={'title'}
          isEditDisabled={false}
          isRequired={true}
          formType={'notifications'}
          formProps={formProps}
          isEditing={Boolean(itemId)}
          maxLengthValue={100}
          isCounterVisible={true}
        />
      </div>
      <div className="c-input">
        <TextAreaInput
          id={'message'}
          isEditDisabled={false}
          isRequired={true}
          formType={'notifications'}
          formProps={formProps}
          isEditing={Boolean(itemId)}
        />
      </div>
    </div>
  )
}

export default NotificationData