import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';

import Header from "../../components/Header"

function Users() {
  const { t } = useTranslation();

  useEffect(() => {
    document.title = t('users.pageTitle');
  })

  return (
    <>
      <Header>
        <h1 className="page-title">{t('users.pageTitle')}</h1>
      </Header>
      <div className="c-main-content">
      </div>
    </>
  )
}

export default Users