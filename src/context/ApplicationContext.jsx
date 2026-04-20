import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';
import { fetchMockJobs } from '../services/api';
import { buildSeedApplications } from '../utils/helpers';

const ApplicationContext = createContext(null);
const APPLICATIONS_KEY = 'smart-job-tracker-applications';
const SEEDED_KEY = 'smart-job-tracker-seeded';

export function ApplicationProvider({ children }) {
  const [applications, setApplications] = useLocalStorage(APPLICATIONS_KEY, []);
  const [hasSeeded, setHasSeeded] = useLocalStorage(SEEDED_KEY, false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (hasSeeded || applications.length > 0) {
      return;
    }

    let active = true;

    async function seedApplications() {
      setLoading(true);

      try {
        const mockJobs = await fetchMockJobs();
        if (!active) {
          return;
        }

        setApplications(buildSeedApplications(mockJobs));
        setHasSeeded(true);
      } catch {
        if (!active) {
          return;
        }

        setApplications(buildSeedApplications());
        setHasSeeded(true);
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    seedApplications();

    return () => {
      active = false;
    };
  }, [applications.length, hasSeeded, setApplications, setHasSeeded]);

  /** Adds a new job application to the tracker. */
  const addApplication = useCallback(
    (application) => {
      setApplications((currentApplications) => [application, ...currentApplications]);
    },
    [setApplications],
  );

  /** Updates a job application by id. */
  const updateApplication = useCallback(
    (id, updates) => {
      setApplications((currentApplications) =>
        currentApplications.map((application) =>
          application.id === id ? { ...application, ...updates } : application,
        ),
      );
    },
    [setApplications],
  );

  /** Deletes a job application by id. */
  const deleteApplication = useCallback(
    (id) => {
      setApplications((currentApplications) =>
        currentApplications.filter((application) => application.id !== id),
      );
    },
    [setApplications],
  );

  /** Toggles the bookmarked state for a job application. */
  const toggleBookmark = useCallback(
    (id) => {
      setApplications((currentApplications) =>
        currentApplications.map((application) =>
          application.id === id
            ? { ...application, bookmarked: !application.bookmarked }
            : application,
        ),
      );
    },
    [setApplications],
  );

  const value = useMemo(
    () => ({
      applications,
      loading,
      addApplication,
      updateApplication,
      deleteApplication,
      toggleBookmark,
    }),
    [addApplication, applications, deleteApplication, loading, toggleBookmark, updateApplication],
  );

  return <ApplicationContext.Provider value={value}>{children}</ApplicationContext.Provider>;
}

export function useApplicationContext() {
  const context = useContext(ApplicationContext);

  if (!context) {
    throw new Error('useApplicationContext must be used within an ApplicationProvider');
  }

  return context;
}
