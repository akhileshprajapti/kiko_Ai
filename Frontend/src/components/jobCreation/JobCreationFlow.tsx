import React, { useState } from 'react';
import ChatInterface from './ChatInterface';
import PreviewPanel from './PreviewPanel';
import PublishPage from '../../pages/Publish'; // Adjust path if needed
import ActionControls from './ActionControls'; // Import ActionControls component

const STAGE = {
  JOB_INFO: 0,
  DESCRIPTION: 1,
  REQUIREMENTS: 2,
  BENEFITS: 3,
  REVIEW: 4,
  PUBLISH: 5
};

const JobCreationFlow = () => {
  const [currentStage, setCurrentStage] = useState(0);
  type JobDetails = {
    title: string;
    department: string;
    location: string;
    jobType: string;
    description: string;
    requirements: string[];
    benefits: string[];
    salary: string;
    experience: string;
    responsibilities: string[];
    // Add any other required fields from JobDetails here with appropriate types
  };

  const [jobDetails, setJobDetails] = useState<JobDetails>({
    title: '',
    department: '',
    location: '',
    jobType: '',
    description: '',
    requirements: [],
    benefits: [],
    salary: '',
    experience: '', // Added missing property
    responsibilities: [], // Added missing property, assuming it's an array
    // Add any other required fields from JobDetails here with appropriate default values
  });
  const [isSaving, setIsSaving] = useState(false); // Add isSaving state

  const handlePublish = () => {
    setCurrentStage(STAGE.PUBLISH); // <-- This will show the Publish page
  };

  return (
    <>
      {currentStage !== STAGE.PUBLISH && (
        <>
          <ChatInterface
            currentStage={currentStage}
            jobDetails={jobDetails}
            updateJobDetails={data => setJobDetails(prev => ({ ...prev, ...data }))}
            onNextStage={setCurrentStage}
            setCurrentStage={setCurrentStage}
          />
          <PreviewPanel
            jobDetails={jobDetails}
            updateJobDetails={data => setJobDetails(prev => ({ ...prev, ...data }))}
          />
          <ActionControls
            currentStage={currentStage}
            totalStages={Object.keys(STAGE).length - 1}
            onPrev={() => setCurrentStage(currentStage - 1)}
            onNext={() => setCurrentStage(currentStage + 1)}
            onSaveDraft={() => {/* your save draft logic */}}
            onPublish={handlePublish} // This sets stage to PUBLISH
            onEdit={() => {/* your edit logic */}}
            isSaving={isSaving}
            isLastStage={currentStage === STAGE.REVIEW} // Only true on Review step!
            onDownload={() => setCurrentStage(STAGE.PUBLISH)} // This opens the Publish page
          />
        </>
      )}
      {currentStage === STAGE.PUBLISH && (
        <PublishPage jobDetails={jobDetails} />
      )}
    </>
  );
};

export default JobCreationFlow;