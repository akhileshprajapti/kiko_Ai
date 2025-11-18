import React, { useRef } from 'react';
import { Download, Printer, Share2 } from 'lucide-react';
import { saveAs } from 'file-saver';
import { jsPDF } from 'jspdf';
import * as docx from 'docx';
import Button from '../components/shared/Button';
import PropTypes from 'prop-types';

interface JobDetails {
  title?: string;
  companyName?: string;
  companyAbout?: string;
  department?: string;
  location?: string;
  jobType?: string;
  experience?: string;
  description?: string;
  requirements?: string[];
  benefits?: string[];
}

interface PublishPageProps {
  jobDetails: JobDetails;
}

const PublishPage: React.FC<PublishPageProps> = ({ jobDetails }) => {
  const printRef = useRef<HTMLDivElement>(null);

  // Download as PDF
  const handleDownloadPDF = () => {
    const doc = new jsPDF();
    doc.setFontSize(14);
    doc.text(`Job Title: ${jobDetails.title || ''}`, 10, 10);
    doc.text(`Company: ${jobDetails.companyName || ''}`, 10, 20);
    doc.text(`About: ${jobDetails.companyAbout || ''}`, 10, 30);
    doc.text(`Department: ${jobDetails.department || ''}`, 10, 40);
    doc.text(`Location: ${jobDetails.location || ''}`, 10, 50);
    doc.text(`Job Type: ${jobDetails.jobType || ''}`, 10, 60);
    doc.text(`Experience: ${jobDetails.experience || ''}`, 10, 70);
    doc.text('Description:', 10, 80);
    doc.text(jobDetails.description || '', 10, 90, { maxWidth: 180 });
    let y = 110;
    if (jobDetails.requirements?.length) {
      doc.text('Requirements:', 10, y);
      jobDetails.requirements.forEach((req, i) => {
        doc.text(`- ${req}`, 15, y + 10 + i * 10);
      });
      y = y + 10 + jobDetails.requirements.length * 10;
    }
    if (jobDetails.benefits?.length) {
      doc.text('Benefits:', 10, y);
      jobDetails.benefits.forEach((ben, i) => {
        doc.text(`- ${ben}`, 15, y + 10 + i * 10);
      });
    }
    doc.save(`${jobDetails.title || 'Job'}-JD.pdf`);
  };

  // Download as DOCX
  const handleDownloadDocx = async () => {
    const { Document, Packer, Paragraph } = docx;
    const doc = new Document({
      sections: [
        {
          properties: {},
          children: [
            new Paragraph({ text: `Job Title: ${jobDetails.title || ''}`, heading: 'Heading1' }),
            new Paragraph({ text: `Company: ${jobDetails.companyName || ''}` }),
            new Paragraph({ text: `About: ${jobDetails.companyAbout || ''}` }),
            new Paragraph({ text: `Department: ${jobDetails.department || ''}` }),
            new Paragraph({ text: `Location: ${jobDetails.location || ''}` }),
            new Paragraph({ text: `Job Type: ${jobDetails.jobType || ''}` }),
            new Paragraph({ text: `Experience: ${jobDetails.experience || ''}` }),
            new Paragraph({ text: 'Description:', heading: 'Heading2' }),
            new Paragraph({ text: jobDetails.description || '' }),
            ...(jobDetails.requirements?.length
              ? [
                  new Paragraph({ text: 'Requirements:', heading: 'Heading2' }),
                  ...jobDetails.requirements.map(
                    (req) => new Paragraph({ text: `• ${req}` })
                  ),
                ]
              : []),
            ...(jobDetails.benefits?.length
              ? [
                  new Paragraph({ text: 'Benefits:', heading: 'Heading2' }),
                  ...jobDetails.benefits.map(
                    (ben) => new Paragraph({ text: `• ${ben}` })
                  ),
                ]
              : []),
          ],
        },
      ],
    });
    const blob = await Packer.toBlob(doc);
    saveAs(blob, `${jobDetails.title || 'Job'}-JD.docx`);
  };

  // Print
  const handlePrint = () => {
    if (printRef.current) {
      const printContents = printRef.current.innerHTML;
      const win = window.open('', '', 'height=700,width=900');
      if (win) {
        win.document.write('<html><head><title>Print Job Description</title>');
        win.document.write('</head><body >');
        win.document.write(printContents);
        win.document.write('</body></html>');
        win.document.close();
        win.print();
      }
    }
  };

  // Share (Web Share API)
  const handleShare = async () => {
    const shareText = `Job Title: ${jobDetails.title}\nCompany: ${jobDetails.companyName}\n\n${jobDetails.description}`;
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${jobDetails.title} at ${jobDetails.companyName}`,
          text: shareText,
        });
      } catch (err) {
        alert('Share cancelled or failed.');
      }
    } else {
      alert('Sharing is not supported in this browser.');
    }
  };

  return (
    <div className="max-w-2xl mx-auto bg-white rounded-lg shadow p-8 mt-8">
      <h2 className="text-2xl font-bold mb-4">Publish Job Description</h2>
      <div ref={printRef} className="mb-6">
        <h3 className="text-xl font-semibold">{jobDetails.title}</h3>
        <p className="text-gray-700 mb-2"><strong>Company:</strong> {jobDetails.companyName}</p>
        <p className="text-gray-700 mb-2"><strong>About:</strong> {jobDetails.companyAbout}</p>
        <p className="text-gray-700 mb-2"><strong>Department:</strong> {jobDetails.department}</p>
        <p className="text-gray-700 mb-2"><strong>Location:</strong> {jobDetails.location}</p>
        <p className="text-gray-700 mb-2"><strong>Job Type:</strong> {jobDetails.jobType}</p>
        <p className="text-gray-700 mb-2"><strong>Experience:</strong> {jobDetails.experience}</p>
        <div className="mt-4">
          <h4 className="font-semibold">Description</h4>
          <p>{jobDetails.description}</p>
        </div>
        {Array.isArray(jobDetails.requirements) && jobDetails.requirements.length > 0 && (
          <div className="mt-4">
            <h4 className="font-semibold">Requirements</h4>
            <ul className="list-disc pl-5">
              {jobDetails.requirements.map((req, idx) => (
                <li key={idx}>{req}</li>
              ))}
            </ul>
          </div>
        )}
        {Array.isArray(jobDetails.benefits) && jobDetails.benefits.length > 0 && (
          <div className="mt-4">
            <h4 className="font-semibold">Benefits</h4>
            <ul className="list-disc pl-5">
              {jobDetails.benefits.map((ben, idx) => (
                <li key={idx}>{ben}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
      <div className="flex flex-wrap gap-3">
        <Button variant="primary" leftIcon={<Printer size={18} />} onClick={handlePrint}>
          Print
        </Button>
        <Button variant="secondary" leftIcon={<Download size={18} />} onClick={handleDownloadPDF}>
          Download PDF
        </Button>
        <Button variant="secondary" leftIcon={<Download size={18} />} onClick={handleDownloadDocx}>
          Download DOCX
        </Button>
        <Button variant="secondary" leftIcon={<Share2 size={18} />} onClick={handleShare}>
          Share
        </Button>
      </div>
    </div>
  );
};

PublishPage.propTypes = {
  jobDetails: PropTypes.object.isRequired,
};

export default PublishPage;
