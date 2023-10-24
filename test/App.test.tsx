//import '@testing-library/jest-dom'
import { render } from '@testing-library/react';
import { describe, expect, test } from 'vitest'
import { BrowserRouter } from 'react-router-dom';

import App from '../src/App';

describe('App test', () => {
  test('renders MainRoutes component with default login', () => {
    const { container } = render(<App />,  {wrapper: BrowserRouter});

    expect(container.getElementsByClassName('c-login-page').length).toBe(1);
  });
});
