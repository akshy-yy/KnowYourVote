import { createContext, useContext, useReducer, useEffect } from 'react';

const AppContext = createContext();

const API = '/api';

const initialState = {
  user: null,
  journeySteps: [],
  onboardingComplete: false,
  simulationCount: 0,
  accessibility: { largeText: false, highContrast: false },
  loading: false,
};

function reducer(state, action) {
  switch (action.type) {
    case 'SET_USER':
      return { ...state, user: action.payload, onboardingComplete: !!action.payload };
    case 'SET_JOURNEY':
      return { ...state, journeySteps: action.payload };
    case 'COMPLETE_STEP': {
      const steps = state.journeySteps.map(s =>
        s.step_id === action.payload ? { ...s, completed: 1 } : s
      );
      return { ...state, journeySteps: steps };
    }
    case 'SET_SIM_COUNT':
      return { ...state, simulationCount: action.payload };
    case 'TOGGLE_LARGE_TEXT':
      return { ...state, accessibility: { ...state.accessibility, largeText: !state.accessibility.largeText } };
    case 'TOGGLE_HIGH_CONTRAST':
      return { ...state, accessibility: { ...state.accessibility, highContrast: !state.accessibility.highContrast } };
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    case 'RESET':
      return { ...initialState };
    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState, () => {
    try {
      const saved = localStorage.getItem('knowyourvote_state');
      if (saved) {
        const parsed = JSON.parse(saved);
        return { ...initialState, ...parsed };
      }
    } catch {}
    return initialState;
  });

  useEffect(() => {
    localStorage.setItem('knowyourvote_state', JSON.stringify({
      user: state.user,
      journeySteps: state.journeySteps,
      onboardingComplete: state.onboardingComplete,
      simulationCount: state.simulationCount,
      accessibility: state.accessibility,
    }));
  }, [state]);

  useEffect(() => {
    if (state.accessibility.largeText) {
      document.body.classList.add('large-text');
    } else {
      document.body.classList.remove('large-text');
    }
    if (state.accessibility.highContrast) {
      document.body.classList.add('high-contrast');
    } else {
      document.body.classList.remove('high-contrast');
    }
  }, [state.accessibility]);

  const createUser = async (userData) => {
    try {
      const res = await fetch(`${API}/users`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData),
      });
      const user = await res.json();
      dispatch({ type: 'SET_USER', payload: user });
      const jRes = await fetch(`${API}/journey/${user.id}`);
      const journey = await jRes.json();
      dispatch({ type: 'SET_JOURNEY', payload: journey });
      return user;
    } catch (err) {
      console.error('API error, using local state:', err);
      dispatch({ type: 'SET_USER', payload: { ...userData, id: Date.now() } });
      const steps = ['register', 'verify', 'voter_list', 'polling_day', 'counting', 'results'];
      const journey = steps.map((s, i) => ({
        step_id: s, completed: userData.registration_status === 'registered' && i <= 2 ? 1 :
          userData.registration_status === 'applied' && i === 0 ? 1 : 0
      }));
      dispatch({ type: 'SET_JOURNEY', payload: journey });
      return userData;
    }
  };

  const completeStep = async (stepId) => {
    dispatch({ type: 'COMPLETE_STEP', payload: stepId });
    if (state.user?.id) {
      try {
        await fetch(`${API}/journey/${state.user.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ step_id: stepId, completed: true }),
        });
      } catch {}
    }
  };

  const recordSimulation = async (partyVoted) => {
    dispatch({ type: 'SET_SIM_COUNT', payload: state.simulationCount + 1 });
    if (state.user?.id) {
      try {
        await fetch(`${API}/simulation/${state.user.id}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ completed: true, party_voted: partyVoted }),
        });
      } catch {}
    }
  };

  const resetProgress = () => {
    localStorage.removeItem('knowyourvote_state');
    dispatch({ type: 'RESET' });
  };

  return (
    <AppContext.Provider value={{
      state, dispatch, createUser, completeStep, recordSimulation, resetProgress
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}
