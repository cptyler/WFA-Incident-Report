import React from 'react';
module.exports = {
  useRouter: () => ({
    push: jest.fn(),
    replace: jest.fn(),
    back: jest.fn(),
  }),
  Link: 'Link',
  Stack: Object.assign(({ children }) => <>{children}</>, { Screen: () => null }),
};
