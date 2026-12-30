/**
 * Feature Flags and Configuration Constants
 */

// Maintenance Mode - Set to true to display maintenance modal globally
// AI Concierge - Set to true to enable the AI chat button
export const FEATURE_FLAGS = {
  MAINTENANCE_MODE: false,
  AI_CONCIERGE_ENABLED: false,
} as const;

/**
 * Contact Information
 */
export const CONTACT_INFO = {
  PHONE: '+91 9321028412',
  EMAIL: 'info@rudradevelopers.co',
  OFFICE_NAME: 'Rudra Kristina',
  OFFICE_LINE_1: 'Office No- 101/102, near R.T.O. Road',
  OFFICE_LINE_2: 'Kharghar East - 410208',
  OFFICE_MAP_QUERY: 'Rudra Kristina, Office No- 101/102, near R.T.O. Road, Kharghar East - 410208',
  OFFICE_MAP_URL:
    'https://www.google.com/maps/search/?api=1&query=Rudra%20Kristina%2C%20Office%20No-%20101%2F102%2C%20near%20R.T.O.%20Road%2C%20Kharghar%20East%20-%20410208',
} as const;
