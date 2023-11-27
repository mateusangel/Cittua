import { useTranslation } from "react-i18next";

import TextInput from "../../../components/FormInputs/TextInput";
import { UserFormProps } from "./types";

function PersonalData(props: UserFormProps) {
  const { formProps, itemId } = props;
  const { t } = useTranslation();

  return (
    <div className="form-content">
      <p className="form-info-text">{t("common.form.requiredFieldsText")}</p>
      <div className="c-input">
        <TextInput
          id={"first_name"}
          isEditDisabled={false}
          formProps={formProps}
          formType={"users"}
          isRequired={true}
          isEditing={Boolean(itemId)}
        />
      </div>
      <div className="c-input">
        <TextInput
          id={"last_name"}
          isEditDisabled={false}
          formProps={formProps}
          formType={"users"}
          isRequired={true}
          isEditing={Boolean(itemId)}
        />
      </div>
      <div className="c-input">
        <TextInput
          id={"social_name"}
          isEditDisabled={false}
          formProps={formProps}
          formType={"users"}
          isRequired={false}
          isEditing={Boolean(itemId)}
        />
      </div>
      <div className="c-input">
        <TextInput
          id={"cpf"}
          isEditDisabled={false}
          formProps={formProps}
          formType={"users"}
          isRequired={true}
          isEditing={Boolean(itemId)}
          maskOptions={{
            format: "###.###.###-##",
            unformatValue: true,
            placeholder: ["_"],
          }}
        />
      </div>
      <div className="c-input">
        <TextInput
          id={"birth_date"}
          isEditDisabled={false}
          formProps={formProps}
          formType={"users"}
          isRequired={false}
          isEditing={Boolean(itemId)}
          maskOptions={{
            format: "##/##/####",
            placeholder: ["D", "D", "M", "M", "A", "A", "A", "A"],
            unformatValue: false,
          }}
        />
      </div>
    </div>
  );
}

export default PersonalData;
