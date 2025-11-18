import React, { createContext, useContext, useState, ReactNode } from 'react';

interface Job {
  id: string;
  title: string;
  location: string;
  description: string;
  status: 'draft' | 'published' | 'reviewing';
  createdAt: string;
  applicants: number;
}

interface JobContextType {
  jobs: Job[];
  addJob: (job: Job) => void;
  updateJob: (id: string, updatedJob: Partial<Job>) => void;
  deleteJob: (id: string) => void;
}

const JobContext = createContext<JobContextType | undefined>(undefined);

export const useJob = () => {
  const context = useContext(JobContext);
  if (!context) {
    throw new Error('useJob must be used within a JobProvider');
  }
  return context;
};

export const JobProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [jobs, setJobs] = useState<Job[]>([
    {
      id: '1',
      title: 'Senior Software Engineer',
      location: 'Remote',
      description: 'We are looking for a senior software engineer to join our team and help build our next generation of products.',
      status: 'published',
      createdAt: '2023-06-15T10:00:00.000Z',
      applicants: 12
    },
    {
      id: '2',
      title: 'Product Designer',
      location: 'New York, NY',
      description: 'Seeking a talented product designer to create beautiful, intuitive interfaces for our SaaS platform.',
      status: 'draft',
      createdAt: '2023-06-18T14:30:00.000Z',
      applicants: 0
    },
    {
      id: '3',
      title: 'Marketing Manager',
      location: 'San Francisco, CA',
      description: 'Join our marketing team to lead campaigns and drive growth for our expanding product line.',
      status: 'reviewing',
      createdAt: '2023-06-10T09:15:00.000Z',
      applicants: 8
    }
  ]);

  const addJob = (job: Job) => {
    setJobs([...jobs, job]);
  };

  const updateJob = (id: string, updatedJob: Partial<Job>) => {
    setJobs(
      jobs.map((job) => (job.id === id ? { ...job, ...updatedJob } : job))
    );
  };

  const deleteJob = (id: string) => {
    setJobs(jobs.filter((job) => job.id !== id));
  };

  return (
    <JobContext.Provider value={{ jobs, addJob, updateJob, deleteJob }}>
      {children}
    </JobContext.Provider>
  );
};