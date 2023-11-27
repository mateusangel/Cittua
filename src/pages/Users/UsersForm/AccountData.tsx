import { useTranslation } from "react-i18next";
import TextInput from "../../../components/FormInputs/TextInput";
import { UserFormProps } from "./types";
import { UserPhoto } from "../../../components/FormInputs/UserPhoto";


function AccountData({ formProps, itemId }: UserFormProps) {
  const { t } = useTranslation();

  return (
    <div className="form-content">
      <p className="form-info-text">{t("common.form.requiredFieldsText")}</p>
       <UserPhoto
         id={"photo"}
         isEditDisabled={false}
         formProps={formProps}
         formType={"users"}
         isRequired={false}
         isEditing={Boolean(itemId)}
      /> 
      <div className="c-input">
        <TextInput
          id={"email"}
          isEditDisabled={false}
          formProps={formProps}
          formType={"users"}
          isRequired={true}
          isEditing={Boolean(itemId)}
        />
      </div>
    </div>
  );
}

export default AccountData;
