import { useTranslation } from "react-i18next";

import { NotificationFormProps } from "./types";
import VirtualizedSelectInput from "../../../components/FormInputs/VirtualizedSelectInput";

function DispatchData(params: NotificationFormProps) {
  const { t } = useTranslation();
  const { formProps, itemId } = params;

  return (
    <div className="form-content">
      <p className="form-info-text">{t('common.form.requiredFieldsText')}</p>
      <div className="c-input">
        <VirtualizedSelectInput
          id={'clients'}
          isRequired={true}
          isEditDisabled={false}
          isEditing={Boolean(itemId)}
          optionsUrl={"api/adm/tenants"}
          optionsMethod={"get"}
          formType={'notifications'}
          formProps={formProps}
          multiple={true}
          lazyLoading={true}
          lazyLoadingRef={{
            value: 'tenant_id',
            label: 'tenant_name'
          }}
        />
      </div>
      <div className="c-input">
        <VirtualizedSelectInput
          id={'profiles'}
          isRequired={true}
          isEditDisabled={false}
          isEditing={Boolean(itemId)}
          optionsUrl={"api/cittua/users/list-profiles"}
          optionsMethod={"post"}
          formType={'notifications'}
          formProps={formProps}
          multiple={true}
          lazyLoading={false}
        />
      </div>
    </div>
  )
}

export default DispatchData