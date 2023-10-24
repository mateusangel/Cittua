import { useTranslation } from 'react-i18next';

import Header from "../../components/Header"

function Access() {
  const { t } = useTranslation();

  return (
    <>
      <Header>
        <h1 className="page-title">{t('access.pageTitle')}</h1>
      </Header>
      <div className="c-main-content">
      </div>
    </>
  )
}

export default Access