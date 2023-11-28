import { useState, useEffect, SetStateAction } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Button } from "@mui/material";
import { FormikErrors, FormikProps } from "formik";
import dayjs from "dayjs";
import customParseFormat from "dayjs/plugin/customParseFormat";
import isSameOrAfter from "dayjs/plugin/isSameOrAfter";

import GeneralForm from "../../../components/GeneralForm";
import GeneralModal from "../../../components/GeneralModal";
import IconSelector from "../../../components/IconSelector";
import {
  UserFormProps,
  UsersFormValues,
  TFormTabs,
  UsersApiResponse,
} from "./types";
import PersonalData from "./PersonalData";
import TenantsData from "./TenantsData";
import AccountData from "./AccountData";
import { cpfValidation } from "../../../utils/cpfValidation";
import {
  FormRequestParams,
  ItemByIDParams,
  createEditTableItem,
  getTableItem,
} from "../../../services/dataFormAPI";

export type Props = {
  submitSuccess: boolean;
  setModalStatus: (value: SetStateAction<boolean>) => void;
  itemId?: string;
};

function ResultModalContent({ submitSuccess, setModalStatus, itemId }: Props) {
  const navigate = useNavigate();
  const { t } = useTranslation();

  function getModalTitle() {
    if (submitSuccess) {
      return itemId
        ? t("users.edit.success.title")
        : t("users.create.success.title");
    }

    return itemId
      ? t("users.edit.failed.title")
      : t("users.create.failed.title");
  }

  function getModalText() {
    if (submitSuccess) {
      return itemId
        ? t("users.edit.success.text")
        : t("users.create.success.text");
    }

    return itemId
      ? t("users.edit.failed.text")
      : t("users.create.failed.text");
  }

  function handleModalBtn() {
    if (submitSuccess) {
      setModalStatus(false);
      return navigate("/users");
    }

    return setModalStatus(false);
  }

  return (
    <div className="c-modal-content c-modal-content--align-center">
      <div className="c-modal-icon">
        <IconSelector
          svg={submitSuccess ? "Check" : "Warning"}
          classname={
            submitSuccess ? "icon--success-modal" : "icon--failed-modal"
          }
        />
      </div>
      <h2 className="form-result__title">{getModalTitle()}</h2>
      <div>
        <p className="form-result__text">{getModalText()}</p>
        <Button
          className="btn-primary btn-primary--large-full-width"
          onClick={handleModalBtn}
        >
          {t("common.form.resultModalBtn")}
        </Button>
      </div>
    </div>
  );
}

function UsersForm() {
  dayjs.extend(customParseFormat);
  dayjs.extend(isSameOrAfter);
  const { itemId } = useParams();
  const { t } = useTranslation();
  const navigate = useNavigate();
  const categories = ["PersonalData", "AccountData", "TenantsData"];
  const [activeTab, setActiveTab] = useState(0);
  const [openResultModal, setOpenResultModal] = useState(false);
  const [submitResult, setSubmitResult] = useState(false);

  function getInitialValues(item: UsersApiResponse) {
    const initialValues = {
      email: item?.email || "",
      first_name: item?.first_name || "",
      last_name: item?.last_name || "",
      social_name: item?.social_name || "",
      cpf: item?.cpf || "",
      birth_date: item?.birth_date || "",
      photo: item?.photo || "",
      tenants: "",
      profile_ids: "",
      list: item?.tenants ? item.tenants.map((tenant: any) => 
      ({tenants: {label: tenant.name, value: tenant.id}, profile_ids: tenant.profiles.map((profile: any) => ({label: profile.name, value: profile.id}))}))  :  "",
    };

    return initialValues;
  }

  function formValidation(values: UsersApiResponse) {
    const errors: FormikErrors<{ [field: string]: unknown }> = {};

    if (categories[activeTab] == "PersonalData") {
      if (!values.first_name) {
        errors.first_name = t("common.inputErrors.fieldRequired");
      }

      if (!values.last_name) {
        errors.last_name = t("common.inputErrors.fieldRequired");
      }

      if (!values.cpf) {
        errors.cpf = t("common.inputErrors.fieldRequired");
      } else if (cpfValidation(values.cpf)) {
        errors.cpf = t("common.inputErrors.invalidCPF");
      }

      if (values.birth_date && !dayjs(values.birth_date, "DD/MM/YYYY").isValid()) {
        errors.birth_date = t("common.inputErrors.invalidDate");
      }

      return errors;
    }

    if (categories[activeTab] === "AccountData") {
      if (!values.email) {
        errors.email = t("common.inputErrors.fieldRequired");
      } else if (
        !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(values.email)
      ) {
        errors.email = t("common.inputErrors.invalidEmail");
      }

      return errors;
    }

    if (categories[activeTab] === "TenantsData") {
      if (!values.list || values.list.length === 0) {
        errors.list = t("common.inputErrors.fieldRequired")
      }      
    }

    return errors;
  }

  async function submitValues(values: UsersFormValues) {
    const {
      profile_ids,
      tenants,
      list,
      photo,
      ...remainingValues
    } = values;

    let evaluatedValues = {}

    if (photo === null || photo.startsWith('https://')) {
      evaluatedValues = remainingValues;
    } else {
      evaluatedValues = {
        ...remainingValues,
        photo,
      }
    }

    const formattedSubmitValues = {
      ...evaluatedValues,
      tenants: list.map((value) => ({
        id: value.tenants.value,
        name: value.tenants.label,
        profile_ids: value.profile_ids.map((profileValue: any) => profileValue.value)
      }))
    };

    const requestData: FormRequestParams = {
      form: formattedSubmitValues,
      requestUrl: itemId ? `api/adm/users/${itemId}` : "api/adm/users",
      method: itemId ? "put" : "post",
    };

    const response = await createEditTableItem(requestData);

    if (response?.success) {
      setSubmitResult(true);
      setOpenResultModal(true);
      return;
    }

    setSubmitResult(false);
    setOpenResultModal(true);
  }

  async function getItemValue() {
    const params: ItemByIDParams = {
      url: "api/adm/users",
      id: itemId,
      method: "get",
    };

    const response = await getTableItem(params);

    return response;
  }

  function handleBackBtn() {
    navigate("/users");
  }

  function FormTabs({ tab, props }: { tab: string; props: UserFormProps }) {
    const Tabs: TFormTabs = {
      PersonalData,
      AccountData,
      TenantsData,
    };

    const Tab = Tabs[tab as keyof TFormTabs];

    return Tab !== undefined ? <Tab {...props} /> : null;
  }

  useEffect(() => {
    document.title = itemId
      ? t("users.edit.pageTitle")
      : t("users.create.pageTitle");
  });

  return (
    <div>
      <div className="c-page-title">
        <Button className="btn-page-title" onClick={handleBackBtn}>
          <IconSelector svg="ArrowLeft" classname="icon--back-arrow" />
        </Button>
        <span className="page-title-text">
          {itemId ? t('users.edit.pageTitle') : t('users.create.pageTitle')}
        </span>
      </div>
      <div className="c-page-content">
        <GeneralForm
          params={{
            formType: "users",
            categories,
            getInitialValues,
            formValidation,
            submitValues,
            getItemValue,
            setActiveTab,
          }}
        >
          {(formProps: FormikProps<{ [field: string]: unknown }>) => (
            <FormTabs
              tab={categories[activeTab]}
              props={{ formProps, itemId }}
            />
          )}
        </GeneralForm>
      </div>
      <GeneralModal
        params={{
          openModal: openResultModal,
          closeModal: setOpenResultModal,
          style: "modal modal--result-modal",
        }}
      >
        <ResultModalContent
          submitSuccess={submitResult}
          itemId={itemId}
          setModalStatus={setOpenResultModal}
        />
      </GeneralModal>
    </div>
  );
}

export default UsersForm;
