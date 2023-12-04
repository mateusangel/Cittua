import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Button } from "@mui/material";
import { FormikErrors, FormikProps } from "formik";
import { useTranslation } from "react-i18next";
import dayjs from "dayjs";
import customParseFormat from 'dayjs/plugin/customParseFormat';
import isSameOrAfter from 'dayjs/plugin/isSameOrAfter';

import { FormRequestParams, createEditTableItem } from "../../../services/dataFormAPI";
import { NotificationFormValues, NotificationApiResponse, NotificationFormProps, TFormTabs } from "./types";
import { ItemByIDParams, getTableItem } from "../../../services/dataFormAPI";
import GeneralForm from "../../../components/GeneralForm";
import IconSelector from "../../../components/IconSelector";
import GeneralModal from "../../../components/GeneralModal";
import FormResultModal from "../../../components/ModalContent/FormResultModal";
import NotificationData from "./NotificationData";
import DispatchData from "./DispatchData";

function NotificationsForm() {
  dayjs.extend(customParseFormat);
  dayjs.extend(isSameOrAfter);
  const { itemId } = useParams();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const categories = ['NotificationData', 'DispatchData'];
  const [activeTab, setActiveTab ] = useState(0);
  const [openResultModal, setOpenResultModal] = useState(false);
  const [submitResult, setSubmitResult] = useState(false);

  function handleBackBtn() {
    navigate('/notifications');
  }

  function getInitialValues(item: NotificationApiResponse) {
    const initialValues = {
      title: item?.title || '',
      message: item?.message || '',
      type: item.type?.name || 'none',
      behavior: item.behavior?.name || 'none',
      date_range: {
        start: item?.start_at ? dayjs(item?.start_at).format('DD/MM/YYYY') : '',
        end: item?.end_at ? dayjs(item?.end_at).format('DD/MM/YYYY') : '',
      },
      clients: item?.tenants ? item.tenants.map((tenant: any) => ({label: tenant.description, value: tenant.tenant_id})): '',
      profiles: item?.profiles ? item.profiles.map((profile:any) => ({label: profile.description, value: profile.profile_id})): '',
    }

    return initialValues
  }

  function formValidation(values: NotificationFormValues) {
    const errors: FormikErrors<{[field: string]: unknown}> = {}

    if (categories[activeTab] === 'NotificationData') {
      if (!values.title) {
        errors.title = t('common.inputErrors.fieldRequired')
      } else if (values.title.length < 5) {
        errors.title = t('common.inputErrors.titlemInlength', {value: 5})
      }
  
      if (!values.message) {
        errors.message = t('common.inputErrors.fieldRequired')
      } else if (values.message.length < 10) {
        errors.message = t('common.inputErrors.messagemInlength', {value: 10})
      }
  
      if (values.type === 'none') {
        errors.type = t('common.inputErrors.fieldRequired')
      }
  
      if (values.behavior === 'none') {
        errors.behavior = t('common.inputErrors.fieldRequired')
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

    if (!values.clients || values.clients.length === 0) {
      errors.clients = t('common.inputErrors.fieldRequired')
    }

    if (!values.profiles || values.profiles.length === 0) {
      errors.profiles = t('common.inputErrors.fieldRequired')
    }

    return errors
  }

  async function submitValues(values: NotificationFormValues) {
    const { date_range, clients, profiles, ...remainingValues} = values;

    const dateStart = date_range.start.split('/');
    const dateEnd = date_range.end.split('/');

    const formattedSubmitValues = {
      ...remainingValues,
      start_at: dayjs(`${dateStart[2]}-${dateStart[1]}-${dateStart[0]}`).toISOString(),
      end_at: dayjs(`${dateEnd[2]}-${dateEnd[1]}-${dateEnd[0]}`).toISOString(),
      tenants: clients.map((client: any) => ({tenant_id: client.value, description: client.label})),
      profiles: profiles.map((profile:any) => ({profile_id: profile.value, description: profile.label}))
    }

    const requestData: FormRequestParams = {
      form: formattedSubmitValues,
      requestUrl: itemId ? `api/notifications/${itemId}` : 'api/notifications',
      method: itemId ? 'put' : 'post',
    }

    const response = await createEditTableItem(requestData);

    if (response?.success) {
      setSubmitResult(true)
      setOpenResultModal(true)
      return
    }

    setSubmitResult(false)
    setOpenResultModal(true)
  }

  async function getItemValue() {
    const params: ItemByIDParams = {
      url: 'api/notifications',
      id: itemId,
      method: 'get',
    };

    const response = await getTableItem(params);

    return response
  }

  function FormTabs({tab, props}: { tab: string, props: NotificationFormProps }) {
		const Tabs: TFormTabs = {
			NotificationData,
			DispatchData,
		}

		const Tab = Tabs[tab as keyof TFormTabs]

		return Tab !== undefined ? <Tab {...props}/> : null
	}

  return (
    <div>
      <div className='c-page-title'>
        <Button className='btn-page-title' onClick={handleBackBtn}>
          <IconSelector svg='ArrowLeft' classname="icon--back-arrow"/>
        </Button>
        <span className='page-title-text'>{itemId ? t('notifications.title.edit') : t('notifications.title.create')}</span>
      </div>
      <div className="c-page-content">
        <GeneralForm
          params={{
            formType: 'notifications',
            categories,
            getInitialValues,
            formValidation,
            submitValues,
            getItemValue,
            setActiveTab,
          }}
        >
          {(formProps: FormikProps<{[field:string]: unknown}>) => (
            <FormTabs tab={categories[activeTab]} props={{formProps, itemId}}/>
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
        <FormResultModal
          submitSuccess={submitResult}
          setModalStatus={setOpenResultModal}
          formType={'notifications'}
          itemId={itemId}
        />
      </GeneralModal>
    </div>
  )
}

export default NotificationsForm