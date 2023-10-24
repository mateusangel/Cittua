import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';

import Header from "../../components/Header";

function Tenants() {
  const { t } = useTranslation();

  useEffect(() => {
    document.title = t('tenants.pageTitle')
  })

  return (
    <>
      <Header>
        <h1 className="page-title">{t('tenants.pageTitle')}</h1>
      </Header>
      <div className="c-main-content">
      </div>
    </>
  )
}

export default Tenants