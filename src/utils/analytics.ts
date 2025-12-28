import { analytics } from '../config/firebase'
import { logEvent, EventParams } from 'firebase/analytics'

/**
 * Track a custom analytics event
 * @param eventName - Name of the event (e.g., 'button_click', 'page_view')
 * @param eventParams - Optional parameters for the event
 */
export const trackEvent = (eventName: string, eventParams?: EventParams) => {
  if (analytics) {
    logEvent(analytics, eventName, eventParams)
  } else {
    // Fallback for development or when analytics is not available
    if (import.meta.env.DEV) {
      console.log('Analytics Event:', eventName, eventParams)
    }
  }
}

/**
 * Track page views
 * @param pageName - Name of the page
 * @param pageTitle - Title of the page
 */
export const trackPageView = (pageName: string, pageTitle?: string) => {
  trackEvent('page_view', {
    page_name: pageName,
    page_title: pageTitle || pageName,
  })
}

/**
 * Track button clicks
 * @param buttonName - Name/ID of the button
 * @param location - Where the button is located
 */
export const trackButtonClick = (buttonName: string, location?: string) => {
  trackEvent('button_click', {
    button_name: buttonName,
    location: location || 'unknown',
  })
}

/**
 * Track form submissions
 * @param formName - Name of the form
 * @param success - Whether the submission was successful
 */
export const trackFormSubmit = (formName: string, success: boolean = true) => {
  trackEvent('form_submit', {
    form_name: formName,
    success: success,
  })
}

/**
 * Track link clicks
 * @param linkUrl - URL of the link
 * @param linkText - Text of the link
 */
export const trackLinkClick = (linkUrl: string, linkText?: string) => {
  trackEvent('link_click', {
    link_url: linkUrl,
    link_text: linkText || linkUrl,
  })
}


