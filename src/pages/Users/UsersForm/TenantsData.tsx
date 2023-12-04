import { useState, useEffect } from "react";
import { Button } from "@mui/material";

import { TableDataUsers, UserFormProps } from "./types";
import { DataTableTenant } from "./DataTableTenant";
import VirtualizedSelectInput from "../../../components/FormInputs/VirtualizedSelectInput";
import IconSelector from "../../../components/IconSelector";
import { useTranslation } from "react-i18next";

function TenantsData(props: UserFormProps) {
  const { formProps, itemId } = props;
  const { t } = useTranslation();
  const [userInput, setUserInput] = useState<TableDataUsers[]>([]);
  const [fieldError, setFieldError] = useState<string>('');

  const tableColumns = [
    {
      id: "tenants",
      name: "Tenant",
      selector: (data: TableDataUsers) => data.tenants.label,
      sortable: true,
      searchable: false,
      linkedOmit: null,
    },
    {
      id: "profile_ids",
      name: "Perfil",
      selector: (data: TableDataUsers) =>
        Array.isArray(data.profile_ids)
          ? data.profile_ids.map(profile => profile.label).join(", ")
          : "",
      linkedOmit: null,
      sortable: true,
      wrap: true,
    },
    {
      id: 'delete',
      cell: (data: TableDataUsers) => 
      <Button onClick={() => handleDelete(data)}>
        <IconSelector svg={'Delete'} classname="icon--delete"/>
      </Button>,
      width: '10rem',
    }
  ];

  const handleDelete = (data: any) => {
    const filteredInput = userInput.filter((value) => value !== data)

    setUserInput(filteredInput)
    formProps.setFieldValue('list', filteredInput)
  }

  const handleAddBtnClick = () => {
    const newUserData: TableDataUsers = {
      tenants: formProps.values.tenants as any,
      profile_ids: formProps.values.profile_ids as Array<any>,
    };
  
    if (!newUserData.tenants && newUserData.profile_ids.length === 0) {
      setFieldError(t('users.tenantData.fieldError.both'))
    } else if (!newUserData.tenants) {
      setFieldError(t('users.tenantData.fieldError.tenant'));
    } else if (newUserData.profile_ids.length === 0) {
      setFieldError(t('users.tenantData.fieldError.profile'))
    } else {
      setFieldError('');
    }
 
    if (newUserData.tenants && newUserData.profile_ids.length !== 0) {
      const existingIndex = userInput.findIndex(
        (data) => data.tenants === newUserData.tenants
      )
       
      if (existingIndex !== -1) {        
        const existingUser = userInput[existingIndex];

        const updatedUserInput = [...userInput];
        updatedUserInput[existingIndex].profile_ids = [...existingUser.profile_ids, ...newUserData.profile_ids.filter(data => !existingUser.profile_ids.includes(data))];
        setUserInput(updatedUserInput);
        formProps.setFieldValue('list', updatedUserInput)
      } else {
       
        setUserInput((prevData) => [...prevData, newUserData]);
        formProps.setFieldValue('list', [...(formProps.values.list as []), newUserData])
      }
    }
  };

  useEffect(() => {
    if (itemId) {
      setUserInput(formProps.values.list as [])
    }
  }, [itemId])

  return (
    <>
      <div className="form-content">
        <p className="form-info-text">{t("common.form.requiredFieldsText")}</p>
        <div className="c-input">
          <VirtualizedSelectInput
            id={"tenants"}
            isEditDisabled={false}
            formProps={formProps}
            formType={"users"}
            isRequired={true}
            optionsUrl={"api/adm/tenants"}
            optionsMethod={"get"}
            multiple={false}
            lazyLoading={true}
            lazyLoadingRef={{
              value: 'tenant_id',
              label: 'tenant_name'
            }}
          />
        </div>
        <div className="c-input">
          <VirtualizedSelectInput
            id={"profile_ids"}
            isEditDisabled={false}
            formProps={formProps}
            formType={"users"}
            isRequired={true}
            optionsUrl={"api/cittua/users/list-profiles"}
            optionsMethod={"post"}
            multiple={true}
            lazyLoading={false}
          />
        </div>

        <Button
          className="btn-primary btn-primary--large-full-width"
          onClick={handleAddBtnClick}
        >
          {t("common.form.btn.addBtn")}
        </Button>
        <div className={(fieldError) ? 'c-error-text' : 'c-error-text c-error-text--hidden'}>
          <IconSelector svg={'ErrorWarningLine'} classname={'icon--warning'} />
          <span className='error-text'>{fieldError}</span>
        </div>
        <div className="c-main-content c-main-content--table">
          <DataTableTenant columns={tableColumns} tenants={formProps.values.list} />
        </div>
        <div className={(formProps.errors.list && formProps.touched.list) ? 'c-error-text' : 'c-error-text c-error-text--hidden'}>
          <IconSelector svg={'ErrorWarningLine'} classname={'icon--warning'} />
          <span className='error-text'>{String(formProps.errors.list)}</span>
        </div>
      </div>
    </>
  );
}

export default TenantsData;
