import React from 'react';
import { ArrowLeft, ArrowRight, Save, Edit3, Download } from 'lucide-react';
import Button from '../shared/Button';

interface ActionControlsProps {
  currentStage: number;
  totalStages: number;
  onPrev: () => void;
  onNext: () => void;
  onSaveDraft: () => void;
  onPublish: () => void;
  onEdit: () => void;
  isSaving: boolean;
  isLastStage: boolean;
  onDownload?: () => void;
}

const ActionControls: React.FC<ActionControlsProps> = ({
  currentStage,
  totalStages,
  onPrev,
  onNext,
  onSaveDraft,
  onPublish,
  onEdit,
  isSaving,
  isLastStage,
  onDownload
}) => {
  return (
    <div className="bg-white border-t border-gray-200 py-4 px-6">
      <div className="flex justify-between items-center">
        <div>
          {currentStage > 0 && (
            <Button
              variant="tertiary"
              leftIcon={<ArrowLeft size={16} />}
              onClick={onPrev}
              disabled={isSaving}
            >
              Back
            </Button>
          )}
        </div>
        <div className="flex items-center space-x-3">
          <Button
            variant="tertiary"
            leftIcon={<Save size={16} />}
            onClick={onSaveDraft}
            isLoading={isSaving}
          >
            Save Draft
          </Button>
          {!isLastStage && (
            <Button
              variant="primary"
              rightIcon={<ArrowRight size={16} />}
              onClick={onNext}
              disabled={isSaving}
            >
              Next
            </Button>
          )}
          {isLastStage && (
            <>
              <Button
                variant="success"
                onClick={onPublish}
                isLoading={isSaving}
              >
                Publish
              </Button>
              {onDownload && (
                <Button
                  variant="secondary"
                  leftIcon={<Download size={16} />}
                  onClick={onDownload}
                  disabled={isSaving}
                >
                  Download
                </Button>
              )}
            </>
          )}
          <Button
            variant="secondary"
            leftIcon={<Edit3 size={16} />}
            onClick={onEdit}
            disabled={isSaving}
          >
            Edit
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ActionControls;