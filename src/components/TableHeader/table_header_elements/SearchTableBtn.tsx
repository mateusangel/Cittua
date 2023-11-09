
import Button from '@mui/material/Button';
import IconSelector from '../../IconSelector';
import { t } from 'i18next';

type SearchTableBtnProps = {
  params: {
    openSearch: () => void;
  };
}

function SearchTableBtn({ params }: SearchTableBtnProps) {
  return (
    <Button
      onClick={params.openSearch}
      className="btn-secondary btn-secondary--medium btn-secondary--margin-left"
    >
      {t('actionbutton.search')}
      <IconSelector svg='Search' classname='icon--Small'/>
    </Button>
  );
}

export default SearchTableBtn;
