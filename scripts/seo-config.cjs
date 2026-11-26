/**
 * Centralised SEO configuration for all Unislate pages.
 * Edit values here — the generate-product-pages.js script reads this file
 * and injects the correct metadata into each generated product page.
 *
 * Rules:
 *  - title: ≤ 60 characters
 *  - description: ≤ 155 characters
 *  - No invented claims, ratings or statistics
 *  - No AggregateRating or Review schema
 */

'use strict';

module.exports = {
  // ─── Homepage (Unislate) ───────────────────────────────────────────────────
  home: {
    title: 'Unislate | Products Built to Last, by SAGOUS B.V.',
    description: 'Unislate brings together products for workforce management, QR codes, forms and relationships — built, hosted and maintained by SAGOUS B.V.',
    canonical: 'https://www.unislate.com/',
    robots: 'index,follow',
    og: {
      title: 'Unislate | Products Built to Last',
      description: 'Workforce management, QR codes, online forms and meaningful relationships — four products built and maintained by SAGOUS B.V.',
      type: 'website',
      url: 'https://www.unislate.com/',
      siteName: 'Unislate'
    },
    twitter: {
      card: 'summary_large_image',
      title: 'Unislate | Products Built to Last',
      description: 'Workforce management, QR codes, online forms and meaningful relationships — built by SAGOUS B.V.'
    },
    jsonld: {
      organization: {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: 'SAGOUS B.V.',
        url: 'https://www.unislate.com/',
        logo: 'https://www.unislate.com/assets/logo.svg',
        sameAs: []
      },
      website: {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: 'Unislate',
        url: 'https://www.unislate.com/'
      }
    }
  },

  // ─── HRMS ─────────────────────────────────────────────────────────────────
  hrms: {
    title: 'Cloud HRMS for Hiring, Payroll & Projects | Unislate',
    description: 'Cloud HRMS that unites hiring, attendance, leave, payroll, projects and expense claims in one secure workspace for every company. Book a demo.',
    canonical: 'https://www.unislate.com/hrms',
    robots: 'index,follow',
    og: {
      title: 'Cloud HRMS for Hiring, Payroll & Projects',
      description: 'One cloud platform for hiring, attendance, leave, payroll, projects and finance, with a secure workspace for every company.',
      type: 'website',
      url: 'https://www.unislate.com/hrms',
      siteName: 'Unislate'
    },
    twitter: {
      card: 'summary_large_image',
      title: 'Cloud HRMS for Hiring, Payroll & Projects | Unislate',
      description: 'One cloud platform for hiring, attendance, leave, payroll, projects and finance, with a secure workspace for every company.'
    },
    jsonld: {
      softwareApplication: {
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: 'Unislate HRMS',
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Web',
        url: 'https://www.unislate.com/hrms',
        description: 'Cloud HRMS that unites hiring, attendance, leave, payroll, projects and expense claims in one secure workspace.',
        offers: {
          '@type': 'Offer',
          priceCurrency: 'EUR',
          availability: 'https://schema.org/OnlineOnly'
        }
      },
      organization: {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: 'SAGOUS B.V.',
        url: 'https://www.unislate.com/',
        logo: 'https://www.unislate.com/assets/logo.svg'
      },
      faqPage: {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'What does Unislate actually do?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Unislate connects to the systems your finance team already uses, such as accounting, banking, billing and spreadsheets. Anyone can ask a question in plain language and get an answer with the source behind every figure. It keeps watch on the numbers you care about, alerts the right person when something moves, and runs routine work like reconciliations and reports, with a person approving anything that matters.'
            }
          },
          {
            '@type': 'Question',
            name: 'Which tools does Unislate connect to?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Unislate connects to QuickBooks, NetSuite, Xero, Stripe, Salesforce, HubSpot, Slack, corporate banking feeds, Google Sheets, Microsoft Excel, and document repositories.'
            }
          },
          {
            '@type': 'Question',
            name: 'How do we know the answers are right?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Every calculation references the exact source rows, spreadsheet cells, or PDF documents behind it, with full mathematical formulas displayed transparently.'
            }
          },
          {
            '@type': 'Question',
            name: 'Is our financial data secure?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Unislate is SOC 2 Type II certified. All data is encrypted with AES-256 at rest and TLS 1.3 in transit with human-in-the-loop approvals.'
            }
          },
          {
            '@type': 'Question',
            name: 'Do we need to replace our current tools?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'No. Unislate connects with your existing systems without replacing anything. It runs alongside your current software, reading data and syncing updates seamlessly.'
            }
          },
          {
            '@type': 'Question',
            name: 'How long does it take to get started?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Most teams connect their primary data sources and start seeing insights in less than ten minutes, with no complex engineering or lengthy setup required.'
            }
          }
        ]
      }
    }
  },

  // ─── Lagnora ──────────────────────────────────────────────────────────────
  lagnora: {
    title: 'Lagnora: South Asian Matrimony in Europe, On Your Terms',
    description: 'Invite-only matrimony for South Asians in Europe. Identity-checked members, privacy by design, family only when you invite them. Join the waitlist.',
    canonical: 'https://lagnora.com/',
    robots: 'index,follow',
    og: {
      title: 'Lagnora: Serious Relationships for South Asians in Europe',
      description: 'Invite-only beta built in the Netherlands. Identity-checked members, privacy by design and family involvement only when you invite it.',
      type: 'website',
      url: 'https://lagnora.com/',
      siteName: 'Lagnora'
    },
    twitter: {
      card: 'summary_large_image',
      title: 'Lagnora: South Asian Matrimony in Europe, On Your Terms',
      description: 'Invite-only beta built in the Netherlands. Identity-checked members, privacy by design and family involvement only when you invite it.'
    },
    jsonld: {
      organization: {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: 'SAGOUS B.V.',
        url: 'https://lagnora.com/',
        logo: 'https://www.unislate.com/assets/logo.svg'
      },
      website: {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: 'Lagnora',
        url: 'https://lagnora.com/'
      },
      faqPage: {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'What is Lagnora?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Lagnora is a platform for South Asians in Europe who want a serious relationship or marriage. It\'s built in the Netherlands around individual choice, privacy and optional family involvement.'
            }
          },
          {
            '@type': 'Question',
            name: 'Is Lagnora a dating app or a matrimony platform?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'It sits apart from both. There\'s no swipe culture, and it\'s designed for serious relationships and marriage, with room for family when you want it.'
            }
          },
          {
            '@type': 'Question',
            name: 'How does family involvement work?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'You invite trusted family members when you choose. They can support and suggest, while your profile, conversations and decisions remain yours.'
            }
          },
          {
            '@type': 'Question',
            name: 'How does identity verification work?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'During the beta, identity checks run live through Veriff, and passing one is a condition of becoming discoverable. Members who pass show an Identity verified badge in the latest version of the app.'
            }
          },
          {
            '@type': 'Question',
            name: 'Is my data private?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Lagnora is privacy-conscious by design. Privacy controls let you choose what you share, and European privacy principles shaped the product from the start.'
            }
          },
          {
            '@type': 'Question',
            name: 'How do I get access?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Lagnora is an invite-only beta on iOS and Android. Join the waitlist, verify your email and choose your device, and we\'ll send your invitation. Joining the waitlist isn\'t admission.'
            }
          }
        ]
      }
    }
  },

  // ─── Scanduro ─────────────────────────────────────────────────────────────
  scanduro: {
    title: 'Scanduro: Permanent QR Codes & Short Links for Print',
    description: 'Create, verify and manage dynamic QR codes for print. Pre-press verification, cookie-free analytics on EU-hosted infrastructure. Free to start.',
    canonical: 'https://scanduro.com/',
    robots: 'index,follow',
    og: {
      title: 'Scanduro: Permanent QR Codes for Print',
      description: 'Dynamic QR codes and short links built for print. Pre-press verification, cookie-free analytics, EU-hosted. The ink dries — the link keeps working.',
      type: 'website',
      url: 'https://scanduro.com/',
      siteName: 'Scanduro'
    },
    twitter: {
      card: 'summary_large_image',
      title: 'Scanduro: Permanent QR Codes & Short Links for Print',
      description: 'Pre-press verification, cookie-free analytics, EU-hosted. The ink dries — the link keeps working.'
    },
    jsonld: {
      softwareApplication: {
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: 'Scanduro',
        applicationCategory: 'WebApplication',
        operatingSystem: 'Web',
        url: 'https://scanduro.com/',
        description: 'Create, verify and manage dynamic QR codes and short links for print, with pre-press verification and cookie-free scan analytics.'
      },
      faqPage: {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'What is Scanduro?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Scanduro is a web platform for creating, verifying and managing permanent dynamic QR codes and short links for print.'
            }
          },
          {
            '@type': 'Question',
            name: 'Do QR codes expire?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'It depends on the platform, and many dynamic codes stop working when a subscription ends. With Scanduro, the printed short URL keeps resolving after you cancel. Cancelling stops editing and analytics, never the redirect. The terms list the exceptions.'
            }
          },
          {
            '@type': 'Question',
            name: 'What is pre-press verification?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'It\'s a check on your code before it goes to press, so problems surface before they\'re printed. You can try the QR code scan test on the site.'
            }
          },
          {
            '@type': 'Question',
            name: 'Are scan analytics really cookie-free?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes. Scanduro\'s analytics run on EU-hosted infrastructure and set no cookies on scans.'
            }
          },
          {
            '@type': 'Question',
            name: 'How much does Scanduro cost?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Plans run from free to agency volume. Paid plans start from €9 a month, excluding VAT. The pricing page has current limits.'
            }
          },
          {
            '@type': 'Question',
            name: 'Can I use it for restaurant menus or packaging?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes. Scanduro has dedicated pages for QR code menus, QR ordering for restaurants, bars and cafes, and packaging and labels.'
            }
          }
        ]
      }
    }
  },

  // ─── Forms ────────────────────────────────────────────────────────────────
  forms: {
    title: 'Forms by SAGOUS: Online Form Builder | Unislate',
    description: 'Build polished online forms, share them anywhere and read every response in one organised view. Forms by SAGOUS — part of Unislate.',
    canonical: 'https://forms.unislate.com/',
    robots: 'index,follow',
    og: {
      title: 'Forms by SAGOUS: Online Form Builder',
      description: 'Build polished online forms, share them anywhere and read every response in one organised view.',
      type: 'website',
      url: 'https://forms.unislate.com/',
      siteName: 'Unislate'
    },
    twitter: {
      card: 'summary_large_image',
      title: 'Forms by SAGOUS: Online Form Builder | Unislate',
      description: 'Build polished online forms, share them anywhere and read every response in one organised view.'
    },
    jsonld: {
      softwareApplication: {
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: 'Forms by SAGOUS',
        applicationCategory: 'WebApplication',
        operatingSystem: 'Web',
        url: 'https://forms.unislate.com/',
        description: 'An online form builder that lets you design polished forms, share them anywhere and collect responses in one organised view.'
      },
      organization: {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: 'SAGOUS B.V.',
        url: 'https://www.unislate.com/',
        logo: 'https://www.unislate.com/assets/logo.svg'
      },
      // Note: FAQ items 4 (mobile placeholder) and 5 (pricing placeholder) are SKIPPED
      faqPage: {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'What is Forms by SAGOUS?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Forms by SAGOUS is an online form builder. You build forms, collect responses and share them anywhere.'
            }
          },
          {
            '@type': 'Question',
            name: 'Where can I share my forms?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Anywhere your audience is. Forms are designed to be shared wherever people already are.'
            }
          },
          {
            '@type': 'Question',
            name: 'Where do I see my responses?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'In one organised view, so every answer is in the same place.'
            }
          },
          {
            '@type': 'Question',
            name: 'Who is behind Forms?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Forms is a Unislate product, built and maintained by SAGOUS B.V.'
            }
          }
        ]
      }
    }
  },

  // ─── About ────────────────────────────────────────────────────────────────
  about: {
    title: 'About Unislate | Products Built to Last by SAGOUS B.V.',
    description: 'Learn about Unislate and SAGOUS B.V. — the company behind HRMS, Lagnora, Scanduro and Forms. Our mission, values and team.',
    canonical: 'https://www.unislate.com/about',
    robots: 'index,follow',
    og: {
      title: 'About Unislate | Products Built to Last',
      description: 'Learn about Unislate and SAGOUS B.V. — the company behind HRMS, Lagnora, Scanduro and Forms.',
      type: 'website',
      url: 'https://www.unislate.com/about',
      siteName: 'Unislate'
    }
  },

  // ─── Contact ──────────────────────────────────────────────────────────────
  contact: {
    title: 'Contact Unislate | Book a Demo or Get in Touch',
    description: 'Get a custom demo of any Unislate product, or reach out directly. We\'re here for teams who want to see it with their own data.',
    canonical: 'https://www.unislate.com/contact',
    robots: 'index,follow',
    og: {
      title: 'Contact Unislate | Book a Demo',
      description: 'Get a custom demo of any Unislate product, or reach out directly.',
      type: 'website',
      url: 'https://www.unislate.com/contact',
      siteName: 'Unislate'
    }
  },

  // ─── Blog ─────────────────────────────────────────────────────────────────
  blogs: {
    title: 'Blog | Insights & Resources from Unislate',
    description: 'Guides, product updates and insights on workforce management, QR codes for print, online forms and relationship technology from the Unislate team.',
    canonical: 'https://www.unislate.com/blogs',
    robots: 'index,follow',
    og: {
      title: 'Blog | Insights & Resources from Unislate',
      description: 'Guides, product updates and insights on workforce management, QR codes for print, online forms and relationship technology.',
      type: 'website',
      url: 'https://www.unislate.com/blogs',
      siteName: 'Unislate'
    }
  }
};
