import React from 'react';

// Define types for the component's props
interface SampleModelTestProps {
  isVisible: boolean;  // Controls the visibility of the modal
  onClose: () => void; // Function to close the modal
}

const SampleModelTest: React.FC<SampleModelTestProps> = ({ isVisible, onClose }) => {
  // If the modal is not visible, return null to prevent rendering
  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 bg-opacity-25 backdrop-blur-sm flex justify-center items-center">
      <div className="w-[600px] bg-white p-4 rounded-lg relative border-2 border-gray-500 shadow-lg">
        {/* Close button */}
        <button
          className="text-blue-400 text-xl absolute top-2 right-2"
          onClick={onClose} // Call the onClose function when the button is clicked
          aria-label="Close modal" // Accessibility label for the button
        >
          X
        </button>
        {/* Modal content */}
        <div className="bg-white p-2 rounded">Model Content</div>
      </div>
    </div>
  );
};

export default SampleModelTest;
