import React, { createContext, useContext, useState, useCallback } from 'react';
import LeadModal from './LeadModal';

const LeadCtx = createContext(null);

export function LeadProvider({ children }) {
  const [state, setState] = useState({ open: false, plan: 'unknown', source: 'unknown', variant: 'lead', title: null, subtitle: null });

  const openLead = useCallback((opts = {}) => {
    setState({ open: true, plan: 'unknown', source: 'unknown', variant: 'lead', title: null, subtitle: null, ...opts });
  }, []);

  const close = useCallback(() => setState((s) => ({ ...s, open: false })), []);

  return (
    <LeadCtx.Provider value={{ openLead }}>
      {children}
      <LeadModal open={state.open} onClose={close} plan={state.plan} source={state.source} variant={state.variant} title={state.title} subtitle={state.subtitle} />
    </LeadCtx.Provider>
  );
}

export function useLead() {
  const ctx = useContext(LeadCtx);
  if (!ctx) throw new Error('useLead must be used inside LeadProvider');
  return ctx;
}
