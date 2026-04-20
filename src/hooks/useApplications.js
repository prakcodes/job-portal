import { useApplicationContext } from '../context/ApplicationContext';

/**
 * Provides application state and CRUD helpers from context.
 * @returns {*}
 */
export default function useApplications() {
  return useApplicationContext();
}
