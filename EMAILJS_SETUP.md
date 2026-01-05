# EmailJS Setup Guide

## Step 1: Create EmailJS Account
1. Go to [https://www.emailjs.com/](https://www.emailjs.com/)
2. Sign up for a free account
3. Verify your email address

## Step 2: Create Email Service
1. Go to Email Services in your EmailJS dashboard
2. Click "Add New Service"
3. Choose your email provider (Gmail, Outlook, etc.)
4. Follow the setup instructions
5. Copy your **Service ID**

## Step 3: Create Email Template
1. Go to Email Templates in your dashboard
2. Click "Create New Template"
3. Use this template content:

**Subject:** New Contact Form Submission from {{from_name}}

**Content:**
```
Hello Omar,

You have received a new contact form submission:

Name: {{from_name}}
Email: {{from_email}}
WhatsApp: {{whatsapp}}

Message: {{message}}

Best regards,
Your Portfolio Website
```

4. Save the template and copy your **Template ID**

## Step 4: Get Public Key
1. Go to Account > General
2. Copy your **Public Key**

## Step 5: Update EmailJS Configuration
Replace the values in `src/config/emailjs.js`:

```javascript
export const EMAILJS_CONFIG = {
  SERVICE_ID: 'your_actual_service_id', // Replace with your EmailJS service ID
  TEMPLATE_ID: 'your_actual_template_id', // Replace with your EmailJS template ID
  PUBLIC_KEY: 'your_actual_public_key' // Replace with your EmailJS public key
}
```

## Step 6: Test the Form
1. Fill out the contact form on your website
2. Submit the form
3. Check your email for the notification

## Free Plan Limits
- 200 emails per month
- EmailJS branding in emails
- Basic support

## Upgrade for Production
Consider upgrading to a paid plan for:
- More emails per month
- Remove EmailJS branding
- Priority support
- Custom domain support