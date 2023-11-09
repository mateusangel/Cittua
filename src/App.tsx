import { StyledEngineProvider } from '@mui/material/styles';

import MainRoutes from './routes';
import './css/styles.scss';

function App() {
  return (
      <StyledEngineProvider injectFirst>
        <MainRoutes/>
      </StyledEngineProvider>
  )
}

export default App
