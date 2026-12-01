import fs from 'fs';
import path from 'path';
import { renderRelatedPostsSection } from '../components/related-posts.js';

// HRMS hero trust ticker items data array
export const hrmsTickerItems = [
  'CLOUD HRMS',
  'SECURE WORKSPACE FOR EVERY COMPANY',
  'YOUR DATA STAYS WITH YOU',
  'MICROSOFT ENTRA ID INTEGRATION',
  'ROLES & ACCESS CONTROLS',
  'AUDIT TRAILS',
  'HIRE',
  'ONBOARD',
  'APPROVE',
  'DELIVER',
  'CONNECT'
];

const hrmsContent = fs.readFileSync(path.resolve('hrms.html'), 'utf-8');

// Also copy hrms.html to hrms/index.html
fs.writeFileSync(path.resolve('hrms/index.html'), hrmsContent, 'utf-8');
console.log('Synced hrms/index.html');

const products = [
  {
    id: 'lagnora',
    hidden: true,
    title: 'Unislate | Lagnora — Family-Connected Matrimony',
    desc: 'Unislate Lagnora connects family-centric matrimony, profile discovery, and modern matchmaking experiences.',
    name: 'Lagnora',
    actionText: 'Explore Lagnora',
    hero: {
      eyebrow: 'First 100 · Invite-Only Beta',
      headingLine1: 'Built for marriage-minded South Asians in Europe.',
      headingLine2: 'You decide. Family joins when you say so.',
      supportingText: 'Lagnora is a platform for serious relationships and marriage, made in the Netherlands. Identity-checked members, privacy by design and no swipe culture, with family supporting from the sidelines only when you invite them.',
      buttonText: 'JOIN THE WAITLIST'
    },
    trustTicker: true,
    capabilities: {
      eyebrow: 'Capabilities',
      heading: 'Intention in. Noise out.',
      supportingText: 'Five ideas shape every part of Lagnora: your choice, your family’s role, your safety, your privacy and your roots in Europe.'
    },
    useCases: {
      eyebrow: 'Use Cases',
      heading: 'Every path, one intention'
    },
    howItWorks: {
      eyebrow: 'How It Works',
      heading: 'Join with an email. Arrive with an identity. Meet with intention.',
      steps: [
        {
          num: 1,
          title: 'Join the waitlist',
          copy: "Share your name, email, country and city, and confirm you're 18 or older. Joining isn't a sign-in or admission."
        },
        {
          num: 2,
          title: 'Confirm and choose your device',
          copy: 'Verify your email and pick iOS, Android or both.'
        },
        {
          num: 3,
          title: 'Receive your invitation',
          copy: 'We prepare your beta access and send one install email for each device you chose.'
        },
        {
          num: 4,
          title: 'Verify your identity',
          copy: 'A live identity check through Veriff is a condition of becoming discoverable. Pass it and you earn an Identity verified badge.'
        },
        {
          num: 5,
          title: 'Bring family in, when you want',
          copy: 'Invite trusted relatives to support and suggest. Your profile, conversations and decisions stay yours.'
        }
      ]
    },
    trustAndSafety: {
      eyebrow: 'Get the App',
      heading: 'Your invitation opens the door.',
      supportingText: 'Join our invite-only beta on iOS and Android. Explore Lagnora early and help shape a more thoughtful way to connect.',
      ctaText: 'JOIN THE BETA WAITLIST',
      ctaLink: '/contact',
      helpText: 'Already invited but can’t find your invite? Get help.',
      helpLink: '/contact',
      image: '/assets/lagnora_phone_hand.png',
      alt: 'Smartphone held in hand showcasing the Lagnora application icon'
    },
    faq: {
      headline: 'Questions,<br>answered plainly.',
      items: [
        {
          q: 'What is Lagnora?',
          a: 'Lagnora is a platform for South Asians in Europe who want a serious relationship or marriage. It’s built in the Netherlands around individual choice, privacy and optional family involvement.'
        },
        {
          q: 'Is Lagnora a dating app or a matrimony platform?',
          a: 'It sits apart from both. There’s no swipe culture, and it’s designed for serious relationships and marriage, with room for family when you want it. Our guide on matrimony platforms versus dating apps explains the difference in full.'
        },
        {
          q: 'How does family involvement work?',
          a: 'You invite trusted family members when you choose. They can support and suggest, while your profile, conversations and decisions remain yours.'
        },
        {
          q: 'How does identity verification work?',
          a: 'During the beta, identity checks run live through Veriff, and passing one is a condition of becoming discoverable. Members who pass show an Identity verified badge in the latest version of the app.'
        },
        {
          q: 'Is my data private?',
          a: 'Lagnora is privacy-conscious by design. Privacy controls let you choose what you share, and European privacy principles shaped the product from the start. Our Privacy page has the details.'
        },
        {
          q: 'How do I get access?',
          a: 'Lagnora is an invite-only beta on iOS and Android. Join the waitlist, verify your email and choose your device, and we’ll send your invitation. Joining the waitlist isn’t admission.'
        }
      ]
    },
    ctaBanner: {
      heading: 'Ready to meet<br>with intention?',
      supportingText: 'Join the waitlist for invite-only early access to Lagnora, built in the Netherlands for South Asians who are serious about what comes next.',
      primaryBtnText: 'JOIN THE WAITLIST',
      primaryBtnLink: '/contact',
      secondaryBtnText: 'EXPLORE OTHER PRODUCTS',
      secondaryBtnLink: '/#productShowcase'
    },
    seo: {
      title: 'Lagnora: South Asian Matrimony in Europe, On Your Terms',
      description: 'Invite-only matrimony for South Asians in Europe. Identity-checked members, privacy by design, family only when you invite them. Join the waitlist.',
      canonical: 'https://lagnora.com/',
      ogTitle: 'Lagnora: Serious Relationships for South Asians in Europe',
      ogDescription: 'Invite-only beta built in the Netherlands. Identity-checked members, privacy by design and family involvement only when you invite it.',
      siteName: 'Lagnora',
      jsonld: {
        softwareApp: '',
        organization: `<!-- JSON-LD: Organization -->
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "SAGOUS B.V.",
    "url": "https://lagnora.com/",
    "logo": "https://www.unislate.com/assets/logo.svg"
  }
  </script>

  <!-- JSON-LD: WebSite -->
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "Lagnora",
    "url": "https://lagnora.com/"
  }
  </script>`,
        faqPage: `<!-- JSON-LD: FAQPage -->
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What is Lagnora?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Lagnora is a platform for South Asians in Europe who want a serious relationship or marriage. It's built in the Netherlands around individual choice, privacy and optional family involvement."
        }
      },
      {
        "@type": "Question",
        "name": "Is Lagnora a dating app or a matrimony platform?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "It sits apart from both. There's no swipe culture, and it's designed for serious relationships and marriage, with room for family when you want it."
        }
      },
      {
        "@type": "Question",
        "name": "How does family involvement work?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "You invite trusted family members when you choose. They can support and suggest, while your profile, conversations and decisions remain yours."
        }
      },
      {
        "@type": "Question",
        "name": "How does identity verification work?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "During the beta, identity checks run live through Veriff, and passing one is a condition of becoming discoverable. Members who pass show an Identity verified badge in the latest version of the app."
        }
      },
      {
        "@type": "Question",
        "name": "Is my data private?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Lagnora is privacy-conscious by design. Privacy controls let you choose what you share, and European privacy principles shaped the product from the start."
        }
      },
      {
        "@type": "Question",
        "name": "How do I get access?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Lagnora is an invite-only beta on iOS and Android. Join the waitlist, verify your email and choose your device, and we'll send your invitation. Joining the waitlist isn't admission."
        }
      }
    ]
  }
  </script>`
      }
    }
  },
  {
    id: 'forms',
    title: 'Unislate | Forms — Online Form Builder',
    desc: 'Forms by SAGOUS lets you design polished online forms, share them wherever your audience is and watch responses arrive in one organised view, from your desk or on the move.',
    name: 'Forms',
    actionText: 'Explore Forms',
    hero: {
      eyebrow: 'Online Form Builder',
      headingLine1: 'Build online forms that feel effortless.',
      headingLine2: 'Share anywhere. Read every answer in one place.',
      supportingText: 'Forms by SAGOUS lets you design polished online forms, share them wherever your audience is and watch responses arrive in one organised view, from your desk or on the move.',
      primaryButtonText: 'START BUILDING',
      primaryButtonLink: 'https://forms.unislate.com/'
    },
    heroImage: {
      src: '/assets/forms_showcase.jpg',
      alt: 'A form being built on the left and an organised responses view on the right, in the frame.'
    },
    trustTicker: [
      'ONLINE FORM BUILDER',
      'POLISHED LAYOUTS',
      'SHARE ANYWHERE',
      'ONE ORGANISED VIEW',
      'BUILT BY SAGOUS',
      'PART OF UNISLATE'
    ],
    capabilities: {
      eyebrow: 'Capabilities',
      heading: 'Everything a form needs. Nothing it doesn’t.',
      supportingText: 'Five essentials that take you from a blank page to a stack of organised answers.'
    },
    useCases: {
      eyebrow: 'Use Cases',
      heading: 'One form builder, every kind of question.'
    },
    howItWorks: {
      eyebrow: 'How It Works',
      heading: 'From blank page to organised answers.',
      steps: [
        {
          num: 1,
          title: 'Create a form',
          copy: 'Start a new online form and add your questions.'
        },
        {
          num: 2,
          title: 'Design the layout',
          copy: 'Shape it into a polished, easy-to-read form.'
        },
        {
          num: 3,
          title: 'Share it anywhere',
          copy: 'Send it to your audience wherever they are.'
        },
        {
          num: 4,
          title: 'Collect responses',
          copy: 'Answers arrive as people submit.'
        },
        {
          num: 5,
          title: 'Review in one view',
          copy: 'Read everything in one organised place, at your desk or on the move.'
        }
      ]
    },
    faq: {
      headline: 'Questions,<br>answered plainly.',
      items: [
        {
          q: 'What is Forms by SAGOUS?',
          a: 'Forms by SAGOUS is an online form builder. You build forms, collect responses and share them anywhere.'
        },
        {
          q: 'Where can I share my forms?',
          a: 'Anywhere your audience is. Forms are designed to be shared wherever people already are.'
        },
        {
          q: 'Where do I see my responses?',
          a: 'In one organised view, so every answer is in the same place.'
        },
        {
          q: 'Can I use it on my phone?',
          a: 'Forms are built for working at your desk or on the move. [Confirm mobile experience before publishing.]'
        },
        {
          q: 'How much does it cost?',
          a: '[Add current pricing or the free-plan details once confirmed.]'
        },
        {
          q: 'Who is behind Forms?',
          a: 'Forms is a Unislate product, built and maintained by SAGOUS B.V.'
        }
      ]
    },
    ctaBanner: {
      heading: 'Ready to build forms<br>that feel effortless?',
      supportingText: 'Design polished online forms, share them anywhere and watch responses arrive in one organised view. Free to start.',
      primaryBtnText: 'START BUILDING',
      primaryBtnLink: 'https://forms.unislate.com/',
      secondaryBtnText: 'EXPLORE CAPABILITIES',
      secondaryBtnLink: '#capabilities'
    },
    seo: {
      title: 'Forms by SAGOUS: Online Form Builder | Unislate',
      description: 'Build polished online forms, share them anywhere and read every response in one organised view. Forms by SAGOUS — part of Unislate.',
      canonical: 'https://forms.unislate.com/',
      ogTitle: 'Forms by SAGOUS: Online Form Builder',
      ogDescription: 'Build polished online forms, share them anywhere and read every response in one organised view.',
      siteName: 'Unislate',
      jsonld: {
        softwareApp: `<!-- JSON-LD: SoftwareApplication -->
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "Forms by SAGOUS",
    "applicationCategory": "WebApplication",
    "operatingSystem": "Web",
    "url": "https://forms.unislate.com/",
    "description": "An online form builder that lets you design polished forms, share them anywhere and collect responses in one organised view."
  }
  </script>`,
        organization: `<!-- JSON-LD: Organization -->
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "SAGOUS B.V.",
    "url": "https://www.unislate.com/",
    "logo": "https://www.unislate.com/assets/logo.svg"
  }
  </script>`,
        faqPage: `<!-- JSON-LD: FAQPage -->
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What is Forms by SAGOUS?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Forms by SAGOUS is an online form builder. You build forms, collect responses and share them anywhere."
        }
      },
      {
        "@type": "Question",
        "name": "Where can I share my forms?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Anywhere your audience is. Forms are designed to be shared wherever people already are."
        }
      },
      {
        "@type": "Question",
        "name": "Where do I see my responses?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "In one organised view, so every answer is in the same place."
        }
      },
      {
        "@type": "Question",
        "name": "Who is behind Forms?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Forms is a Unislate product, built and maintained by SAGOUS B.V."
        }
      }
    ]
  }
  </script>`
      }
    }
  },
  {
    id: 'scanduro',
    title: 'Unislate | Scanduro — Permanent QR Codes for Print',
    desc: 'Create, verify and manage dynamic QR codes and short links for print. Check every code before it reaches the press, track scans without cookies on EU-hosted infrastructure, and keep your printed links resolving even if you cancel.',
    name: 'Scanduro',
    actionText: 'Explore Scanduro',
    hero: {
      eyebrow: 'Permanent QR Codes for Print',
      headingLine1: 'Permanent QR codes for print.',
      headingLine2: 'The ink dries.<br>The link keeps working.',
      supportingText: 'Create, verify and manage dynamic QR codes and short links for print. Check every code before it reaches the press, track scans without cookies on EU-hosted infrastructure, and keep your printed links resolving even if you cancel.',
      primaryButtonText: 'START FREE',
      primaryButtonLink: 'https://scanduro.com/'
    },
    heroImage: {
      src: '/assets/scanduro_showcase.jpg',
      alt: 'Scanduro QR Studio platform preview on desktop monitor'
    },
    trustTicker: [
      'PERMANENT SHORT LINKS',
      'PRE-PRESS VERIFICATION',
      'EU-HOSTED',
      'COOKIE-FREE ANALYTICS',
      'FREE TO START',
      'API FOR DEVELOPERS'
    ],
    capabilities: {
      eyebrow: 'Capabilities',
      heading: "Built for the step you can't reprint.",
      supportingText: "Printing is the one step you can't undo. Scanduro puts verification before it and keeps the link working after it."
    },
    useCases: {
      eyebrow: 'Use Cases',
      heading: 'One code, every kind of print.'
    },
    faq: {
      headline: 'Questions,<br>answered plainly.',
      items: [
        {
          q: 'What is Scanduro?',
          a: 'Scanduro is a web platform for creating, verifying and managing permanent dynamic QR codes and short links for print.'
        },
        {
          q: 'Do QR codes expire?',
          a: 'It depends on the platform, and many dynamic codes stop working when a subscription ends. With Scanduro, the printed short URL keeps resolving after you cancel. Cancelling stops editing and analytics, never the redirect. The terms list the exceptions.'
        },
        {
          q: 'What is pre-press verification?',
          a: 'It’s a check on your code before it goes to press, so problems surface before they’re printed. You can try the QR code scan test on the site.'
        },
        {
          q: 'Are scan analytics really cookie-free?',
          a: 'Yes. Scanduro’s analytics run on EU-hosted infrastructure and set no cookies on scans.'
        },
        {
          q: 'How much does Scanduro cost?',
          a: 'Plans run from free to agency volume. Paid plans start from €9 a month, excluding VAT. The pricing page has current limits.'
        },
        {
          q: 'Can I use it for restaurant menus or packaging?',
          a: 'Yes. Scanduro has dedicated pages for QR code menus, QR ordering for restaurants, bars and cafes, and packaging and labels.'
        }
      ]
    },
    ctaBanner: {
      heading: 'Ready to print codes that last?',
      supportingText: 'Start free, verify before press and keep your printed links working long after the ink dries. Paid plans from €9 a month, excluding VAT.',
      primaryBtnText: 'START FREE',
      primaryBtnLink: 'https://scanduro.com/',
      secondaryBtnText: 'VIEW PRICING',
      secondaryBtnLink: 'https://scanduro.com/'
    },
    seo: {
      title: 'Scanduro: Permanent QR Codes & Short Links for Print',
      description: 'Create, verify and manage dynamic QR codes for print. Pre-press verification, cookie-free analytics on EU-hosted infrastructure. Free to start.',
      canonical: 'https://scanduro.com/',
      ogTitle: 'Scanduro: Permanent QR Codes for Print',
      ogDescription: 'Dynamic QR codes and short links built for print. Pre-press verification, cookie-free analytics, EU-hosted. The ink dries — the link keeps working.',
      siteName: 'Scanduro',
      jsonld: {
        softwareApp: `<!-- JSON-LD: SoftwareApplication -->
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "Scanduro",
    "applicationCategory": "WebApplication",
    "operatingSystem": "Web",
    "url": "https://scanduro.com/",
    "description": "Create, verify and manage dynamic QR codes and short links for print, with pre-press verification and cookie-free scan analytics."
  }
  </script>`,
        organization: '',
        faqPage: `<!-- JSON-LD: FAQPage -->
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What is Scanduro?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Scanduro is a web platform for creating, verifying and managing permanent dynamic QR codes and short links for print."
        }
      },
      {
        "@type": "Question",
        "name": "Do QR codes expire?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "It depends on the platform, and many dynamic codes stop working when a subscription ends. With Scanduro, the printed short URL keeps resolving after you cancel. Cancelling stops editing and analytics, never the redirect. The terms list the exceptions."
        }
      },
      {
        "@type": "Question",
        "name": "What is pre-press verification?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "It's a check on your code before it goes to press, so problems surface before they're printed. You can try the QR code scan test on the site."
        }
      },
      {
        "@type": "Question",
        "name": "Are scan analytics really cookie-free?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. Scanduro's analytics run on EU-hosted infrastructure and set no cookies on scans."
        }
      },
      {
        "@type": "Question",
        "name": "How much does Scanduro cost?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Plans run from free to agency volume. Paid plans start from €9 a month, excluding VAT. The pricing page has current limits."
        }
      },
      {
        "@type": "Question",
        "name": "Can I use it for restaurant menus or packaging?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. Scanduro has dedicated pages for QR code menus, QR ordering for restaurants, bars and cafes, and packaging and labels."
        }
      }
    ]
  }
  </script>`
      }
    }
  },
  {
    id: 'esyned',
    title: 'Esyned: Edit, Translate & Sign PDFs Online, Free to Start',
    desc: 'Edit, translate and sign PDFs online. Send documents for e-signature and keep every signing record. Start free, with no card and no watermark.',
    name: 'Esyned',
    actionText: 'Explore Esyned',
    hero: {
      eyebrow: 'PDF Editing & E-Signatures',
      headingLine1: 'Edit, translate and sign PDFs online.',
      headingLine2: 'The work before the signature, and the record after it.',
      supportingText: 'Edit and organise your PDFs, translate them, send them for signature and keep every completed document with its signing record. Start free, with no card and no watermark.',
      primaryButtonText: 'START FOR FREE',
      primaryButtonLink: 'https://esyned.com/'
    },
    heroImage: {
      src: '/assets/esyned_showcase.jpg',
      alt: 'Esyned workspace overview and PDF signature management dashboard'
    },
    trustTicker: [
      'EDIT',
      'TRANSLATE',
      'SIGN',
      'FREE PDF TOOLS IN YOUR BROWSER',
      'NO CARD, NO WATERMARK',
      'SIGNERS NEED NO ACCOUNT',
      'iPHONE & ANDROID APPS'
    ],
    capabilities: {
      eyebrow: 'Capabilities',
      heading: 'Everything around the signature, in one place.',
      supportingText: 'Five capabilities cover the journey from a rough PDF to a completed agreement.'
    },
    useCases: {
      eyebrow: 'Use Cases',
      heading: "One toolkit, from a single form to a team's weekly agreements."
    },
    howItWorks: {
      eyebrow: 'How It Works',
      heading: 'Open it. Prepare it. Send it. Keep the record.',
      steps: [
        {
          num: 1,
          title: 'Open your PDF',
          copy: 'Choose it from your inbox attachments, your desktop or your phone. No email integration needed.'
        },
        {
          num: 2,
          title: 'Prepare it',
          copy: 'Merge files, rotate pages, add notes or place your own signature.'
        },
        {
          num: 3,
          title: 'Translate if needed',
          copy: 'Make the document clear for everyone who has to read it.'
        },
        {
          num: 4,
          title: 'Invite signers',
          copy: 'Place signing fields, choose recipients and set the signing order.'
        },
        {
          num: 5,
          title: 'Complete and keep the record',
          copy: 'Track progress, then download the completed document with its signing record.'
        }
      ]
    },
    faq: {
      headline: 'Questions,<br>answered plainly.',
      items: [
        {
          q: 'Can I use Esyned without an account?',
          a: 'Yes, to prepare your PDF. To download the result, create a free account and verify your email. No payment card is needed and there is no watermark. Keep the tab open while you sign up so your work is still there.'
        },
        {
          q: 'Where are my documents stored?',
          a: "The free PDF tools run entirely in your browser, and your files are never uploaded. When you send a document for signature, it's stored in access-controlled storage on servers in Frankfurt, Germany, so your signers can open it securely."
        },
        {
          q: 'Is a drawn signature a qualified electronic signature?',
          a: "No. A signature you draw is a visible signature placed on your PDF. Qualified electronic signatures under the EU eIDAS rules, and Aadhaar eSign in India, also require a certified identity check, which Esyned doesn't provide. Check the requirements for your document and country."
        },
        {
          q: 'Do my signers need an account?',
          a: 'No. Signers open their private link on a phone or computer and sign without an account or an app. They receive the completed document by email.'
        },
        {
          q: 'Can Esyned replace Acrobat Reader?',
          a: "For many everyday tasks, yes. The free tools merge PDFs, add notes and place your signature, and paid plans add form filling, OCR, protection and more page tools. Esyned doesn't offer every Acrobat Pro feature, so check that the ones you rely on are supported."
        },
        {
          q: 'Does Esyned offer SMS signing, ID checks or certified translation?',
          a: "Not at the moment. Signature requests are sent by email link. SMS and WhatsApp delivery, identity verification, qualified electronic signatures, Aadhaar eSign, stamp duty and certified translation aren't included in any plan."
        }
      ]
    },
    privacyTrust: {
      eyebrow: 'Privacy & Trust',
      heading: 'Your documents stay yours.',
      supportingText: 'Local processing in the free tools, no advertising trackers and no marketing from other SAGOUS products without your consent.',
      badges: [
        { label: 'Local file processing', icon: '/assets/security_icon_audit.png' },
        { label: 'No advertising trackers', icon: '/assets/security_icon_soc2.png' },
        { label: 'Frankfurt-hosted signing storage', icon: '/assets/security_icon_encrypt.png' }
      ]
    },
    getApp: {
      hidden: true,
      eyebrow: 'Get the App',
      heading: 'Sign from anywhere.',
      mutedHeading: 'Esyned for iPhone and Android.',
      supportingText: 'Prepare your PDFs and sign them from your phone, wherever the document finds you.',
      appStoreUrl: 'https://apps.apple.com/us/app/esyned-pdf-scanner-sign/id6833053602',
      googlePlayUrl: 'https://play.google.com/store/apps/details?id=com.sagous.esyned',
      mockupImage: '/assets/esyned_tablet_mockup.jpg',
      mockupAlt: 'Esyned workspace on tablet mockup held in hands'
    },
    scenarios: {
      eyebrow: 'Scenarios',
      heading: 'Paperwork problems, quietly solved.',
      supportingText: 'Illustrative scenarios based on common situations. They are fictionalised, not customer testimonials.',
      items: [
        {
          title: 'The contract stuck in print, sign, scan.',
          copy: 'A freelancer prepared an agreement and sent it for signature. The client signed on a phone, with no account and no app.',
          attribution: 'A freelance consultant'
        },
        {
          title: 'Three files, one agreement.',
          copy: 'A small studio merged a brief, a scope of work and an agreement into one clean PDF before sending it.',
          attribution: 'A design studio'
        },
        {
          title: 'The scan nobody could search.',
          copy: 'A team ran OCR on a scanned contract so its text could be searched and used.',
          attribution: 'An operations team'
        }
      ]
    },
    ctaBanner: {
      heading: 'Ready to prepare it, sign it,<br>finish it?',
      supportingText: 'Start with a free account, with no card and no watermark, and move to a paid plan when you need more documents for e-signature or a shared team workspace.',
      primaryBtnText: 'START FREE',
      primaryBtnLink: '/contact',
      secondaryBtnText: 'EXPLORE PDF TOOLS',
      secondaryBtnLink: '#capabilities'
    },
    footerTagline: 'Edit. Translate. Sign. The PDF editing and electronic-signature product from SAGOUS B.V., in the Netherlands.',
    seo: {
      title: 'Esyned: Edit, Translate & Sign PDFs Online, Free to Start',
      description: 'Edit, translate and sign PDFs online. Send documents for e-signature and keep every signing record. Start free, with no card and no watermark.',
      canonical: 'https://www.unislate.com/esyned',
      ogTitle: 'Esyned: Edit, Translate & Sign PDFs Online',
      ogDescription: 'PDF editing and electronic signatures from SAGOUS B.V. Prepare a document, collect signatures and keep every signing record.',
      siteName: 'Esyned',
      jsonld: {
        softwareApp: `<!-- JSON-LD: SoftwareApplication & MobileApplication -->
  <script type="application/ld+json">
  [
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      "name": "Esyned",
      "applicationCategory": "BusinessApplication",
      "operatingSystem": "Web",
      "url": "https://www.unislate.com/esyned",
      "description": "Edit, translate and sign PDFs online. Send documents for e-signature and keep every signing record. Start free, with no card and no watermark."
    },
    {
      "@context": "https://schema.org",
      "@type": "MobileApplication",
      "name": "Esyned Mobile",
      "applicationCategory": "BusinessApplication",
      "operatingSystem": "iOS, Android",
      "description": "Sign PDFs from anywhere on iPhone and Android with Esyned."
    }
  ]
  </script>`,
        organization: `<!-- JSON-LD: Organization -->
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "SAGOUS B.V.",
    "url": "https://www.unislate.com/",
    "logo": "https://www.unislate.com/assets/logo.svg"
  }
  </script>`,
        faqPage: `<!-- JSON-LD: FAQPage -->
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Can I use Esyned without an account?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, to prepare your PDF. To download the result, create a free account and verify your email. No payment card is needed and there is no watermark. Keep the tab open while you sign up so your work is still there."
        }
      },
      {
        "@type": "Question",
        "name": "Where are my documents stored?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "The free PDF tools run entirely in your browser, and your files are never uploaded. When you send a document for signature, it's stored in access-controlled storage on servers in Frankfurt, Germany, so your signers can open it securely."
        }
      },
      {
        "@type": "Question",
        "name": "Is a drawn signature a qualified electronic signature?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "No. A signature you draw is a visible signature placed on your PDF. Qualified electronic signatures under the EU eIDAS rules, and Aadhaar eSign in India, also require a certified identity check, which Esyned doesn't provide. Check the requirements for your document and country."
        }
      },
      {
        "@type": "Question",
        "name": "Do my signers need an account?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "No. Signers open their private link on a phone or computer and sign without an account or an app. They receive the completed document by email."
        }
      },
      {
        "@type": "Question",
        "name": "Can Esyned replace Acrobat Reader?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "For many everyday tasks, yes. The free tools merge PDFs, add notes and place your signature, and paid plans add form filling, OCR, protection and more page tools. Esyned doesn't offer every Acrobat Pro feature, so check that the ones you rely on are supported."
        }
      },
      {
        "@type": "Question",
        "name": "Does Esyned offer SMS signing, ID checks or certified translation?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Not at the moment. Signature requests are sent by email link. SMS and WhatsApp delivery, identity verification, qualified electronic signatures, Aadhaar eSign, stamp duty and certified translation aren't included in any plan."
        }
      }
    ]
  }
  </script>`
      }
    }
  }
];

products.forEach(p => {
  if (p.hidden) {
    const redirectHtml = `<!DOCTYPE html><html><head><meta charset="UTF-8"><meta http-equiv="refresh" content="0; url=/"><script>window.location.replace('/');</script><title>Redirecting...</title></head><body><p>Redirecting to <a href="/">Unislate</a>...</p></body></html>`;
    fs.writeFileSync(path.resolve(`${p.id}.html`), redirectHtml, 'utf-8');
    const dirPath = path.resolve(p.id);
    if (!fs.existsSync(dirPath)) {
      fs.mkdirSync(dirPath, { recursive: true });
    }
    fs.writeFileSync(path.resolve(dirPath, 'index.html'), redirectHtml, 'utf-8');
    console.log(`Generated redirect for hidden product ${p.id}`);
    return;
  }

  let content = hrmsContent;

  // Add data-page attribute to body
  content = content.replace('<body>', `<body data-page="${p.id}">`);

  // Replace title
  content = content.replace(
    '<title>Cloud HRMS for Hiring, Payroll &amp; Projects | Unislate</title>',
    `<title>${p.seo.title}</title>`
  );

  // Replace meta description
  content = content.replace(
    'Cloud HRMS that unites hiring, attendance, leave, payroll, projects and expense claims in one secure workspace for every company. Book a demo.',
    p.seo.description
  );

  // Replace canonical URL
  content = content.replace(
    '<link rel="canonical" href="https://www.unislate.com/hrms">',
    `<link rel="canonical" href="${p.seo.canonical}">`
  );

  // Replace OG tags
  content = content.replace(
    '<meta property="og:title" content="Cloud HRMS for Hiring, Payroll &amp; Projects">',
    `<meta property="og:title" content="${p.seo.ogTitle}">`
  );
  content = content.replace(
    '<meta property="og:description" content="One cloud platform for hiring, attendance, leave, payroll, projects and finance, with a secure workspace for every company.">',
    `<meta property="og:description" content="${p.seo.ogDescription}">`
  );
  content = content.replace(
    '<meta property="og:url" content="https://www.unislate.com/hrms">',
    `<meta property="og:url" content="${p.seo.canonical}">`
  );
  content = content.replace(
    '<meta property="og:site_name" content="Unislate">',
    `<meta property="og:site_name" content="${p.seo.siteName || 'Unislate'}">`
  );
  content = content.replace(
    '<meta property="og:image" content="https://www.unislate.com/assets/hrms.png">',
    `<meta property="og:image" content="https://www.unislate.com/assets/${p.id}.png">`
  );

  // Replace Twitter Card
  content = content.replace(
    '<meta name="twitter:title" content="Cloud HRMS for Hiring, Payroll &amp; Projects | Unislate">',
    `<meta name="twitter:title" content="${p.seo.title}">`
  );
  content = content.replace(
    '<meta name="twitter:description" content="One cloud platform for hiring, attendance, leave, payroll, projects and finance, with a secure workspace for every company.">',
    `<meta name="twitter:description" content="${p.seo.ogDescription}">`
  );
  content = content.replace(
    '<meta name="twitter:image" content="https://www.unislate.com/assets/hrms.png">',
    `<meta name="twitter:image" content="https://www.unislate.com/assets/${p.id}.png">`
  );

  // Replace JSON-LD blocks
  if (p.seo.jsonld) {
    content = content.replace(
      /<!-- JSON-LD: SoftwareApplication -->\s*<script type="application\/ld\+json">[\s\S]*?<\/script>/,
      p.seo.jsonld.softwareApp || ''
    );
    content = content.replace(
      /<!-- JSON-LD: Organization -->\s*<script type="application\/ld\+json">[\s\S]*?<\/script>/,
      p.seo.jsonld.organization || ''
    );
    content = content.replace(
      /<!-- JSON-LD: FAQPage -->\s*<script type="application\/ld\+json">[\s\S]*?<\/script>/,
      p.seo.jsonld.faqPage || ''
    );
  }

  // In mega nav, set active class on current product item
  content = content.replace(
    '<a href="/hrms" class="mega-nav-item active" data-product="hrms">',
    '<a href="/hrms" class="mega-nav-item" data-product="hrms">'
  );
  content = content.replace(
    `<a href="/${p.id}" class="mega-nav-item" data-product="${p.id}">`,
    `<a href="/${p.id}" class="mega-nav-item active" data-product="${p.id}">`
  );

  // In mobile submenu, set active class on current product item
  content = content.replace(
    '<a href="/hrms" class="mobile-submenu-link active">HRMS</a>',
    '<a href="/hrms" class="mobile-submenu-link">HRMS</a>'
  );
  content = content.replace(
    `<a href="/${p.id}" class="mobile-submenu-link">${p.name}</a>`,
    `<a href="/${p.id}" class="mobile-submenu-link active">${p.name}</a>`
  );

  // In promo card
  content = content.replace(
    '<a href="/hrms" class="mega-promo-card" id="productPromoCard" aria-label="HRMS preview">',
    `<a href="/${p.id}" class="mega-promo-card" id="productPromoCard" aria-label="${p.name} preview">`
  );
  content = content.replace(
    '<img src="/assets/hrms.png" alt="HRMS preview" class="mega-promo-img active" data-product="hrms" loading="eager">',
    '<img src="/assets/hrms.png" alt="HRMS preview" class="mega-promo-img" data-product="hrms" loading="lazy">'
  );
  content = content.replace(
    `<img src="/assets/${p.id}.png" alt="${p.name} preview" class="mega-promo-img" data-product="${p.id}" loading="lazy">`,
    `<img src="/assets/${p.id}.png" alt="${p.name} preview" class="mega-promo-img active" data-product="${p.id}" loading="eager">`
  );

  // In promo action
  content = content.replace(
    '<a href="/hrms" class="mega-promo-action" id="productPromoAction" aria-label="Explore HRMS">',
    `<a href="/${p.id}" class="mega-promo-action" id="productPromoAction" aria-label="${p.actionText}">`
  );
  content = content.replace(
    '<span id="productPromoActionText">Explore HRMS</span>',
    `<span id="productPromoActionText">${p.actionText}</span>`
  );

  // Custom hero section overrides
  if (p.hero) {
    const heroTarget = `          <!-- Two-column row: heading+CTAs left, supporting text right -->
          <div class="hero-top-layout">
            <div class="hero-content-left" style="max-width: 100%;">
              <!-- Hero Main Heading (56px 400 Helvetica Neue / Inter with exact 3-line wrap) -->
              <h1 class="hero-headline" style="max-width: 100%; font-size: clamp(32px, 3.5vw, 48px); margin-bottom: 24px;">
                HR management in the cloud.<br class="hrms-hero-br">
                <span class="text-dim">Your data stays with you.</span>
              </h1>

              <p class="hero-supporting-text" style="font-size: 16px; line-height: 1.6; max-width: 720px; margin-bottom: 36px; color: var(--color-token-secondary); text-align: left;">
                Bring hiring, payroll, leave, projects and expenses into one cloud platform. Every company gets its own secure workspace, every change leaves an audit trail, and your data stays yours.
              </p>

              <!-- Left-Aligned Action Buttons -->
              <div class="hero-actions" style="margin-bottom: 48px;">
                <a href="/contact" class="btn-glossy btn-hero-start">
                  <span class="btn-glossy-bezel" aria-hidden="true"></span>
                  <span class="btn-glossy-surface">
                    <span class="btn-glossy-sheen" aria-hidden="true"></span>
                    <span class="btn-text-roll">
                      <span class="roll-text-primary">Contact Us</span>
                      <span class="roll-text-clone" aria-hidden="true">Contact Us</span>
                    </span>
                  </span>
                </a>
              </div>
            </div>
          </div>`;

    const heroReplacement = `          <!-- ${p.name} Hero Content -->
          <div class="hero-top-layout">
            <div class="hero-content-left" style="max-width: 100%;">
              <div class="badge-tag metallic-pill">
                <div class="metallic-pill-inner">
                  <span>${p.hero.eyebrow}</span>
                </div>
              </div>

              <!-- Hero Main Heading -->
              <h1 class="hero-headline" style="max-width: 100%; font-size: clamp(32px, 3.5vw, 48px); margin-bottom: 24px;">
                ${p.hero.headingLine1}${p.id === 'esyned' || p.id === 'scanduro' || p.id === 'forms' ? ' ' : '<br>\n                '}<span class="text-dim">${p.hero.headingLine2}</span>
              </h1>

              <p class="hero-supporting-text" style="font-size: 16px; line-height: 1.6; max-width: 720px; margin-bottom: 36px; color: var(--color-token-secondary); text-align: left;">
                ${p.hero.supportingText}
              </p>

              <!-- Left-Aligned Action Buttons -->
              <div class="hero-actions" style="margin-bottom: 48px;">
                <a href="${p.hero.primaryButtonLink || '/contact'}" class="btn-glossy btn-hero-start"${p.hero.primaryButtonLink && p.hero.primaryButtonLink.startsWith('http') ? ' target="_blank" rel="noopener noreferrer"' : ''}>
                  <span class="btn-glossy-bezel" aria-hidden="true"></span>
                  <span class="btn-glossy-surface">
                    <span class="btn-glossy-sheen" aria-hidden="true"></span>
                    <span class="btn-text-roll">
                      <span class="roll-text-primary">${p.hero.primaryButtonText || p.hero.buttonText}</span>
                      <span class="roll-text-clone" aria-hidden="true">${p.hero.primaryButtonText || p.hero.buttonText}</span>
                    </span>
                  </span>
                </a>
                ${p.hero.secondaryButtonText ? `
                <a href="${p.hero.secondaryButtonLink || '/contact'}" class="btn-hero-secondary">
                  ${p.hero.secondaryButtonText}
                </a>` : ''}
              </div>
            </div>
          </div>`;

    content = content.replace(heroTarget, heroReplacement);
  }

  // Custom hero mockup image override
  if (p.heroImage) {
    const mockupTarget = /<img src="\/assets\/(hero_dashboard\.png|hrms_showcase\.jpg)"[^>]*class="hero-dashboard-mockup-img">/;
    content = content.replace(mockupTarget, `<img src="${p.heroImage.src}" alt="${p.heroImage.alt}" class="hero-dashboard-mockup-img">`);
  }

  // Custom Trust Ticker override (replaces partner logos strip)
  if (p.trustTicker) {
    const tickerTarget = `      <!-- ==========================================================================
           HRMS Highlights Ticker Strip (Continuous Text Marquee Loop)
           ========================================================================== -->
      <section class="partner-logos-strip trust-ticker-strip" data-theme="light" aria-label="HRMS highlights">
        <div class="partner-logos-marquee-wrapper" id="partnerLogosMarquee" tabindex="0">
          <div class="partner-logos-track trust-ticker-track" id="partnerLogosTrack">
            <!-- Group 1 -->
            <ul class="trust-ticker-group" role="list">
              <li class="trust-ticker-item">CLOUD HRMS</li>
              <li class="trust-ticker-dot" aria-hidden="true">·</li>
              <li class="trust-ticker-item">SECURE WORKSPACE FOR EVERY COMPANY</li>
              <li class="trust-ticker-dot" aria-hidden="true">·</li>
              <li class="trust-ticker-item">YOUR DATA STAYS WITH YOU</li>
              <li class="trust-ticker-dot" aria-hidden="true">·</li>
              <li class="trust-ticker-item">MICROSOFT ENTRA ID INTEGRATION</li>
              <li class="trust-ticker-dot" aria-hidden="true">·</li>
              <li class="trust-ticker-item">ROLES &amp; ACCESS CONTROLS</li>
              <li class="trust-ticker-dot" aria-hidden="true">·</li>
              <li class="trust-ticker-item">AUDIT TRAILS</li>
              <li class="trust-ticker-dot" aria-hidden="true">·</li>
              <li class="trust-ticker-item">HIRE</li>
              <li class="trust-ticker-dot" aria-hidden="true">·</li>
              <li class="trust-ticker-item">ONBOARD</li>
              <li class="trust-ticker-dot" aria-hidden="true">·</li>
              <li class="trust-ticker-item">APPROVE</li>
              <li class="trust-ticker-dot" aria-hidden="true">·</li>
              <li class="trust-ticker-item">DELIVER</li>
              <li class="trust-ticker-dot" aria-hidden="true">·</li>
              <li class="trust-ticker-item">CONNECT</li>
              <li class="trust-ticker-dot" aria-hidden="true">·</li>
            </ul>
            <!-- Group 2 (Exact duplicate for seamless infinite loop) -->
            <ul class="trust-ticker-group" aria-hidden="true">
              <li class="trust-ticker-item">CLOUD HRMS</li>
              <li class="trust-ticker-dot" aria-hidden="true">·</li>
              <li class="trust-ticker-item">SECURE WORKSPACE FOR EVERY COMPANY</li>
              <li class="trust-ticker-dot" aria-hidden="true">·</li>
              <li class="trust-ticker-item">YOUR DATA STAYS WITH YOU</li>
              <li class="trust-ticker-dot" aria-hidden="true">·</li>
              <li class="trust-ticker-item">MICROSOFT ENTRA ID INTEGRATION</li>
              <li class="trust-ticker-dot" aria-hidden="true">·</li>
              <li class="trust-ticker-item">ROLES &amp; ACCESS CONTROLS</li>
              <li class="trust-ticker-dot" aria-hidden="true">·</li>
              <li class="trust-ticker-item">AUDIT TRAILS</li>
              <li class="trust-ticker-dot" aria-hidden="true">·</li>
              <li class="trust-ticker-item">HIRE</li>
              <li class="trust-ticker-dot" aria-hidden="true">·</li>
              <li class="trust-ticker-item">ONBOARD</li>
              <li class="trust-ticker-dot" aria-hidden="true">·</li>
              <li class="trust-ticker-item">APPROVE</li>
              <li class="trust-ticker-dot" aria-hidden="true">·</li>
              <li class="trust-ticker-item">DELIVER</li>
              <li class="trust-ticker-dot" aria-hidden="true">·</li>
              <li class="trust-ticker-item">CONNECT</li>
              <li class="trust-ticker-dot" aria-hidden="true">·</li>
            </ul>
          </div>
        </div>
      </section>`;

    const tickerItems = Array.isArray(p.trustTicker) ? p.trustTicker : [
      'INVITE-ONLY BETA',
      'NO SWIPE CULTURE',
      'IDENTITY CHECKS VIA VERIFF',
      'PRIVACY-CONSCIOUS BY DESIGN',
      'BUILT IN THE NETHERLANDS',
      'iOS & ANDROID'
    ];
    const repeated = [...tickerItems, ...tickerItems, ...tickerItems];
    const tickerItemsHtml = repeated.map(item => `              <span class="trust-ticker-item">${item}</span>
              <span class="trust-ticker-dot" aria-hidden="true">·</span>`).join('\n');

    const tickerReplacement = `      <!-- ==========================================================================
           Trust Ticker Strip (Replaces partner logo strip on ${p.name})
           ========================================================================== -->
      <section class="partner-logos-strip trust-ticker-strip" data-theme="light" aria-label="${p.name} platform assurances">
        <div class="partner-logos-marquee-wrapper" id="partnerLogosMarquee">
          <div class="partner-logos-track trust-ticker-track" id="partnerLogosTrack">
            <!-- Group 1 -->
            <div class="trust-ticker-group">
${tickerItemsHtml}
            </div>
            <!-- Group 2 (Exact duplicate for seamless infinite loop) -->
            <div class="trust-ticker-group" aria-hidden="true">
${tickerItemsHtml}
            </div>
          </div>
        </div>
      </section>`;

    content = content.replace(tickerTarget, tickerReplacement);
  }

  // Custom Capabilities section overrides
  if (p.capabilities) {
    const capHeaderTarget = `          <div class="capabilities-header">
            <div class="badge-tag metallic-pill">
              <div class="metallic-pill-inner">
                <span>Capabilities</span>
              </div>
            </div>
            <h2 class="section-title">Hire, Spend, Deliver, Connect,<br>All in One Place</h2>
            <p class="section-desc">Recruitment, expense claims, projects, assets, forms and communication work from one connected platform, so every team stays aligned from the first application to the final reimbursement.</p>
          </div>`;

    const capHeaderReplacement = `          <div class="capabilities-header">
            <div class="badge-tag metallic-pill">
              <div class="metallic-pill-inner">
                <span>${p.capabilities.eyebrow}</span>
              </div>
            </div>
            <h2 class="section-title">${p.capabilities.heading}</h2>
            <p class="section-desc">${p.capabilities.supportingText}</p>
          </div>`;

    content = content.replace(capHeaderTarget, capHeaderReplacement);

    content = content.replace(
      '<div class="capabilities-carousel-track" id="capabilitiesCarouselTrack">',
      `<div class="capabilities-carousel-track" id="capabilitiesCarouselTrack" data-product="${p.id}">`
    );
  }

  // Custom Use Cases section overrides
  if (p.useCases) {
    content = content.replace(
      '<h2 class="use-cases-title">Built for the teams that run your people</h2>',
      `<h2 class="use-cases-title">${p.useCases.heading}</h2>`
    );
    content = content.replace(
      '<div class="use-cases-panels-container" id="useCasesPanelsContainer">',
      `<div class="use-cases-panels-container" id="useCasesPanelsContainer" data-product="${p.id}">`
    );
  }

  // Custom How It Works section overrides
  const hiwTarget = `      <!-- ==========================================================================
           How It Works Section (Exact Match to Source Site)
           ========================================================================== -->
      <section class="how-it-works-section" id="howItWorks" data-theme="light">
        <div class="hiw-inner-container">
          <!-- Section Heading -->
          <div class="hiw-header">
            <div class="badge-tag metallic-pill">
              <div class="metallic-pill-inner">
                <span>How It Works</span>
              </div>
            </div>
            <h2 class="hiw-title">Unislate connects your<br>data, answers anything you ask, and shows the work behind it</h2>
          </div>
        </div>

        <!-- 6-Card Architectural Grid with Full-Width Connecting Borders -->
        <div class="hiw-grid-wrapper">
          <div class="hiw-grid" id="hiwGrid">
            <!-- Card 1: Your Workforce. Your Data. Your Rules. -->
            <div class="hiw-col hiw-card-1">
              <div class="hiw-col-visual">
                <img src="/assets/feature_workforce_data.png" alt="Your Workforce. Your Data. Your Rules." class="hiw-feature-img" loading="lazy">
              </div>
              <div class="hiw-col-content">
                <h3 class="hiw-col-title">Your Workforce. Your Data. Your Rules.</h3>
                <p class="hiw-col-desc">Keep control of your employee information while managing HR operations through one unified platform.</p>
              </div>
            </div>

            <!-- Card 2: Sync Once. Simplify Everything. -->
            <div class="hiw-col hiw-card-2">
              <div class="hiw-col-visual">
                <img src="/assets/feature_sync_entra.png" alt="Sync Once. Simplify Everything." class="hiw-feature-img" loading="lazy">
              </div>
              <div class="hiw-col-content">
                <h3 class="hiw-col-title">Sync Once. Simplify Everything.</h3>
                <p class="hiw-col-desc">Streamline employee onboarding through Microsoft Entra ID integration, reducing repetitive data entry and manual effort.</p>
              </div>
            </div>

            <!-- Card 3: Less Admin. More Action. -->
            <div class="hiw-col hiw-card-3">
              <div class="hiw-col-visual">
                <img src="/assets/feature_less_admin.png" alt="Less Admin. More Action." class="hiw-feature-img" loading="lazy">
              </div>
              <div class="hiw-col-content">
                <h3 class="hiw-col-title">Less Admin. More Action.</h3>
                <p class="hiw-col-desc">Bring attendance, leaves, timesheets, assets, and workplace communication together to simplify everyday HR tasks.</p>
              </div>
            </div>

            <!-- Card 4: From Onboarding to Everyday Operations. -->
            <div class="hiw-col hiw-card-4">
              <div class="hiw-col-visual">
                <img src="/assets/feature_onboarding_ops.png" alt="From Onboarding to Everyday Operations." class="hiw-feature-img" loading="lazy">
              </div>
              <div class="hiw-col-content">
                <h3 class="hiw-col-title">From Onboarding to Everyday Operations.</h3>
                <p class="hiw-col-desc">Connect employee onboarding with essential workforce management activities in one HRMS experience.</p>
              </div>
            </div>

            <!-- Card 5: Built Around Your Organization. -->
            <div class="hiw-col hiw-card-5">
              <div class="hiw-col-visual">
                <img src="/assets/feature_org_structure.png" alt="Built Around Your Organization." class="hiw-feature-img" loading="lazy">
              </div>
              <div class="hiw-col-content">
                <h3 class="hiw-col-title">Built Around Your Organization.</h3>
                <p class="hiw-col-desc">Manage employee access, organizational roles, and workforce operations with controls aligned to your business structure.</p>
              </div>
            </div>

            <!-- Card 6: Connected People. Simplified HR. -->
            <div class="hiw-col hiw-card-6">
              <div class="hiw-col-visual">
                <img src="/assets/feature_connected_people.png" alt="Connected People. Simplified HR." class="hiw-feature-img" loading="lazy">
              </div>
              <div class="hiw-col-content">
                <h3 class="hiw-col-title">Connected People. Simplified HR.</h3>
                <p class="hiw-col-desc">Help employees, managers, and HR teams stay aligned through centralized workflows, approvals, and communication.</p>
              </div>
            </div>
          </div>
        </div>
      </section>`;

  if (p.howItWorks) {

    const stepsHtml = p.howItWorks.steps.map((st, i) => `
            <!-- Step ${st.num}: ${st.title} -->
            <div class="scroll-step-item${i === 0 ? ' is-active' : ''}" data-step="${st.num}">
              <div class="scroll-step-circle-wrap">
                <div class="scroll-step-circle" aria-label="Step ${st.num}">${st.num}</div>
              </div>
              <div class="scroll-step-content">
                <h3 class="scroll-step-title">${st.title}</h3>
                <p class="scroll-step-desc">${st.copy}</p>
              </div>
            </div>`).join('\n');

    const hiwReplacement = `      <!-- ==========================================================================
           How It Works Section (${p.name} - Scroll Steps Timeline Component)
           Reference: https://scrollstepstimeline.framer.website/
           ========================================================================== -->
      <section class="how-it-works-section timeline-how-it-works-section" id="howItWorks" data-theme="light">
        <div class="timeline-container">
          <!-- Section Heading -->
          <div class="timeline-header">
            <div class="badge-tag metallic-pill">
              <div class="metallic-pill-inner">
                <span>${p.howItWorks.eyebrow}</span>
              </div>
            </div>
            <h2 class="timeline-heading">${p.howItWorks.heading}</h2>
          </div>

          <!-- Vertical Timeline with Scroll Progress & Step State Transitions -->
          <div class="timeline-track-wrapper" id="scrollStepsTimeline">
            <div class="timeline-progress-track" aria-hidden="true">
              <div class="timeline-progress-line-bg"></div>
              <div class="timeline-progress-line-active"></div>
            </div>

            <div class="timeline-steps-list">
${stepsHtml}
            </div>
          </div>
        </div>
      </section>`;

    let trustSafetyHtml = '';
    if (p.trustAndSafety) {
      const ctaHtml = p.trustAndSafety.ctaText ? `
            <div class="trust-safety-actions">
              <a href="${p.trustAndSafety.ctaLink || '/contact'}" class="btn-glossy btn-get-app">
                <span class="btn-glossy-bezel" aria-hidden="true"></span>
                <span class="btn-glossy-surface">
                  <span class="btn-glossy-sheen" aria-hidden="true"></span>
                  <span class="btn-text-roll">
                    <span class="roll-text-primary">${p.trustAndSafety.ctaText}</span>
                    <span class="roll-text-clone" aria-hidden="true">${p.trustAndSafety.ctaText}</span>
                  </span>
                </span>
              </a>
            </div>` : '';

      const helpHtml = p.trustAndSafety.helpText ? `
            <div class="trust-safety-help">
              <a href="${p.trustAndSafety.helpLink || '/contact'}" class="trust-safety-help-link">
                Already invited but can’t find your invite? <span class="help-link-action">Get help.</span>
              </a>
            </div>` : '';

      trustSafetyHtml = `\n\n      <!-- ==========================================================================
           Trust & Safety Showcase Section (${p.name})
           ========================================================================== -->
      <section class="trust-safety-section" id="trustSafety" data-theme="light">
        <div class="trust-safety-container">
          <div class="trust-safety-header">
            <div class="badge-tag metallic-pill">
              <div class="metallic-pill-inner">
                <span>${p.trustAndSafety.eyebrow}</span>
              </div>
            </div>
            <h2 class="trust-safety-heading">${p.trustAndSafety.heading}</h2>
            <p class="trust-safety-desc">${p.trustAndSafety.supportingText}</p>${ctaHtml}${helpHtml}
          </div>
        </div>

        <div class="trust-safety-visual-wrapper">
          <img src="${p.trustAndSafety.image}" alt="${p.trustAndSafety.alt}" class="trust-safety-img" loading="lazy" width="1024" height="1024">
        </div>
      </section>`;
    }

    let getAppHtml = '';
    if (p.getApp && !p.getApp.hidden) {
      getAppHtml = `\n\n      <!-- ==========================================================================
           Get The App Section (${p.name} - Directly after How It Works)
           ========================================================================== -->
      <section class="get-app-section" id="getApp" data-theme="light">
        <div class="container">
          <div class="get-app-inner">
            <div class="badge-tag metallic-pill">
              <div class="metallic-pill-inner">
                <span>${p.getApp.eyebrow}</span>
              </div>
            </div>
            <h2 class="get-app-heading">
              ${p.getApp.heading}<br>
              <span class="heading-muted-line">${p.getApp.mutedHeading}</span>
            </h2>
            <p class="get-app-desc">${p.getApp.supportingText}</p>

            <div class="store-badges-row">
              <a href="${p.getApp.appStoreUrl}" target="_blank" rel="noopener noreferrer" class="store-badge-link app-store-badge" aria-label="Download on the App Store">
                <img src="/assets/app_store_badge.svg" alt="Download on the App Store" class="store-badge-img" width="194" height="56" loading="lazy">
              </a>
              <a href="${p.getApp.googlePlayUrl}" target="_blank" rel="noopener noreferrer" class="store-badge-link google-play-badge" aria-label="Get it on Google Play">
                <img src="/assets/google_play_badge.svg" alt="Get it on Google Play" class="store-badge-img" width="183" height="56" loading="lazy">
              </a>
            </div>${p.getApp.mockupImage ? `

            <!-- Tablet Mockup Graphic -->
            <div class="get-app-mockup-wrapper">
              <img src="${p.getApp.mockupImage}" alt="${p.getApp.mockupAlt || 'App tablet mockup'}" class="tablet-mockup" width="1024" height="768" loading="lazy">
            </div>` : ''}
          </div>
        </div>
      </section>`;
    }

    content = content.replace(hiwTarget, hiwReplacement + trustSafetyHtml + getAppHtml);
  } else if (p.id === 'scanduro') {
    content = content.replace(hiwTarget, '');
  }

  // Custom FAQ section overrides
  if (p.faq) {
    const faqTarget = `      <!-- ==========================================================================
           FAQ Section (2-Column Exact Layout)
           ========================================================================== -->
      <section class="faq-section" id="faq" data-theme="light">
        <div class="container">
          <div class="faq-layout">
            <div class="faq-left-col">
              <h2 class="faq-headline">Have questions?<br>Find answers.</h2>
              <p class="faq-ask-cta">Still have questions? <button type="button" class="faq-ask-trigger" data-open-faq-modal>Ask your question.</button></p>
            </div>

            <div class="faq-right-col">
              <div class="faq-list">
                <div class="faq-item">
                  <button class="faq-question-btn" type="button" aria-expanded="false" aria-controls="faq-ans-1">
                    <span class="faq-question-text">What does Unislate actually do?</span>
                    <span class="faq-icon-wrapper" aria-hidden="true">
                      <svg class="faq-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
                        <line class="faq-icon-v" x1="12" y1="4" x2="12" y2="20"></line>
                        <line class="faq-icon-h" x1="4" y1="12" x2="20" y2="12"></line>
                      </svg>
                    </span>
                  </button>
                  <div class="faq-answer" id="faq-ans-1">
                    Unislate connects to the systems your finance team already uses, such as accounting, banking, billing and spreadsheets. Anyone can ask a question in plain language and get an answer with the source behind every figure. It keeps watch on the numbers you care about, alerts the right person when something moves, and runs routine work like reconciliations and reports, with a person approving anything that matters.
                  </div>
                </div>

                <div class="faq-item">
                  <button class="faq-question-btn" type="button" aria-expanded="false" aria-controls="faq-ans-2">
                    <span class="faq-question-text">Which tools does Unislate connect to?</span>
                    <span class="faq-icon-wrapper" aria-hidden="true">
                      <svg class="faq-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
                        <line class="faq-icon-v" x1="12" y1="4" x2="12" y2="20"></line>
                        <line class="faq-icon-h" x1="4" y1="12" x2="20" y2="12"></line>
                      </svg>
                    </span>
                  </button>
                  <div class="faq-answer" id="faq-ans-2">
                    Unislate connects to QuickBooks, NetSuite, Xero, Stripe, Salesforce, HubSpot, Slack, corporate banking feeds, Google Sheets, Microsoft Excel, and document repositories.
                  </div>
                </div>

                <div class="faq-item">
                  <button class="faq-question-btn" type="button" aria-expanded="false" aria-controls="faq-ans-3">
                    <span class="faq-question-text">How do we know the answers are right?</span>
                    <span class="faq-icon-wrapper" aria-hidden="true">
                      <svg class="faq-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
                        <line class="faq-icon-v" x1="12" y1="4" x2="12" y2="20"></line>
                        <line class="faq-icon-h" x1="4" y1="12" x2="20" y2="12"></line>
                      </svg>
                    </span>
                  </button>
                  <div class="faq-answer" id="faq-ans-3">
                    Every calculation references the exact source rows, spreadsheet cells, or PDF documents behind it, with full mathematical formulas displayed transparently.
                  </div>
                </div>

                <div class="faq-item">
                  <button class="faq-question-btn" type="button" aria-expanded="false" aria-controls="faq-ans-4">
                    <span class="faq-question-text">Is our financial data secure?</span>
                    <span class="faq-icon-wrapper" aria-hidden="true">
                      <svg class="faq-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
                        <line class="faq-icon-v" x1="12" y1="4" x2="12" y2="20"></line>
                        <line class="faq-icon-h" x1="4" y1="12" x2="20" y2="12"></line>
                      </svg>
                    </span>
                  </button>
                  <div class="faq-answer" id="faq-ans-4">
                    Unislate is SOC 2 Type II certified. All data is encrypted with AES-256 at rest and TLS 1.3 in transit with human-in-the-loop approvals.
                  </div>
                </div>

                <div class="faq-item">
                  <button class="faq-question-btn" type="button" aria-expanded="false" aria-controls="faq-ans-5">
                    <span class="faq-question-text">Do we need to replace our current tools?</span>
                    <span class="faq-icon-wrapper" aria-hidden="true">
                      <svg class="faq-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
                        <line class="faq-icon-v" x1="12" y1="4" x2="12" y2="20"></line>
                        <line class="faq-icon-h" x1="4" y1="12" x2="20" y2="12"></line>
                      </svg>
                    </span>
                  </button>
                  <div class="faq-answer" id="faq-ans-5">
                    No. Unislate connects with your existing systems without replacing anything. It runs alongside your current software, reading data and syncing updates seamlessly.
                  </div>
                </div>

                <div class="faq-item">
                  <button class="faq-question-btn" type="button" aria-expanded="false" aria-controls="faq-ans-6">
                    <span class="faq-question-text">How long does it take to get started?</span>
                    <span class="faq-icon-wrapper" aria-hidden="true">
                      <svg class="faq-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
                        <line class="faq-icon-v" x1="12" y1="4" x2="12" y2="20"></line>
                        <line class="faq-icon-h" x1="4" y1="12" x2="20" y2="12"></line>
                      </svg>
                    </span>
                  </button>
                  <div class="faq-answer" id="faq-ans-6">
                    Most teams connect their primary data sources and start seeing insights in less than ten minutes, with no complex engineering or lengthy setup required.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>`;

    const faqItemsHtml = p.faq.items.map((item, idx) => `
                <div class="faq-item">
                  <button class="faq-question-btn" type="button" aria-expanded="false" aria-controls="faq-${p.id}-${idx + 1}">
                    <span class="faq-question-text">${item.q}</span>
                    <span class="faq-icon-wrapper" aria-hidden="true">
                      <svg class="faq-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
                        <line class="faq-icon-v" x1="12" y1="4" x2="12" y2="20"></line>
                        <line class="faq-icon-h" x1="4" y1="12" x2="20" y2="12"></line>
                      </svg>
                    </span>
                  </button>
                  <div class="faq-answer" id="faq-${p.id}-${idx + 1}">
                    ${item.a}
                  </div>
                </div>`).join('\n');

    const faqReplacement = `      <!-- ==========================================================================
           FAQ Section (${p.name})
           ========================================================================== -->
      <section class="faq-section" id="faq" data-theme="light">
        <div class="container">
          <div class="faq-layout">
            <div class="faq-left-col">
              <h2 class="faq-headline">${p.faq.headline}</h2>
              <p class="faq-ask-cta">Still have questions? <button type="button" class="faq-ask-trigger" data-open-faq-modal>Ask your question.</button></p>
            </div>

            <div class="faq-right-col">
              <div class="faq-list">
${faqItemsHtml}
              </div>
            </div>
          </div>
        </div>
      </section>`;

    content = content.replace(faqTarget, faqReplacement);
  }

  // Remove Scale section for Lagnora and Esyned (and Security & MCP if present)
  if (p.id === 'lagnora' || p.id === 'esyned') {
    const scaleRegex = /<!-- =+[\r\n\s]+Built to Scale Section[\s\S]*?<\/section>\s*/;
    content = content.replace(scaleRegex, '');
    const securityRegex = /<!-- =+[\r\n\s]+Security, Compliance & MCP Section[\s\S]*?<\/section>\s*/;
    content = content.replace(securityRegex, '');
  }

  // Privacy & Trust section injection (Esyned)
  if (p.privacyTrust) {
    const badgesHtml = p.privacyTrust.badges.map(b => `              <div class="privacy-trust-badge-card">
                <div class="privacy-trust-badge-icon-wrap">
                  <img src="${b.icon}" alt="${b.label}" class="privacy-trust-badge-icon" loading="lazy">
                </div>
                <div class="privacy-trust-badge-label">${b.label}</div>
              </div>`).join('\n');

    const privacyTrustHtml = `\n\n      <!-- ==========================================================================
           Privacy & Trust Section (${p.name})
           ========================================================================== -->
      <section class="privacy-trust-section dark-theme" id="privacyTrust" data-theme="dark">
        <div class="privacy-trust-inner">
          <div class="privacy-trust-header">
            <div class="badge-tag metallic-pill">
              <div class="metallic-pill-inner">
                <span>${p.privacyTrust.eyebrow}</span>
              </div>
            </div>
            <h2 class="privacy-trust-title">${p.privacyTrust.heading}</h2>
            <p class="privacy-trust-desc">${p.privacyTrust.supportingText}</p>
          </div>
        </div>

        <div class="privacy-trust-badges-row">
          <div class="privacy-trust-badges-grid">
${badgesHtml}
          </div>
        </div>
      </section>`;

    const faqSectionEndRegex = /(<!-- =+[\r\n\s]+FAQ Section[\s\S]*?<\/section>)/;
    content = content.replace(faqSectionEndRegex, `$1${privacyTrustHtml}`);
  }

  // Scenarios section override (replaces Customer Stories for Esyned)
  if (p.scenarios) {
    const scenarioCardsHtml = p.scenarios.items.map(sc => `            <div class="scenario-card">
              <div class="scenario-card-header">
                <h3 class="scenario-card-title">${sc.title}</h3>
              </div>
              <div class="scenario-card-body">
                <p>${sc.copy}</p>
              </div>
              <div class="scenario-card-footer">
                <span class="scenario-attribution-dot" aria-hidden="true"></span>
                <span class="scenario-attribution-text">${sc.attribution}</span>
              </div>
            </div>`).join('\n');

    const scenariosHtml = `      <!-- ==========================================================================
           Scenarios Section (${p.name} - Replaces Customer Stories)
           ========================================================================== -->
      <section class="scenarios-section" id="scenarios" data-theme="light">
        <div class="container">
          <div class="scenarios-inner">
            <div class="scenarios-header">
              <div class="badge-tag metallic-pill">
                <div class="metallic-pill-inner">
                  <span>${p.scenarios.eyebrow}</span>
                </div>
              </div>
              <h2 class="scenarios-title">${p.scenarios.heading}</h2>
              <p class="scenarios-subtitle">${p.scenarios.supportingText}</p>
            </div>

            <div class="scenarios-grid">
${scenarioCardsHtml}
            </div>
          </div>
        </div>
      </section>`;

    let vaultMockupHtml = '';
    if (p.id === 'esyned') {
      const getApp = p.getApp;
      const vaultHeaderHtml = getApp ? `
        <!-- Section Header: Pill, Heading, Subtitle, Store Badges (Moved from Get The App) -->
        <div class="vault-header">
          <div class="badge-tag metallic-pill">
            <div class="metallic-pill-inner">
              <span>${getApp.eyebrow}</span>
            </div>
          </div>
          <h2 class="vault-heading">
            ${getApp.heading}<br>
            <span class="heading-muted-line">${getApp.mutedHeading}</span>
          </h2>
          <p class="vault-desc">${getApp.supportingText}</p>

          <div class="store-badges-row vault-store-badges">
            <a href="${getApp.appStoreUrl}" target="_blank" rel="noopener noreferrer" class="store-badge-link app-store-badge" aria-label="Download on the App Store">
              <img src="/assets/app_store_badge.svg" alt="Download on the App Store" class="store-badge-img" width="194" height="56" loading="lazy">
            </a>
            <a href="${getApp.googlePlayUrl}" target="_blank" rel="noopener noreferrer" class="store-badge-link google-play-badge" aria-label="Get it on Google Play">
              <img src="/assets/google_play_badge.svg" alt="Get it on Google Play" class="store-badge-img" width="183" height="56" loading="lazy">
            </a>
          </div>
        </div>` : '';

      const vaultRow1CardSet = `
                <div class="vault-card vault-card-white">
                  <div class="vault-card-icon-wrap vault-icon-orange">
                    <img src="/assets/vault/icon_stripe.svg" alt="" width="24" height="24">
                  </div>
                  <span class="vault-card-label">Signed copy</span>
                </div>
                <div class="vault-card vault-card-img">
                  <img src="/assets/vault/row1_img1.jpg" alt="" loading="lazy">
                </div>
                <div class="vault-card vault-card-white">
                  <div class="vault-card-icon-wrap vault-icon-grey">
                    <img src="/assets/vault/icon_wise.svg" alt="" width="24" height="24">
                  </div>
                  <span class="vault-card-label">Translate PDF</span>
                </div>
                <div class="vault-card vault-card-img">
                  <img src="/assets/vault/row1_img2.jpg" alt="" loading="lazy">
                </div>
                <div class="vault-card vault-card-white">
                  <div class="vault-card-icon-wrap vault-icon-grey">
                    <img src="/assets/vault/icon_business.svg" alt="" width="24" height="24">
                  </div>
                  <span class="vault-card-label">Team workspace</span>
                </div>
                <div class="vault-card vault-card-img">
                  <img src="/assets/vault/row1_img3.jpg" alt="" loading="lazy">
                </div>
                <div class="vault-card vault-card-white">
                  <div class="vault-card-icon-wrap vault-icon-grey">
                    <img src="/assets/vault/icon_tax.svg" alt="" width="24" height="24">
                  </div>
                  <span class="vault-card-label">Signing progress</span>
                </div>
                <div class="vault-card vault-card-img">
                  <img src="/assets/vault/row1_img4.jpg" alt="" loading="lazy">
                </div>`;

      const vaultRow2CardSet = `
                <div class="vault-card vault-card-white">
                  <div class="vault-card-icon-wrap vault-icon-grey">
                    <img src="/assets/vault/icon_card.svg" alt="" width="24" height="24">
                  </div>
                  <span class="vault-card-label">No card needed</span>
                </div>
                <div class="vault-card vault-card-img">
                  <img src="/assets/vault/row2_img1.jpg" alt="" loading="lazy">
                </div>
                <div class="vault-card vault-card-white">
                  <div class="vault-card-icon-wrap vault-icon-grey">
                    <img src="/assets/vault/icon_subs.svg" alt="" width="24" height="24">
                  </div>
                  <span class="vault-card-label">Reusable templates</span>
                </div>
                <div class="vault-card vault-card-img">
                  <img src="/assets/vault/row2_img2.jpg" alt="" loading="lazy">
                </div>
                <div class="vault-card vault-card-white">
                  <div class="vault-card-icon-wrap vault-icon-grey">
                    <img src="/assets/vault/icon_invoice.svg" alt="" width="24" height="24">
                  </div>
                  <span class="vault-card-label">Service agreement</span>
                </div>
                <div class="vault-card vault-card-img">
                  <img src="/assets/vault/row2_img3.jpg" alt="" loading="lazy">
                </div>
                <div class="vault-card vault-card-white">
                  <div class="vault-card-icon-wrap vault-icon-orange">
                    <img src="/assets/vault/icon_savings.svg" alt="" width="24" height="24">
                  </div>
                  <span class="vault-card-label">Signature field</span>
                </div>
                <div class="vault-card vault-card-img">
                  <img src="/assets/vault/row2_img4.jpg" alt="" loading="lazy">
                </div>`;

      // 6 full sets (48 cards per row = 8160px width) guarantees 100% continuous coverage with 0 empty gaps on any resolution up to 5K/8K
      const vaultRow1Tracks = Array(6).fill(vaultRow1CardSet).join('\n');
      const vaultRow2Tracks = Array(6).fill(vaultRow2CardSet).join('\n');

      vaultMockupHtml = `      <!-- ==========================================================================
           Vault Finance Mobile Mockup + Background Animated Slider Section
           With "Get the App" Header Content
           Reference: https://vaultfinance.framer.website/
           ========================================================================== -->
      <section class="vault-mockup-section dark-theme" id="vaultMockup" data-theme="dark" aria-label="Mobile Application and Account Ecosystem">
        <div class="vault-noise-overlay" aria-hidden="true"></div>
${vaultHeaderHtml}

        <!-- Interactive Stage: Slider + Phone Mockup -->
        <div class="vault-stage">
          <!-- Two-Row Animated Background Slider -->
          <div class="vault-slider-wrapper" aria-hidden="true">
            <!-- Row 1: Sliding Left -->
            <div class="vault-slider-row vault-slider-row-1">
              <div class="vault-slider-track vault-track-left">
${vaultRow1Tracks}
              </div>
            </div>

            <!-- Row 2: Sliding Right -->
            <div class="vault-slider-row vault-slider-row-2">
              <div class="vault-slider-track vault-track-right">
${vaultRow2Tracks}
              </div>
            </div>
          </div>

        <!-- Central Mobile Phone Mockup -->
        <div class="vault-phone-wrapper">
          <div class="vault-phone-shell">
            <div class="vault-phone-screen">
              <!-- Dynamic Island Notch -->
              <div class="vault-phone-notch" aria-hidden="true"></div>

              <!-- Phone Screen Image -->
              <img src="/assets/esyned_app_screen.jpg" alt="Esyned mobile app screen" class="vault-phone-screen-img" loading="eager">
            </div>
          </div>
        </div>
        <!-- End .vault-stage -->
      </div>
      </section>`;
    }

    const testimonialRegex = /<!-- =+[\r\n\s]+Customer Stories \/ Testimonials[\s\S]*?<\/section>/;
    content = content.replace(testimonialRegex, (vaultMockupHtml ? vaultMockupHtml + '\n\n' : '') + scenariosHtml);
  }

  // Inject product-specific Related Posts section directly above footer CTA
  const relatedSectionRegex = /<!-- =+[\r\n\s]+Related Posts Section[\s\S]*?<\/section>/;
  content = content.replace(relatedSectionRegex, renderRelatedPostsSection(p.id));

  // Custom Footer Tagline override
  if (p.footerTagline) {
    const taglineRegex = /<p class="footer-brand-desc">[\s\S]*?<\/p>/;
    content = content.replace(taglineRegex, `<p class="footer-brand-desc">\n                ${p.footerTagline}\n              </p>`);
  }

  // Custom CTA Banner override for product-specific conversion
  if (p.ctaBanner) {
    const defaultCtaRegex = /<!-- 1\. Full-width CTA Banner with Diagonal Ribbons -->[\s\S]*?<div class="footer-cta-banner">[\s\S]*?<\/div>\s*<\/div>\s*<\/div>\s*<\/div>/;
    const customCtaBanner = `<!-- 1. Full-width CTA Banner with Diagonal Ribbons -->
        <div class="footer-cta-banner">
          <div class="footer-inner-container">
            <div class="footer-cta-left">
              <h2 class="footer-cta-heading">${p.ctaBanner.heading}</h2>
            </div>
            <div class="footer-cta-right">
              <p class="footer-cta-subtext">
                ${p.ctaBanner.supportingText}
              </p>
              <div class="footer-cta-actions">
                <a href="${p.ctaBanner.primaryBtnLink}" class="btn-glossy">
                  <span class="btn-glossy-bezel" aria-hidden="true"></span>
                  <span class="btn-glossy-surface">
                    <span class="btn-glossy-sheen" aria-hidden="true"></span>
                    <span class="btn-text-roll">
                      <span class="roll-text-primary">${p.ctaBanner.primaryBtnText}</span>
                      <span class="roll-text-clone" aria-hidden="true">${p.ctaBanner.primaryBtnText}</span>
                    </span>
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>`;

    content = content.replace(defaultCtaRegex, customCtaBanner);
  }

  // Write root file
  fs.writeFileSync(path.resolve(`${p.id}.html`), content, 'utf-8');
  console.log(`Generated ${p.id}.html`);

  // Write directory index.html
  const dirPath = path.resolve(p.id);
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
  fs.writeFileSync(path.resolve(dirPath, 'index.html'), content, 'utf-8');
  console.log(`Generated ${p.id}/index.html`);
});
