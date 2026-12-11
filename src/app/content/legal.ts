export type LegalBlock =
  | { type: "h2" | "h3" | "p"; text: string }
  | { type: "ul"; items: string[] };

export const privacyBlocks: LegalBlock[] = [
  {
    "type": "p",
    "text": "This Privacy Policy explains how information is handled when you use the application."
  },
  {
    "type": "h2",
    "text": "1. Information We Process"
  },
  {
    "type": "p",
    "text": "The application is designed to minimize the collection and storage of personal information."
  },
  {
    "type": "h3",
    "text": "Inmate Search and Contacts"
  },
  {
    "type": "p",
    "text": "The application allows you to search for inmates using publicly available correctional information provided through the U.S. Federal Bureau of Prisons (BOP)."
  },
  {
    "type": "p",
    "text": "Search results and inmate contacts that you choose to save are stored locally on your device. We do not operate a server that stores your saved inmate contacts."
  },
  {
    "type": "h3",
    "text": "AI Support Assistant"
  },
  {
    "type": "p",
    "text": "The application includes an AI-powered support assistant."
  },
  {
    "type": "p",
    "text": "When you use this feature, the text you voluntarily enter is sent directly to OpenAI's GPT service for processing and generation of a response."
  },
  {
    "type": "p",
    "text": "Only the text you submit to the AI assistant is sent for this purpose. Saved inmate contacts, inmate information, communication data, and other locally stored application information are not automatically provided to the AI service."
  },
  {
    "type": "p",
    "text": "AI conversations and generated responses are stored locally on your device by the application."
  },
  {
    "type": "p",
    "text": "Information submitted to OpenAI may also be processed by OpenAI according to its own privacy practices and terms."
  },
  {
    "type": "p",
    "text": "Please do not enter sensitive, confidential, or unnecessary personal information into the AI assistant."
  },
  {
    "type": "h3",
    "text": "Purchases and Subscriptions"
  },
  {
    "type": "p",
    "text": "The application offers subscriptions through Apple's in-app purchase system. Apphud is used to manage subscription status and purchase-related functionality."
  },
  {
    "type": "p",
    "text": "We do not directly receive or store your full payment card or banking information. Payments are processed by Apple."
  },
  {
    "type": "h2",
    "text": "2. Device Permissions"
  },
  {
    "type": "p",
    "text": "The application may request access to certain device features when required for functionality:"
  },
  {
    "type": "ul",
    "items": [
      "Camera — used for supported video visit functionality.",
      "Microphone — used for audio during supported calls and video visits.",
      "Calendar — used when you choose to add or manage visit-related events in your device calendar."
    ]
  },
  {
    "type": "p",
    "text": "These permissions are requested only when relevant functionality requires them. You can manage permissions through your device settings."
  },
  {
    "type": "h2",
    "text": "3. Local Data Storage"
  },
  {
    "type": "p",
    "text": "Certain information may be stored locally on your device, including:"
  },
  {
    "type": "ul",
    "items": [
      "Saved inmate contacts",
      "AI conversation history",
      "Application preferences and settings",
      "Information necessary to provide application functionality"
    ]
  },
  {
    "type": "p",
    "text": "Locally stored information is not uploaded to our own servers."
  },
  {
    "type": "p",
    "text": "Removing the application may remove locally stored information, subject to your device and operating system behavior."
  },
  {
    "type": "h2",
    "text": "4. Third-Party Services"
  },
  {
    "type": "p",
    "text": "The application relies on third-party services for specific functionality."
  },
  {
    "type": "h3",
    "text": "Federal Bureau of Prisons"
  },
  {
    "type": "p",
    "text": "Public correctional information used for inmate search is obtained from services provided by the U.S. Federal Bureau of Prisons."
  },
  {
    "type": "h3",
    "text": "OpenAI"
  },
  {
    "type": "p",
    "text": "OpenAI's GPT technology processes text voluntarily submitted through the AI support assistant."
  },
  {
    "type": "h3",
    "text": "Apphud"
  },
  {
    "type": "p",
    "text": "Apphud is used to manage subscription status and purchase-related functionality."
  },
  {
    "type": "h3",
    "text": "Apple"
  },
  {
    "type": "p",
    "text": "Apple processes in-app purchases and provides operating-system functionality used by the application."
  },
  {
    "type": "p",
    "text": "These services may process information according to their respective privacy policies and terms. Their privacy practices are controlled by the respective service providers."
  },
  {
    "type": "h2",
    "text": "5. Advertising and Tracking"
  },
  {
    "type": "p",
    "text": "The application does not display third-party advertising."
  },
  {
    "type": "p",
    "text": "We do not use the application for cross-app or cross-website advertising tracking, and the application does not use IDFA for advertising purposes."
  },
  {
    "type": "h2",
    "text": "6. Analytics"
  },
  {
    "type": "p",
    "text": "We do not use third-party analytics SDKs to track your activity within the application."
  },
  {
    "type": "h2",
    "text": "7. Data Sharing"
  },
  {
    "type": "p",
    "text": "We do not sell your personal information."
  },
  {
    "type": "p",
    "text": "Information is transmitted to third parties only when necessary to provide functionality you explicitly use, such as processing an AI request through OpenAI or managing a subscription through Apple and Apphud."
  },
  {
    "type": "h2",
    "text": "8. Data Retention and Deletion"
  },
  {
    "type": "p",
    "text": "Information stored locally by the application remains on your device until it is removed through available application functionality or the application is deleted, subject to operating-system behavior."
  },
  {
    "type": "p",
    "text": "Because we do not maintain user accounts or our own server-side database containing your saved contacts or AI conversation history, we generally do not possess these locally stored records for independent deletion."
  },
  {
    "type": "p",
    "text": "Information processed by third-party services may be subject to their respective retention policies."
  },
  {
    "type": "h2",
    "text": "9. Children's Privacy"
  },
  {
    "type": "p",
    "text": "The application is not specifically directed to children. Users should use the application in accordance with applicable laws, facility requirements, and the rules of any correctional institution or communication service involved."
  },
  {
    "type": "h2",
    "text": "10. Security"
  },
  {
    "type": "p",
    "text": "We take reasonable measures in the design of the application to limit unnecessary collection and transmission of information. However, no electronic transmission or storage method can be guaranteed to be completely secure."
  },
  {
    "type": "h2",
    "text": "11. Changes to This Privacy Policy"
  },
  {
    "type": "p",
    "text": "We may update this Privacy Policy when application functionality, legal requirements, or third-party services change."
  },
  {
    "type": "p",
    "text": "Any updated version will be made available through the application or its associated distribution page, with the effective date updated accordingly."
  },
  {
    "type": "h2",
    "text": "12. Contact Us"
  },
  {
    "type": "p",
    "text": "If you have questions about this Privacy Policy, contact us at:"
  },
  {
    "type": "p",
    "text": "maticsupport@pittrade.store"
  }
];

export const termsBlocks: LegalBlock[] = [
  {
    "type": "p",
    "text": "These Terms of Use govern your use of the application. By downloading, accessing, or using the application, you agree to these Terms."
  },
  {
    "type": "h2",
    "text": "1. Application Purpose"
  },
  {
    "type": "p",
    "text": "The application provides tools that may help users:"
  },
  {
    "type": "ul",
    "items": [
      "Search publicly available inmate information",
      "Browse correctional facility information",
      "Save inmate contacts",
      "Manage supported contact requests and communications",
      "Arrange supported remote video visits",
      "Use an AI-powered support assistant",
      "Organize visit-related information and notifications"
    ]
  },
  {
    "type": "p",
    "text": "Availability of particular features may depend on the relevant facility, correctional system, third-party service, or other external factors."
  },
  {
    "type": "h2",
    "text": "2. Correctional Information"
  },
  {
    "type": "p",
    "text": "Inmate and correctional information may be obtained from publicly available government sources, including services provided by the U.S. Federal Bureau of Prisons."
  },
  {
    "type": "p",
    "text": "We do not control government databases and cannot guarantee that third-party or government information is always complete, current, or error-free."
  },
  {
    "type": "p",
    "text": "Users should verify important information with the relevant correctional institution or official government source."
  },
  {
    "type": "h2",
    "text": "3. Correctional Facility Rules"
  },
  {
    "type": "p",
    "text": "Communication and visitation involving inmates may be subject to rules, eligibility requirements, approval processes, schedules, monitoring, restrictions, or other requirements established by correctional facilities or authorities."
  },
  {
    "type": "p",
    "text": "You are responsible for complying with all applicable facility rules and legal requirements."
  },
  {
    "type": "p",
    "text": "The application cannot guarantee that a contact request, message, call, or visit will be approved, delivered, available, or completed."
  },
  {
    "type": "h2",
    "text": "4. AI Support Assistant"
  },
  {
    "type": "p",
    "text": "The application includes an AI-powered assistant using GPT technology provided by OpenAI."
  },
  {
    "type": "p",
    "text": "AI-generated responses are provided for general informational and support purposes. Artificial intelligence can generate inaccurate, incomplete, outdated, or inappropriate information."
  },
  {
    "type": "p",
    "text": "You should independently verify information when accuracy is important and should not rely on AI-generated responses as legal, medical, financial, or other professional advice."
  },
  {
    "type": "p",
    "text": "You are responsible for the information you submit to the AI assistant and for your use of generated responses."
  },
  {
    "type": "p",
    "text": "Do not submit information that you do not have the right to disclose."
  },
  {
    "type": "h2",
    "text": "5. Acceptable Use"
  },
  {
    "type": "p",
    "text": "You agree not to use the application:"
  },
  {
    "type": "ul",
    "items": [
      "For unlawful, fraudulent, abusive, threatening, or harmful purposes",
      "To impersonate another person",
      "To interfere with correctional systems, facilities, networks, or services",
      "To circumvent facility restrictions or security measures",
      "To transmit content that violates applicable law or the rights of others",
      "To misuse inmate or correctional information",
      "To attempt unauthorized access to systems, information, or accounts"
    ]
  },
  {
    "type": "h2",
    "text": "6. Subscriptions and Payments"
  },
  {
    "type": "p",
    "text": "Certain functionality may require a paid subscription."
  },
  {
    "type": "p",
    "text": "Subscriptions are purchased and processed through Apple's in-app purchase system. Subscription management functionality is supported through Apphud."
  },
  {
    "type": "p",
    "text": "Prices, billing periods, free trials, and available subscription options are displayed before purchase."
  },
  {
    "type": "p",
    "text": "Unless canceled, an auto-renewable subscription renews according to the terms presented by Apple at the time of purchase."
  },
  {
    "type": "p",
    "text": "You can manage or cancel subscriptions through your Apple account settings."
  },
  {
    "type": "p",
    "text": "Payments, refunds, renewals, and billing are also subject to Apple's applicable terms and policies."
  },
  {
    "type": "h2",
    "text": "7. Third-Party Services"
  },
  {
    "type": "p",
    "text": "The application may rely on third-party services, including:"
  },
  {
    "type": "ul",
    "items": [
      "Government information services",
      "OpenAI",
      "Apphud",
      "Apple services"
    ]
  },
  {
    "type": "p",
    "text": "We do not control these third-party services and are not responsible for their availability, accuracy, policies, security, or independent operation."
  },
  {
    "type": "p",
    "text": "Use of third-party services may also be subject to their respective terms and policies."
  },
  {
    "type": "h2",
    "text": "8. Availability"
  },
  {
    "type": "p",
    "text": "We aim to provide reliable functionality but do not guarantee uninterrupted or error-free operation."
  },
  {
    "type": "p",
    "text": "Features may become temporarily or permanently unavailable because of maintenance, network conditions, facility restrictions, government systems, third-party services, technical issues, or circumstances outside our control."
  },
  {
    "type": "h2",
    "text": "9. Intellectual Property"
  },
  {
    "type": "p",
    "text": "The application, including its original software, interface, design, and associated materials, is protected by applicable intellectual property laws."
  },
  {
    "type": "p",
    "text": "Third-party names, services, information, and trademarks remain the property of their respective owners."
  },
  {
    "type": "p",
    "text": "No ownership of third-party intellectual property is claimed."
  },
  {
    "type": "h2",
    "text": "10. Disclaimer of Warranties"
  },
  {
    "type": "p",
    "text": "To the maximum extent permitted by applicable law, the application is provided on an \"as is\" and \"as available\" basis without warranties of any kind."
  },
  {
    "type": "p",
    "text": "We do not guarantee the accuracy or completeness of inmate information, AI-generated responses, facility information, visit availability, or information supplied by third parties."
  },
  {
    "type": "h2",
    "text": "11. Limitation of Liability"
  },
  {
    "type": "p",
    "text": "To the maximum extent permitted by applicable law, we will not be liable for indirect, incidental, special, consequential, or similar damages arising from your use of or inability to use the application."
  },
  {
    "type": "p",
    "text": "This includes issues resulting from inaccurate third-party information, AI-generated content, unavailable communications, rejected requests, canceled visits, facility restrictions, or interruptions to third-party services."
  },
  {
    "type": "h2",
    "text": "12. Changes to These Terms"
  },
  {
    "type": "p",
    "text": "We may update these Terms when application functionality, applicable requirements, or third-party services change."
  },
  {
    "type": "p",
    "text": "Continued use of the application after updated Terms become effective constitutes acceptance of the revised Terms to the extent permitted by applicable law."
  },
  {
    "type": "h2",
    "text": "13. Contact Us"
  },
  {
    "type": "p",
    "text": "For questions regarding these Terms, contact:"
  },
  {
    "type": "p",
    "text": "maticsupport@pittrade.store"
  }
];
