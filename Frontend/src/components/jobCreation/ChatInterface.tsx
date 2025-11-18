import React, { useState, useEffect, useRef } from "react";
import { Send, User, Bot } from "lucide-react";
import Button from "../shared/Button";
import { JobDetails } from "./JobCreator";
import { generateJobDescription } from "../../utils/apiService";

interface ChatInterfaceProps {
  currentStage: number;
  jobDetails: JobDetails;
  updateJobDetails: (data: Partial<JobDetails>) => void;
  onNextStage: (stage: number) => void;
  setCurrentStage: (stage: number) => void;
}

interface Message {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
  type?: "ai-description" | "requirements" | "benefits";
  pendingConfirm?: boolean;
}

const jobInfoFields: {
  key: keyof JobDetails | "companyName" | "companyAbout";
  prompt: string;
}[] = [
  { key: "companyName", prompt: "Please provide the name of your company." },
  {
    key: "companyAbout",
    prompt:
      "Could you briefly describe your company and its mission? (e.g., 'Your company Name' is a tech startup focused on AI-powered automation solutions.)",
  },
  {
    key: "title",
    prompt:
      "What is the official job title for this role? (e.g., Senior Software Engineer)",
  },
  {
    key: "department",
    prompt:
      "Which department or team will this position be part of? (e.g., Engineering, Marketing, Human Resources)",
  },
  {
    key: "location",
    prompt:
      "What is the primary location for this job? (e.g., New York, NY or Remote)",
  },
  {
    key: "jobType",
    prompt:
      "What type of employment does this role offer? (e.g., Full-time, Part-time, Contract, Remote)",
  },
  {
    key: "experience",
    prompt:
      "What is the required experience level for this position? (e.g., Entry-level, Mid-level, Senior, 3+ years of relevant experience)",
  },
];

const STAGE = {
  JOB_INFO: 0,
  DESCRIPTION: 1,
  REQUIREMENTS: 2,
  BENEFITS: 3,
  REVIEW: 4,
};

const ChatInterface: React.FC<ChatInterfaceProps> = ({
  currentStage,
  jobDetails,
  updateJobDetails,
  onNextStage,
  setCurrentStage,
}) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [pendingAIContent, setPendingAIContent] = useState<string | null>(null);
  const [editValue, setEditValue] = useState("");
  const [jobInfoStep, setJobInfoStep] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const chatContainerRef = useRef<HTMLDivElement>(null);

  const isJobInfoStage =
    currentStage === STAGE.JOB_INFO && jobInfoStep < jobInfoFields.length;

  useEffect(() => {
    if (isJobInfoStage) {
      setMessages([
        {
          id: Date.now().toString(),
          text: jobInfoFields[jobInfoStep].prompt,
          isUser: false,
          timestamp: new Date(),
        },
      ]);
      setInputValue("");
      setPendingAIContent(null);
      setEditValue("");
      if (inputRef.current) inputRef.current.focus();
    } else if (currentStage === STAGE.DESCRIPTION) {
      setMessages([
        {
          id: Date.now().toString(),
          text: "Generating a professional job description for your role...",
          isUser: false,
          timestamp: new Date(),
        },
      ]);
      setInputValue("");
      setPendingAIContent(null);
      setEditValue("");
    } else if (currentStage === STAGE.REQUIREMENTS) {
      setMessages([
        {
          id: Date.now().toString(),
          text: "List the requirements for this position (you can edit or confirm after submitting):",
          isUser: false,
          timestamp: new Date(),
        },
      ]);
      setInputValue("");
      setPendingAIContent(null);
      setEditValue("");
    } else if (currentStage === STAGE.BENEFITS) {
      setMessages([
        {
          id: Date.now().toString(),
          text: "List the benefits for this position (you can edit or confirm after submitting):",
          isUser: false,
          timestamp: new Date(),
        },
      ]);
      setInputValue("");
      setPendingAIContent(null);
      setEditValue("");
    } else if (currentStage === STAGE.REVIEW) {
      setMessages([
        {
          id: Date.now().toString(),
          text: "Review your job posting below. If everything looks good, you can publish or go back to edit.",
          isUser: false,
          timestamp: new Date(),
        },
      ]);
      setInputValue("");
      setPendingAIContent(null);
      setEditValue("");
    }
    // eslint-disable-next-line
  }, [currentStage, jobInfoStep]);

  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop =
        chatContainerRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  useEffect(() => {
    if (
      currentStage === STAGE.DESCRIPTION &&
      jobInfoFields
        .filter((f) => f.key !== "companyName" && f.key !== "companyAbout")
        .every((f) => jobDetails[f.key as keyof JobDetails]) &&
      !pendingAIContent &&
      !messages.some((m) => m.type === "ai-description")
    ) {
      handleAIGenerateDescription();
    }
    // eslint-disable-next-line
  }, [
    currentStage,
    jobDetails.title,
    jobDetails.department,
    jobDetails.location,
    jobDetails.jobType,
    jobDetails.experience,
  ]);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setInputValue(e.target.value);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || isTyping) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      isUser: true,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");
    setIsTyping(true);

    if (isJobInfoStage) {
      const field = jobInfoFields[jobInfoStep].key;
      updateJobDetails({ [field]: inputValue });
      setTimeout(() => {
        setIsTyping(false);
        if (jobInfoStep + 1 < jobInfoFields.length) {
          setJobInfoStep((prev) => prev + 1);
        } else {
          onNextStage(STAGE.DESCRIPTION);
        }
      }, 500);
    } else if (currentStage === STAGE.REQUIREMENTS) {
      setTimeout(() => {
        setPendingAIContent(inputValue);
        setMessages((prev) => [
          ...prev,
          {
            id: (Date.now() + 2).toString(),
            text: inputValue,
            isUser: false,
            timestamp: new Date(),
            type: "requirements",
            pendingConfirm: true,
          },
        ]);
        setIsTyping(false);
      }, 500);
    } else if (currentStage === STAGE.BENEFITS) {
      setTimeout(() => {
        setPendingAIContent(inputValue);
        setMessages((prev) => [
          ...prev,
          {
            id: (Date.now() + 2).toString(),
            text: inputValue,
            isUser: false,
            timestamp: new Date(),
            type: "benefits",
            pendingConfirm: true,
          },
        ]);
        setIsTyping(false);
      }, 500);
    }
  };

  const handleAIGenerateDescription = async () => {
    setIsTyping(true);
    try {
      const desc = await generateJobDescription({
        title: jobDetails.title,
        department: jobDetails.department,
        companyName: (jobDetails as any).companyName,
        companyAbout: (jobDetails as any).companyAbout,
      });
      setPendingAIContent(desc);
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 2).toString(),
          text: desc,
          isUser: false,
          timestamp: new Date(),
          type: "ai-description",
          pendingConfirm: true,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 2).toString(),
          text: "I'm sorry, I couldn't generate a job description at this time. Please try again later.",
          isUser: false,
          timestamp: new Date(),
        },
      ]);
    }
    setIsTyping(false);
  };

  const handleConfirmAIContent = () => {
    if (!pendingAIContent) return;
    if (messages.some((m) => m.type === "ai-description" && m.pendingConfirm)) {
      updateJobDetails({ description: pendingAIContent });
      setMessages((prev) =>
        prev.map((m) =>
          m.type === "ai-description" && m.pendingConfirm
            ? { ...m, pendingConfirm: false }
            : m
        )
      );
      setPendingAIContent(null);
      setTimeout(() => onNextStage(STAGE.REQUIREMENTS), 1000);
    } else if (
      messages.some((m) => m.type === "requirements" && m.pendingConfirm)
    ) {
      updateJobDetails({
        requirements: pendingAIContent
          .split("\n")
          .map((r) => r.trim())
          .filter(Boolean),
      });
      setMessages((prev) =>
        prev.map((m) =>
          m.type === "requirements" && m.pendingConfirm
            ? { ...m, pendingConfirm: false }
            : m
        )
      );
      setPendingAIContent(null);
      setTimeout(() => onNextStage(STAGE.BENEFITS), 1000);
    } else if (
      messages.some((m) => m.type === "benefits" && m.pendingConfirm)
    ) {
      updateJobDetails({
        benefits: pendingAIContent
          .split("\n")
          .map((b) => b.trim())
          .filter(Boolean),
      });
      setMessages((prev) =>
        prev.map((m) =>
          m.type === "benefits" && m.pendingConfirm
            ? { ...m, pendingConfirm: false }
            : m
        )
      );
      setPendingAIContent(null);
      setTimeout(() => onNextStage(STAGE.REVIEW), 1000);
    }
  };

  const handleEditAIContent = () => {
    if (!pendingAIContent) return;
    setEditValue(pendingAIContent);
  };

  const handleSaveEdit = () => {
    if (!pendingAIContent) return;
    setPendingAIContent(editValue);
    setMessages((prev) =>
      prev.map((m) => (m.pendingConfirm ? { ...m, text: editValue } : m))
    );
    setEditValue("");
  };

  function formatJobDescription(text?: string) {
    // if (!text || typeof text !== "string") {
    //   return <p>No description available.</p>;
    // }

    const lines = text.split("\n").filter((line) => line.trim() !== "");
    const elements: React.ReactNode[] = [];
    let bullets: React.ReactNode[] = [];

    lines.forEach((line, idx) => {
      if (/^\s*[\*\-]\s+/.test(line)) {
        bullets.push(<li key={idx}>{line.replace(/^\s*[\*\-]\s+/, "")}</li>);
      } else {
        if (bullets.length) {
          elements.push(
            <ul key={`ul-${idx}`} className="list-disc pl-5">
              {bullets}
            </ul>
          );
          bullets = [];
        }
        elements.push(<p key={idx}>{line}</p>);
      }
    });

    if (bullets.length) {
      elements.push(
        <ul key="ul-last" className="list-disc pl-5">
          {bullets}
        </ul>
      );
    }

    return elements;
  }

  return (
    <div className="flex flex-col h-full">
      <div ref={chatContainerRef} className="flex-1 overflow-y-auto mb-4">
        <div className="space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${
                message.isUser ? "justify-end" : "justify-start"
              }`}
            >
              <div className={`flex items-start max-w-[80%]`}>
                {!message.isUser && (
                  <div className="flex-shrink-0 mr-3 mt-1">
                    <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-primary">
                      <Bot size={16} />
                    </div>
                  </div>
                )}
                <div
                  className={`rounded-lg p-4 ${
                    message.isUser
                      ? "bg-white text-gray-800 border border-gray-200 rounded-tr-none"
                      : "bg-blue-50 text-gray-800 rounded-tl-none"
                  }`}
                >
                  {message.type === "ai-description" ? (
                    <div>{formatJobDescription(message.text || "")}</div>
                  ) : (
                    <p className="whitespace-pre-line">{message.text}</p>
                  )}
                  <div className={`text-xs mt-1 text-gray-500`}>
                    {message.timestamp.toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </div>
                  {message.pendingConfirm && !editValue && (
                    <div className="flex gap-2 mt-2">
                      <Button
                        variant="primary"
                        size="sm"
                        onClick={handleConfirmAIContent}
                      >
                        Confirm
                      </Button>
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={handleEditAIContent}
                      >
                        Edit
                      </Button>
                    </div>
                  )}
                  {message.pendingConfirm && editValue && (
                    <div className="mt-2">
                      <textarea
                        className="w-full border rounded p-2 mb-2"
                        rows={5}
                        value={editValue}
                        onChange={handleInputChange}
                      />
                      <Button
                        variant="primary"
                        size="sm"
                        onClick={handleSaveEdit}
                      >
                        Save Edit
                      </Button>
                    </div>
                  )}
                </div>
                {message.isUser && (
                  <div className="flex-shrink-0 ml-3 mt-1">
                    <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-gray-600">
                      <User size={16} />
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
          {isTyping && (
            <div className="flex justify-start">
              <div className="flex items-start max-w-[80%]">
                <div className="flex-shrink-0 mr-3 mt-1">
                  <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-primary">
                    <Bot size={16} />
                  </div>
                </div>
                <div className="bg-blue-50 text-gray-800 rounded-lg rounded-tl-none p-4">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                    <div
                      className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                      style={{ animationDelay: "0.2s" }}
                    ></div>
                    <div
                      className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                      style={{ animationDelay: "0.4s" }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
      {(isJobInfoStage ||
        currentStage === STAGE.REQUIREMENTS ||
        currentStage === STAGE.BENEFITS) && (
        <form onSubmit={handleSubmit} className="flex space-x-2">
          {(isJobInfoStage ||
            currentStage === STAGE.REQUIREMENTS ||
            currentStage === STAGE.BENEFITS) &&
            (currentStage === STAGE.REQUIREMENTS ||
            currentStage === STAGE.BENEFITS ? (
              <textarea
                className="flex-1 border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                rows={4}
                placeholder={
                  currentStage === STAGE.REQUIREMENTS
                    ? "Enter requirements (one per line)..."
                    : "Enter benefits (one per line)..."
                }
                value={inputValue}
                onChange={handleInputChange}
                disabled={isTyping || !!pendingAIContent}
              />
            ) : (
              <input
                ref={inputRef}
                type="text"
                placeholder={jobInfoFields[jobInfoStep].prompt
                  .replace("What", "Enter")
                  .replace("Which", "Enter")
                  .replace("Where", "Enter")
                  .replace("?", "...")}
                className="flex-1 border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                value={inputValue}
                onChange={handleInputChange}
                disabled={isTyping || !!pendingAIContent}
              />
            ))}
          <Button
            type="submit"
            variant="primary"
            rightIcon={<Send size={16} />}
            disabled={!inputValue.trim() || isTyping || !!pendingAIContent}
          >
            Send
          </Button>
          {/* Skip button for Requirements and Benefits */}
          {(currentStage === STAGE.REQUIREMENTS ||
            currentStage === STAGE.BENEFITS) && (
            <Button
              type="button"
              variant="secondary"
              onClick={() => {
                if (currentStage === STAGE.REQUIREMENTS) {
                  updateJobDetails({ requirements: [] });
                  onNextStage(STAGE.BENEFITS);
                } else if (currentStage === STAGE.BENEFITS) {
                  updateJobDetails({ benefits: [] });
                  onNextStage(STAGE.REVIEW);
                }
              }}
              disabled={isTyping || !!pendingAIContent}
            >
              Skip
            </Button>
          )}
        </form>
      )}
    </div>
  );
};

export default ChatInterface;
