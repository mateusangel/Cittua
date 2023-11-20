import { useState, useEffect } from "react";
import {  useParams, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Button } from "@mui/material";
import { FormikErrors, FormikProps } from 'formik';
import dayjs from "dayjs";
import customParseFormat from 'dayjs/plugin/customParseFormat';
import isSameOrAfter from 'dayjs/plugin/isSameOrAfter';

import GeneralForm from "../../../components/GeneralForm";
import GeneralModal from "../../../components/GeneralModal";
import IconSelector from "../../../components/IconSelector";
import BusinessData from "./BusinessData";
import AdminData from "./AdminData";
import CoverageData from "./CoverageData";
import { cnpjValidation } from "../../../utils/validations";
import { createEditTableItem, getTableItem } from "../../../services/dataFormAPI";
import ResultModalContent from "./ResultModalContent";
import { TenantFormProps, TenantApiResponse, TenantsFormValues, TFormTabs } from "./types";
import { FormRequestParams, ItemByIDParams } from "../../../services/dataFormAPI";

function TenantsForm() {
  dayjs.extend(customParseFormat);
  dayjs.extend(isSameOrAfter);
  const { itemId } = useParams();
  const { t } = useTranslation();
  const navigate = useNavigate();
  const categories = ['BusinessData', 'AdminData', 'CoverageData'];
  const [activeTab, setActiveTab ] = useState(0);
  const [openResultModal, setOpenResultModal] = useState(false);
  const [submitResult, setSubmitResult] = useState(false);
  const [errorType, setErrorType] = useState();

  function getInitialValues(item: TenantApiResponse) {
    const initialValues = {
      tenant_name: item?.tenant_name || '',
      cnpj: item?.cnpj || '',
      tenant_email: item?.email || '',
      date_range: {
        end: item?.date_end_effective || '',
        start: item?.date_start_effective || '',
      },
      status_tenant: item?.status_tenant === 0 ? 0 : item?.status_tenant || 1,
      first_name: item.owner?.first_name || '',
      last_name: item.owner?.last_name || '',
      email: item.owner?.email || '',
      location: item?.location || '',
    }

    return initialValues
  }

  function formValidation(values: TenantsFormValues) {
    const errors: FormikErrors<{[field: string]: unknown}> = {}

    if (categories[activeTab] == 'BusinessData') {
      if (!values.tenant_name) {
        errors.tenant_name = t('common.inputErrors.fieldRequired')
      }

      if (!values.cnpj) {
        errors.cnpj = t('common.inputErrors.fieldRequired')
      } else if (cnpjValidation(values.cnpj)) {
        errors.cnpj = t('common.inputErrors.invalidCNPJ')
      }

      if (!values.tenant_email) {
        errors.tenant_email = t('common.inputErrors.fieldRequired')
      } else if ((!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(values.tenant_email))) {
        errors.tenant_email = t('common.inputErrors.invalidEmail')
      }

      if (!values.date_range.start) {
        errors.date_range = t('common.inputErrors.fieldRequired')
      } else if (values.date_range.start && !(dayjs(values.date_range.start, 'DD/MM/YYYY', true)).isValid()) {
        errors.date_range = t('common.inputErrors.invalidDate')
      }
      
      if (!values.date_range.end) {
        errors.date_range = t('common.inputErrors.fieldRequired')
      } else if (values.date_range.end && !(dayjs(values.date_range.end, 'DD/MM/YYYY', true)).isValid()) {
        errors.date_range = t('common.inputErrors.invalidDate')
      }

      if (dayjs(values.date_range.start, 'DD/MM/YYYY').isSameOrAfter(dayjs(values.date_range.end, 'DD/MM/YYYY'))) {
        errors.date_range = t('common.inputErrors.invalidDatePeriod')
      }

      return errors
    }

    if (categories[activeTab] === 'AdminData') {
      if (!values.first_name) {
        errors.first_name = t('common.inputErrors.fieldRequired')
      }

      if (!values.last_name) {
        errors.last_name = t('common.inputErrors.fieldRequired')
      }

      if (!values.email) {
        errors.email = t('common.inputErrors.fieldRequired')
      } else if ((!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(values.email))) {
        errors.email = t('common.inputErrors.invalidEmail')
      }

      return errors
    }

    if (!values.location) {
      errors.location = t('common.inputErrors.fieldRequired')
    }

    return errors
  }

  async function submitValues(values: TenantsFormValues) {
    const { date_range, first_name, last_name, email, tenant_email, ...remainingValues } = values;

    const formattedSubmitValues = {
      ...remainingValues,
      owner: {
        first_name,
        last_name,
        email,
      },
      date_start_effective: date_range.start,
      date_end_effective: date_range.end,
      email: tenant_email,
    }

    const requestData: FormRequestParams = {
      form: formattedSubmitValues,
      requestUrl: itemId ? `api/adm/tenants/${itemId}` : 'api/adm/tenants',
      method: itemId ? 'put' : 'post',
    }

    const response = await createEditTableItem(requestData)

    if (response?.success) {
      setSubmitResult(true)
      setOpenResultModal(true)
      return
    } 
    setErrorType(response.type);
    setSubmitResult(false)
    setOpenResultModal(true)
  }

  async function getItemValue() {
    const params: ItemByIDParams = {
      url: 'api/adm/tenants',
      id: itemId,
      method: 'get',
    }

    const response = await getTableItem(params)

    return response
  }

  function handleBackBtn() {
    navigate('/tenants');
  }

  function FormTabs({tab, props}: { tab: string, props: TenantFormProps }) {
		const Tabs: TFormTabs = {
			BusinessData,
			AdminData,
      CoverageData,
		}

		const Tab = Tabs[tab as keyof TFormTabs]

		return Tab !== undefined ? <Tab {...props}/> : null
	}

  useEffect(() => {
		document.title = itemId ? t('tenants.pageTitle.edit') : t('tenants.pageTitle.create')
	})

  return (
    <div>
      <div className='c-page-title'>
        <Button className='btn-page-title' onClick={handleBackBtn}>
          <IconSelector svg='ArrowLeft' classname="icon--back-arrow"/>
        </Button>
        <span className='page-title-text'>{itemId ? 'Editar tenant' : 'Criar tenant'}</span>
      </div>
      <div className="c-page-content">
        <GeneralForm
          params={{
            formType: 'tenants',
            categories,
            getInitialValues,
            formValidation,
            submitValues,
            getItemValue,
            setActiveTab,
          }}
        >
          {(formProps: FormikProps<{[field:string]: unknown}>) => (
            <FormTabs  tab={categories[activeTab]} props={{formProps, itemId}}/>
          )}
          </GeneralForm>
      </div>
      <GeneralModal
        params={{
          openModal: openResultModal,
          closeModal: setOpenResultModal,
          style: 'modal modal--result-modal'
        }}
      >
        <ResultModalContent 
          submitSuccess={submitResult} 
          itemId={itemId}
          setModalStatus={setOpenResultModal}
          errorType={errorType}
        />
      </GeneralModal>
    </div>
  )
}

export default TenantsForm