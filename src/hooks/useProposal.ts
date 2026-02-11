import { createContext, useContext, useReducer, type Dispatch, type ReactNode } from 'react';
import React from 'react';
import type { Proposal, ProjectType, PaymentStage, ScopeItem, NoteItem } from '../types/proposal';
import { DEFAULT_ARCHITECT, DEFAULT_NOTES, DEFAULT_SCOPE_BY_TYPE, DEFAULT_CLOSING_TEXT, DEFAULT_INTRO_TEMPLATES } from '../data/defaults';
import { PAYMENT_TEMPLATES } from '../data/paymentTemplates';
import { formatDate, generateId } from '../utils/formatting';

function createInitialProposal(): Proposal {
  return {
    projectType: 'residential',
    gregorianDate: formatDate(),
    hebrewDate: '',
    architect: { ...DEFAULT_ARCHITECT },
    client: { name: '', title: 'מר', organization: '' },
    project: {
      name: '',
      location: '',
      plotDetails: '',
      gushHelka: '',
      areaSqm: null,
      areaDunam: null,
      areaUnits: null,
      zoningInfo: '',
    },
    introText: DEFAULT_INTRO_TEMPLATES.residential,
    scopeItems: DEFAULT_SCOPE_BY_TYPE.residential.map(s => ({ ...s, id: generateId() })),
    pricing: {
      totalPrice: null,
      includesVAT: false,
      perSqmOverage: null,
      overageNote: '',
    },
    paymentStages: PAYMENT_TEMPLATES.residential.map(s => ({ ...s, id: generateId() })),
    notes: DEFAULT_NOTES.map(n => ({ ...n, id: generateId() })),
    validityDays: 30,
    closingText: DEFAULT_CLOSING_TEXT,
  };
}

type Action =
  | { type: 'SET_PROJECT_TYPE'; payload: ProjectType }
  | { type: 'SET_CLIENT'; payload: Partial<Proposal['client']> }
  | { type: 'SET_PROJECT'; payload: Partial<Proposal['project']> }
  | { type: 'SET_PRICING'; payload: Partial<Proposal['pricing']> }
  | { type: 'SET_FIELD'; payload: Partial<Proposal> }
  | { type: 'SET_SCOPE_ITEMS'; payload: ScopeItem[] }
  | { type: 'SET_PAYMENT_STAGES'; payload: PaymentStage[] }
  | { type: 'SET_NOTES'; payload: NoteItem[] }
  | { type: 'RESET' };

function reducer(state: Proposal, action: Action): Proposal {
  switch (action.type) {
    case 'SET_PROJECT_TYPE': {
      const pt = action.payload;
      return {
        ...state,
        projectType: pt,
        introText: DEFAULT_INTRO_TEMPLATES[pt],
        scopeItems: DEFAULT_SCOPE_BY_TYPE[pt].map(s => ({ ...s, id: generateId() })),
        paymentStages: PAYMENT_TEMPLATES[pt].map(s => ({ ...s, id: generateId() })),
      };
    }
    case 'SET_CLIENT':
      return { ...state, client: { ...state.client, ...action.payload } };
    case 'SET_PROJECT':
      return { ...state, project: { ...state.project, ...action.payload } };
    case 'SET_PRICING':
      return { ...state, pricing: { ...state.pricing, ...action.payload } };
    case 'SET_FIELD':
      return { ...state, ...action.payload };
    case 'SET_SCOPE_ITEMS':
      return { ...state, scopeItems: action.payload };
    case 'SET_PAYMENT_STAGES':
      return { ...state, paymentStages: action.payload };
    case 'SET_NOTES':
      return { ...state, notes: action.payload };
    case 'RESET':
      return createInitialProposal();
    default:
      return state;
  }
}

const ProposalContext = createContext<{
  proposal: Proposal;
  dispatch: Dispatch<Action>;
} | null>(null);

export function ProposalProvider({ children }: { children: ReactNode }) {
  const [proposal, dispatch] = useReducer(reducer, null, createInitialProposal);

  return React.createElement(
    ProposalContext.Provider,
    { value: { proposal, dispatch } },
    children
  );
}

export function useProposal() {
  const ctx = useContext(ProposalContext);
  if (!ctx) throw new Error('useProposal must be used within ProposalProvider');
  return ctx;
}
