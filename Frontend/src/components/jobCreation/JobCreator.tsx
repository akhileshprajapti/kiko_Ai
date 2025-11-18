import React, { useState } from 'react';
import ChatInterface from './ChatInterface';
import PreviewPanel from './PreviewPanel';
import ProgressIndicator from './ProgressIndicator';
import ActionControls from './ActionControls';
import { useJob } from '../../contexts/JobContext';

export interface JobDetails {
  title: string;
  department: string;
  location: string;
  jobType: string;
  experience: string;
  description: string;
  responsibilities: string[];
  requirements: string[];
  benefits: string[];
}

const defaultJobDetails: JobDetails = {
  title: '',
  department: '',
  location: '',
  jobType: '',
  experience: '',
  description: '',
  responsibilities: [],
  requirements: [],
  benefits: []
};

const JobCreator: React.FC = () => {
  const [currentStage, setCurrentStage] = useState(0);
  const [jobDetails, setJobDetails] = useState<JobDetails>(defaultJobDetails);
  const [isSaving, setIsSaving] = useState(false);
  const [isEditingDescription, setIsEditingDescription] = useState(false);
  const { addJob } = useJob();

  const stages = ['Job Info', 'Description', 'Requirements', 'Benefits', 'Review'];

  const updateJobDetails = (data: Partial<JobDetails>) => {
    setJobDetails(prev => ({ ...prev, ...data }));
  };

  const handleNextStage = () => {
    if (currentStage < stages.length - 1) {
      setCurrentStage(currentStage + 1);
    }
  };

  const handlePrevStage = () => {
    if (currentStage > 0) {
      setCurrentStage(currentStage - 1);
    }
  };

  const handleSaveDraft = () => {
    setIsSaving(true);
    
    // Simulate saving
    setTimeout(() => {
      const newJob = {
        id: Date.now().toString(),
        title: jobDetails.title || 'Untitled Job',
        location: jobDetails.location || 'Remote',
        description: jobDetails.description || 'No description provided',
        status: 'draft',
        createdAt: new Date().toISOString(),
        applicants: 0
      };
      
      addJob(newJob);
      setIsSaving(false);
      alert('Job draft saved successfully!');
    }, 1000);
  };

  const handlePublish = () => {
    setIsSaving(true);
    
    // Simulate publishing
    setTimeout(() => {
      const newJob = {
        id: Date.now().toString(),
        title: jobDetails.title || 'Untitled Job',
        location: jobDetails.location || 'Remote',
        description: jobDetails.description || 'No description provided',
        status: 'published',
        createdAt: new Date().toISOString(),
        applicants: 0
      };
      
      addJob(newJob);
      setIsSaving(false);
      alert('Job published successfully!');
    }, 1500);
  };

  return (
    <div className="flex flex-col h-full bg-white">
      <ProgressIndicator 
        stages={stages} 
        currentStage={currentStage} 
        onStageClick={setCurrentStage} 
      />
      
      <div className="flex flex-col lg:flex-row flex-1 overflow-hidden">
        <div className="lg:w-[70%] p-6 overflow-y-auto">
          <ChatInterface 
            currentStage={currentStage} 
            jobDetails={jobDetails}
            updateJobDetails={updateJobDetails}
            onNextStage={handleNextStage}
          />
        </div>
        
        <div className="lg:w-[30%] border-l border-gray-200 p-6 overflow-y-auto bg-gray-50">
          <PreviewPanel 
            jobDetails={jobDetails} 
            updateJobDetails={updateJobDetails} 
            isEditingDescription={isEditingDescription}
            setIsEditingDescription={setIsEditingDescription}
          />
        </div>
      </div>
      
      <ActionControls 
        currentStage={currentStage}
        totalStages={stages.length}
        onPrev={handlePrevStage}
        onNext={handleNextStage}
        onSaveDraft={handleSaveDraft}
        onPublish={handlePublish}
        isSaving={isSaving}
        isLastStage={currentStage === stages.length - 1}
        onEdit={() => setIsEditingDescription(true)}
      />
    </div>
  );
};

export default JobCreator;