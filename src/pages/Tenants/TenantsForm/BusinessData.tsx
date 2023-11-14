
import { useTranslation } from 'react-i18next';

import TextInput from "../../../components/FormInputs/TextInput";
import DateRangeInput from "../../../components/FormInputs/DateRangeInput";
import ToggleButtonInput from "../../../components/FormInputs/ToggleButtonInput";
import { TenantFormProps } from "./types";


function BusinessData(props: TenantFormProps) {
  const { formProps, itemId } = props;
  const { t } = useTranslation();
  const statusOptions = [
    {
      value: 1,
      label: t('tenants.fields.status_active'),
    },
    {
      value: 0,
      label: t('tenants.fields.status_inactive'),
    }
  ]

  return (
    <div className="form-content">
      <p className="form-info-text">{t('common.form.requiredFieldsText')}</p>
      <div className="c-input">
        <TextInput
          id={'tenant_name'}
          isEditDisabled={false}
          formProps={formProps}
          formType={'tenants'}
          isRequired={true}
          maxLengthValue={100}
          isCounterVisible={true}
          isEditing={Boolean(itemId)}
        />
      </div>
      <div className="c-input">
        <TextInput
          id={'cnpj'}
          isEditDisabled={false}
          formProps={formProps}
          formType={'tenants'}
          isRequired={true}
          isEditing={Boolean(itemId)}
          maskOptions={{
            format: "##.###.###/####-##",
            placeholder: ["_"],
            unformatValue: false,
          }}
        />
      </div>
      <div className="c-input">
        <TextInput
          id={'tenant_email'}
          isEditDisabled={false}
          formProps={formProps}
          formType={'tenants'}
          isRequired={true}
          isEditing={Boolean(itemId)}
        />
      </div>
      <div className="c-input">
        <DateRangeInput
          id={'date_range'}
          isEditDisabled={false}
          formProps={formProps}
          formType={'tenants'}
          isRequired={true}
          isEditing={Boolean(itemId)}
          maskOptions={{
            format: '##/##/####',
            placeholder: ['D','D','M','M','A','A','A','A'],
            unformatValue: false,
          }}
        />
      </div>
      <div className="c-input">
        <ToggleButtonInput
          id={'status_tenant'}
          isEditDisabled={false}
          formProps={formProps}
          formType={'tenants'}
          isRequired={false}
          isEditing={Boolean(itemId)}
          options={statusOptions}
        />
      </div>
    </div>
  )
}

export default BusinessData