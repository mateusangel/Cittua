import { useTranslation } from 'react-i18next';

import TextInput from "../../../components/FormInputs/TextInput";

import { TenantFormProps } from "./types";

function AdminData({ formProps, itemId }: TenantFormProps) {
  const { t } = useTranslation();

  return (
    <div className="form-content">
      <p className="form-info-text">{t('common.form.requiredFieldsText')}</p>
      <p className="form-subtitle">{t('tenants.adminDataTitle')}</p>
      <div className="c-input">
        <TextInput 
          id={'first_name'}
          isEditDisabled={false}
          formProps={formProps}
          formType={'tenants'}
          isRequired={true}
          isEditing={Boolean(itemId)}
        />
      </div>
      <div className="c-input">
        <TextInput
          id={'last_name'}
          isEditDisabled={false}
          formProps={formProps}
          formType={'tenants'}
          isRequired={true}
          isEditing={Boolean(itemId)}
        />
      </div>
      <div className="c-input">
        <TextInput
          id={'email'}
          isEditDisabled={false}
          formProps={formProps}
          formType={'tenants'}
          isRequired={true}
          isEditing={Boolean(itemId)}
        />
      </div>
    </div>
  )
}

export default AdminData