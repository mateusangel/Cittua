import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';

import Header from "../../components/Header"

function Profiles() {
  const { t } = useTranslation();

  useEffect(() => {
    document.title = t('profiles.pageTitle');
  })

  return (
    <>
      <Header>
        <h1 className="page-title">{t('profiles.pageTitle')}</h1>
      </Header>
      <div className="c-main-content">
      </div>
    </>
  )
}

export default Profiles