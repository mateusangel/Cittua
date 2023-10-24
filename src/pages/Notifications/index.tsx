import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';

import Header from "../../components/Header"

function Notifications() {
  const { t } = useTranslation();

  useEffect(() => {
    document.title= t('notifications.pageTitle')
  })

  return (
    <>
      <Header>
        <h1 className="page-title">{t('notifications.pageTitle')}</h1>
      </Header>
      <div className="c-main-content">
      </div>
    </>
  )
}

export default Notifications