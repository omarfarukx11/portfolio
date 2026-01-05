// EmailJS Configuration
// Follow these steps to set up EmailJS:

// 1. Go to https://www.emailjs.com/ and create a free account
// 2. Create an email service (Gmail, Outlook, etc.)
// 3. Create an email template with these variables: {{from_name}}, {{from_email}}, {{whatsapp}}, {{message}}
// 4. Get your Service ID, Template ID, and Public Key
// 5. Replace the values below with your actual EmailJS credentials

export const EMAILJS_CONFIG = {
  SERVICE_ID: 'service_xxxxxxx', // Replace 'xxxxxxx' with your actual Service ID
  TEMPLATE_ID: 'template_xxxxxxx', // Replace 'xxxxxxx' with your actual Template ID
  PUBLIC_KEY: 'your_actual_public_key_here' // Replace with your actual Public Key
}

// Example template content for EmailJS:
/*
Subject: New Contact from {{from_name}} - Portfolio Website

Hello Omar,

You have received a new message from your portfolio website:

Name: {{from_name}}
Email: {{from_email}}
WhatsApp: {{whatsapp}}

Message:
{{message}}

---
Sent from your portfolio contact form
*/