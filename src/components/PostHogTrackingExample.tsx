import React from 'react';
import { usePostHogTracking } from '../hooks/usePostHogTracking';

// Example component showing how to track various events
const PostHogTrackingExample = () => {
  const { 
    trackButtonClick, 
    trackFormSubmit, 
    trackDownload, 
    trackExternalLink,
    trackEvent 
  } = usePostHogTracking();

  const handleButtonClick = () => {
    trackButtonClick('example_button', {
      section: 'hero',
      action: 'learn_more'
    });
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    trackFormSubmit('contact_form', {
      form_fields: ['name', 'email', 'message'],
      submission_time: new Date().toISOString()
    });
  };

  const handleDownload = () => {
    trackDownload('corporate_packet.pdf', 'pdf');
  };

  const handleExternalLink = () => {
    trackExternalLink('https://example.com', 'External Resource');
  };

  const handleCustomEvent = () => {
    trackEvent('custom_insight_event', {
      event_category: 'engagement',
      event_action: 'user_interaction',
      event_label: 'special_feature',
      value: 1
    });
  };

  return (
    <div className="p-4 space-y-4">
      <h2 className="text-2xl font-bold">PostHog Tracking Examples</h2>
      
      <div className="space-y-2">
        <button 
          onClick={handleButtonClick}
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          Track Button Click
        </button>
        
        <button 
          onClick={handleDownload}
          className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
        >
          Track Download
        </button>
        
        <button 
          onClick={handleExternalLink}
          className="px-4 py-2 bg-purple-500 text-white rounded hover:bg-purple-600"
        >
          Track External Link
        </button>
        
        <button 
          onClick={handleCustomEvent}
          className="px-4 py-2 bg-orange-500 text-white rounded hover:bg-orange-600"
        >
          Track Custom Event
        </button>
      </div>

      <form onSubmit={handleFormSubmit} className="space-y-2">
        <input 
          type="text" 
          placeholder="Name" 
          className="w-full p-2 border rounded"
        />
        <input 
          type="email" 
          placeholder="Email" 
          className="w-full p-2 border rounded"
        />
        <textarea 
          placeholder="Message" 
          className="w-full p-2 border rounded"
        />
        <button 
          type="submit"
          className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
        >
          Submit Form (Tracked)
        </button>
      </form>
    </div>
  );
};

export default PostHogTrackingExample;


