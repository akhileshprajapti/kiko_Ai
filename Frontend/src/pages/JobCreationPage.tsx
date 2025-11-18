import React from 'react';
import JobCreator from '../components/jobCreation/JobCreator';

const JobCreationPage: React.FC = () => {
  return (
    <div className="pt-16 flex flex-col h-screen">
      <div className="flex-grow overflow-hidden flex flex-col">
        <JobCreator />
      </div>
    </div>
  );
};

export default JobCreationPage;