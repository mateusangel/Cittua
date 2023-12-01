import { useTranslation } from 'react-i18next';

import TextInput from "../../../components/FormInputs/TextInput";

import { TenantFormProps } from "./types";

function AdminData({ formProps, itemId }: TenantFormProps) {
  const { t } = useTranslation();
  const isEditing = Boolean(itemId);

  return (
    <div className="form-content">
      <p className="form-info-text">{t('common.form.requiredFieldsText')}</p>
      <p className="form-subtitle">{t('tenants.adminDataTitle')}</p>
      <div className="c-input">
        <TextInput 
          id={'first_name'}
          isEditDisabled={true}
          formProps={formProps}
          formType={'tenants'}
          isRequired={!isEditing}
          isEditing={isEditing}
        />
      </div>
      <div className="c-input">
        <TextInput
          id={'last_name'}
          isEditDisabled={true}
          formProps={formProps}
          formType={'tenants'}
          isRequired={!isEditing}
          isEditing={isEditing}
        />
      </div>
      <div className="c-input">
        <TextInput
          id={'email'}
          isEditDisabled={false}
          formProps={formProps}
          formType={'tenants'}
          isRequired={true}
          isEditing={isEditing}
        />
      </div>
    </div>
  )
}

export default AdminData