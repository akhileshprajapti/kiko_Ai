import React, { useState, useEffect } from 'react';
import { JobDetails } from './JobCreator';
import { Edit3 } from 'lucide-react';

interface PreviewPanelProps {
  jobDetails: JobDetails;
  updateJobDetails?: (data: Partial<JobDetails>) => void;
  isEditingDescription?: boolean;
  setIsEditingDescription?: (val: boolean) => void;
}

const PreviewPanel: React.FC<PreviewPanelProps> = ({
  jobDetails,
  updateJobDetails,
  isEditingDescription,
  setIsEditingDescription
}) => {
  const [desc, setDesc] = useState(jobDetails.description);

  // New: State for editing job info fields
  const [isEditingInfo, setIsEditingInfo] = useState(false);
  const [editFields, setEditFields] = useState({
    title: jobDetails.title,
    department: jobDetails.department,
    location: jobDetails.location,
    jobType: jobDetails.jobType,
    experience: jobDetails.experience,
  });

  const [isEditingRequirements, setIsEditingRequirements] = useState(false);
  const [isEditingBenefits, setIsEditingBenefits] = useState(false);
  const [editRequirements, setEditRequirements] = useState(jobDetails.requirements || []);
  const [editBenefits, setEditBenefits] = useState(jobDetails.benefits || []);

  useEffect(() => {
    setDesc(jobDetails.description);
  }, [jobDetails.description, isEditingDescription]);

  useEffect(() => {
    setEditFields({
      title: jobDetails.title,
      department: jobDetails.department,
      location: jobDetails.location,
      jobType: jobDetails.jobType,
      experience: jobDetails.experience,
    });
  }, [jobDetails]);

  useEffect(() => {
    setEditRequirements(jobDetails.requirements || []);
  }, [jobDetails.requirements]);

  useEffect(() => {
    setEditBenefits(jobDetails.benefits || []);
  }, [jobDetails.benefits]);

  const handleSaveInfo = () => {
    updateJobDetails?.(editFields);
    setIsEditingInfo(false);
  };

  const {
    title,
    department,
    location,
    jobType,
    experience,
    description,
    responsibilities,
    requirements,
    benefits
  } = jobDetails;

  function handleSave(event: React.MouseEvent<HTMLButtonElement, MouseEvent>): void {
    event.preventDefault();
    if (updateJobDetails) {
      updateJobDetails({ description: desc });
    }
    setIsEditingDescription?.(false);
  }

  // Add this helper function at the top or inside your component
  function formatJobDescription(text: string) {
    const lines = text.split('\n').filter(line => line.trim() !== '');
    const elements: React.ReactNode[] = [];
    let bullets: React.ReactNode[] = [];

    lines.forEach((line, idx) => {
      if (/^\s*[\*\-]\s+/.test(line)) {
        // Bullet line
        const content = line.replace(/^\s*[\*\-]\s+/, '');
        if (line.trim().startsWith('*')) {
          bullets.push(<li key={idx}><strong>{content}</strong></li>);
        } else {
          bullets.push(<li key={idx}>{content}</li>);
        }
      } else {
        // If there are bullets collected, flush them as a <ul>
        if (bullets.length) {
          elements.push(<ul key={`ul-${idx}`} className="list-disc pl-5">{bullets}</ul>);
          bullets = [];
        }
        elements.push(<p key={idx}>{line}</p>);
      }
    });
    // Flush any remaining bullets
    if (bullets.length) {
      elements.push(<ul key="ul-last" className="list-disc pl-5">{bullets}</ul>);
    }
    return elements;
  }

  return (
    <div className="preview-panel h-full">
      <div className="bg-white rounded-lg shadow-sm p-6 mb-4">
        <h2 className="text-lg font-semibold text-gray-800 mb-4 font-display">Job Preview</h2>
        <div className="prose prose-sm max-w-none">
          {/* Basic job information */}
          {isEditingInfo ? (
            <div className="mb-6 space-y-2">
              <input
                className="w-full border rounded p-2 mb-2"
                placeholder="Job Title"
                value={editFields.title}
                onChange={e => setEditFields(f => ({ ...f, title: e.target.value }))}
              />
              <input
                className="w-full border rounded p-2 mb-2"
                placeholder="Department"
                value={editFields.department}
                onChange={e => setEditFields(f => ({ ...f, department: e.target.value }))}
              />
              <input
                className="w-full border rounded p-2 mb-2"
                placeholder="Location"
                value={editFields.location}
                onChange={e => setEditFields(f => ({ ...f, location: e.target.value }))}
              />
              <input
                className="w-full border rounded p-2 mb-2"
                placeholder="Job Type"
                value={editFields.jobType}
                onChange={e => setEditFields(f => ({ ...f, jobType: e.target.value }))}
              />
              <input
                className="w-full border rounded p-2 mb-2"
                placeholder="Experience"
                value={editFields.experience}
                onChange={e => setEditFields(f => ({ ...f, experience: e.target.value }))}
              />
              <button className="btn btn-primary mt-2" onClick={handleSaveInfo}>Save</button>
              <button className="btn btn-secondary mt-2 ml-2" onClick={() => setIsEditingInfo(false)}>Cancel</button>
            </div>
          ) : (
            title && (
              <div className="mb-6">
                <h3 className="text-xl font-bold text-gray-900 mb-1">{title}</h3>
                <div className="flex flex-wrap gap-2 text-sm text-gray-600">
                  {department && <span className="bg-gray-100 px-2 py-1 rounded">{department}</span>}
                  {location && <span className="bg-gray-100 px-2 py-1 rounded">{location}</span>}
                  {jobType && <span className="bg-gray-100 px-2 py-1 rounded">{jobType}</span>}
                  {experience && <span className="bg-gray-100 px-2 py-1 rounded">{experience}</span>}
                </div>
                {/* Edit Info Button */}
                {updateJobDetails && (
                  <button
                    className="btn btn-secondary flex items-center gap-2 mt-2 ml-2"
                    title="Edit job info"
                    type="button"
                    onClick={() => setIsEditingInfo(true)}
                    style={{ background: 'linear-gradient(90deg, #aec6f0, #c1a7fe)', color: '#222', border: 'none' }}
                  >
                    <Edit3 size={16} />
                    Edit
                  </button>
                )}
              </div>
            )
          )}

          {/* Job description */}
          {description && (
            <div className="mb-6">
              <h4 className="text-md font-semibold text-gray-800 mb-2">About the Role</h4>
              {isEditingDescription ? (
                <div>
                  <textarea
                    className="w-full border rounded p-2"
                    rows={8}
                    value={desc}
                    onChange={e => setDesc(e.target.value)}
                  />
                  <button className="btn btn-primary mt-2" onClick={handleSave}>Save</button>
                  <button className="btn btn-secondary mt-2 ml-2" onClick={() => setIsEditingDescription?.(false)}>Cancel</button>
                </div>
              ) : (
                <div>
                  {/* Use the formatter here */}
                  <div>{formatJobDescription(jobDetails.description)}</div>
                  {!isEditingDescription && updateJobDetails && setIsEditingDescription && (
                    <button
                      className="btn btn-tertiary mt-2"
                      title="Edit the job description"
                      onClick={() => {
                        setDesc(jobDetails.description);
                        setIsEditingDescription(true);
                      }}
                    >
                      Edit
                    </button>
                  )}
                </div>
              )}
            </div>
          )}
          
          {/* Responsibilities */}
          {responsibilities && responsibilities.length > 0 && (
            <div className="mb-6">
              <h4 className="text-md font-semibold text-gray-800 mb-2">Responsibilities</h4>
              <ul className="list-disc pl-5 space-y-1 text-gray-700">
                {responsibilities.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>
          )}
          
          {/* Requirements */}
          {requirements && requirements.length > 0 && (
            <div className="mb-6">
              <h4 className="text-md font-semibold text-gray-800 mb-2">Requirements</h4>
              {isEditingRequirements ? (
                <div>
                  <textarea
                    className="w-full border rounded p-2"
                    rows={6}
                    value={editRequirements.join('\n')}
                    onChange={e => setEditRequirements(e.target.value.split('\n'))}
                  />
                  <button
                    className="btn btn-primary mt-2"
                    onClick={() => {
                      updateJobDetails?.({ requirements: editRequirements.filter(r => r.trim() !== '') });
                      setIsEditingRequirements(false);
                    }}
                  >
                    Save
                  </button>
                  <button
                    className="btn btn-secondary mt-2 ml-2"
                    onClick={() => {
                      setEditRequirements(requirements);
                      setIsEditingRequirements(false);
                    }}
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                <div>
                  <ul className="list-disc pl-5 space-y-1 text-gray-700">
                    {requirements.map((item, index) => (
                      <li key={index}>{item}</li>
                    ))}
                  </ul>
                  {updateJobDetails && (
                    <button
                      className="btn btn-secondary flex items-center gap-2 mt-2"
                      title="Edit requirements"
                      type="button"
                      style={{ background: 'linear-gradient(90deg, #aec6f0, #c1a7fe)', color: '#222', border: 'none' }}
                      onClick={() => setIsEditingRequirements(true)}
                    >
                      <Edit3 size={16} />
                      Edit
                    </button>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Benefits */}
          {benefits && benefits.length > 0 && (
            <div className="mb-4">
              <h4 className="text-md font-semibold text-gray-800 mb-2">Benefits</h4>
              {isEditingBenefits ? (
                <div>
                  <textarea
                    className="w-full border rounded p-2"
                    rows={6}
                    value={editBenefits.join('\n')}
                    onChange={e => setEditBenefits(e.target.value.split('\n'))}
                  />
                  <button
                    className="btn btn-primary mt-2"
                    onClick={() => {
                      updateJobDetails?.({ benefits: editBenefits.filter(b => b.trim() !== '') });
                      setIsEditingBenefits(false);
                    }}
                  >
                    Save
                  </button>
                  <button
                    className="btn btn-secondary mt-2 ml-2"
                    onClick={() => {
                      setEditBenefits(benefits);
                      setIsEditingBenefits(false);
                    }}
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                <div>
                  <ul className="list-disc pl-5 space-y-1 text-gray-700">
                    {benefits.map((item, index) => (
                      <li key={index}>{item}</li>
                    ))}
                  </ul>
                  {updateJobDetails && (
                    <button
                      className="btn btn-secondary flex items-center gap-2 mt-2"
                      title="Edit benefits"
                      type="button"
                      style={{ background: 'linear-gradient(90deg, #aec6f0, #c1a7fe)', color: '#222', border: 'none' }}
                      onClick={() => setIsEditingBenefits(true)}
                    >
                      <Edit3 size={16} />
                      Edit
                    </button>
                  )}
                </div>
              )}
            </div>
          )}
          
          {/* Empty state */}
          {!title && !description && !responsibilities.length && !requirements.length && !benefits.length && (
            <div className="text-center py-8 text-gray-500">
              <p>Complete the steps to preview your job posting</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PreviewPanel;