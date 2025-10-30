# PostHog Analytics Setup

This project is configured with PostHog for analytics and event tracking.

## Environment Variables

Create a `.env` file in the root directory with the following variables:

```env
# PostHog Configuration
VITE_PUBLIC_POSTHOG_KEY=phc-your-project-key-here
VITE_PUBLIC_POSTHOG_HOST=https://app.posthog.com
```

## Getting Your PostHog Key

1. Sign up for PostHog at [posthog.com](https://posthog.com)
2. Create a new project
3. Go to Project Settings → API Keys
4. Copy your Project API Key (starts with `phc-`)
5. Replace `phc-your-project-key-here` in your `.env` file

## Usage

### Basic Event Tracking

```tsx
import { usePostHogTracking } from '../hooks/usePostHogTracking';

const MyComponent = () => {
  const { trackEvent, trackButtonClick } = usePostHogTracking();

  const handleClick = () => {
    trackButtonClick('my_button', {
      section: 'header',
      action: 'navigation'
    });
  };

  return <button onClick={handleClick}>Click me</button>;
};
```

### Direct Event Tracking (without hooks)

```tsx
import { trackEventDirect, trackButtonClickDirect } from '../hooks/usePostHogTracking';

// In event handlers or utility functions
const handleDirectClick = () => {
  trackButtonClickDirect('direct_button', {
    context: 'utility_function'
  });
};
```

### Available Tracking Methods

- `trackEvent(eventName, properties)` - Track custom events
- `trackButtonClick(buttonName, properties)` - Track button clicks
- `trackFormSubmit(formName, properties)` - Track form submissions
- `trackDownload(fileName, fileType)` - Track file downloads
- `trackExternalLink(url, linkText)` - Track external link clicks
- `trackPageView(pageName)` - Track page views
- `identifyUser(userId, properties)` - Identify users
- `setUserProperties(properties)` - Set user properties

## Common Event Types for Insights

### User Engagement
```tsx
trackEvent('user_engagement', {
  engagement_type: 'scroll',
  scroll_depth: 75,
  time_on_page: 120
});
```

### Feature Usage
```tsx
trackEvent('feature_used', {
  feature_name: 'search',
  search_query: 'hyperloop',
  results_count: 5
});
```

### Conversion Events
```tsx
trackEvent('conversion', {
  conversion_type: 'email_signup',
  source: 'newsletter_popup',
  value: 1
});
```

### Error Tracking
```tsx
trackEvent('error_occurred', {
  error_type: 'javascript_error',
  error_message: 'Cannot read property of undefined',
  page_url: window.location.href
});
```

## Debugging

In development mode, PostHog will log events to the console. Check the browser console for:
- "PostHog loaded successfully" - Confirms PostHog initialization
- Event tracking logs with event names and properties

## Production Considerations

- Remove debug logging in production
- Ensure your PostHog key is properly secured
- Consider implementing user consent for GDPR compliance
- Set up proper event naming conventions for your team

## Troubleshooting

### PostHog not initializing
- Check that `VITE_PUBLIC_POSTHOG_KEY` is set correctly
- Verify the key starts with `phc-`
- Check browser console for initialization errors

### Events not appearing in PostHog
- Ensure you're using the correct project key
- Check that events are being captured (look for console logs in dev mode)
- Verify your PostHog project is active

### Router context errors
- Make sure `usePostHogTracking` is called within a component that's inside the Router context
- Use the `AppContent` component pattern shown in `App.tsx`


