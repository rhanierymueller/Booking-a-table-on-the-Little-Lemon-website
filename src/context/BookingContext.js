import { createContext, useContext, useReducer } from 'react'

export const BookingContext = createContext()

const initialState = {
  availableTimes: [],
  confirmedBooking: null,
}

function timesReducer(state, action) {
  switch (action.type) {
    case 'UPDATE_TIMES':
      return { ...state, availableTimes: action.payload }
    case 'CONFIRM_BOOKING':
      return { ...state, confirmedBooking: action.payload }
    default:
      return state
  }
}

function initializeTimes() {
  const today = new Date().toISOString().split('T')[0]
  if (typeof fetchAPI !== 'undefined') {
    return fetchAPI(new Date())
  }
  return ['17:00', '18:00', '19:00', '20:00', '21:00', '22:00']
}

export function BookingProvider({ children }) {
  const [state, dispatch] = useReducer(timesReducer, initialState, () => {
    const times = initializeTimes()
    return { ...initialState, availableTimes: times }
  })

  function updateTimes(date) {
    if (typeof fetchAPI !== 'undefined') {
      const times = fetchAPI(new Date(date))
      dispatch({ type: 'UPDATE_TIMES', payload: times })
    } else {
      dispatch({ type: 'UPDATE_TIMES', payload: ['17:00', '18:00', '19:00', '20:00', '21:00', '22:00'] })
    }
  }

  function confirmBooking(formData) {
    if (typeof submitAPI !== 'undefined') {
      const success = submitAPI(formData)
      if (success) {
        dispatch({ type: 'CONFIRM_BOOKING', payload: formData })
        return true
      }
      return false
    }
    dispatch({ type: 'CONFIRM_BOOKING', payload: formData })
    return true
  }

  return (
    <BookingContext.Provider value={{ state, updateTimes, confirmBooking }}>
      {children}
    </BookingContext.Provider>
  )
}

export function useBooking() {
  const context = useContext(BookingContext)
  if (!context) {
    throw new Error('useBooking must be used within a BookingProvider')
  }
  return context
}
