import React from 'react';
import { render, RenderOptions, userEvent } from '@testing-library/react-native';
import { useIncidentStore } from '../../store/incidentStore';

// Reset the entire global Zustant store back to initial configs before any sequence runs
const resetStore = () => {
  useIncidentStore.getState().resetIncident();
  useIncidentStore.setState({ pastReports: [] });
};

// Custom render wrapper that could potentially inject ThemeProviders or specific Contexts
const customRender = (
  ui: React.ReactElement,
  options?: Omit<RenderOptions, 'wrapper'>
) => {
  return render(ui, { ...options });
};

// Re-export everything from testing-library natively
export * from '@testing-library/react-native';

// Export an augmented userAction pipeline that delays gracefully 
export const userAction = userEvent.setup();

// Export the specialized harness renders
export { customRender as render, resetStore };
