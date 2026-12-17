(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.AGRIONA_QUESTIONS = factory();
  }
}(typeof self !== 'undefined' ? self : this, function () {
  return [
    {
      id: 1,
      number: '01',
      category: 'BUSINESS OBJECTIVE',
      question: 'What is the primary purpose of the new Agriona website?',
      options: {
        A: 'Present Agriona professionally and strengthen the brand image.',
        B: 'Showcase products and generate customer enquiries.',
        C: 'Help customers discover products, contact dealers and generate sales opportunities.',
        D: 'Build a long-term digital platform connecting farmers, dealers, sales and after-sales services.'
      }
    },
    {
      id: 2,
      number: '02',
      category: 'BUSINESS OBJECTIVE',
      question: 'What would make you consider the website successful?',
      options: {
        A: 'It looks modern, professional and represents Agriona well.',
        B: 'More people view products and submit enquiries.',
        C: 'The website generates qualified leads, dealer enquiries, demos and quotation requests.',
        D: 'The website becomes an important digital channel for sales, customers, dealers and management.'
      }
    },
    {
      id: 3,
      number: '03',
      category: 'CUSTOMER JOURNEY',
      question: 'When a farmer visits the website, what should happen first?',
      options: {
        A: 'He should understand who Agriona is and what the company offers.',
        B: 'He should easily browse and find the required product.',
        C: 'He should be guided toward the right machine based on his requirement.',
        D: 'He should be able to go from requirement → recommendation → dealer → quotation → purchase → service.'
      }
    },
    {
      id: 4,
      number: '04',
      category: 'CUSTOMER JOURNEY',
      question: 'How important is it to understand what machine is suitable for a particular farmer?',
      options: {
        A: 'Not very important; the product catalogue is sufficient.',
        B: 'Important; customers should have good product information.',
        C: 'Very important; the website should recommend products based on crop, tractor HP and application.',
        D: 'Critical; Agriona should build an intelligent product recommendation system.'
      }
    },
    {
      id: 5,
      number: '05',
      category: 'PRODUCT DISCOVERY',
      question: 'How should customers find products?',
      options: {
        A: 'Through normal product categories.',
        B: 'Through categories, search and filters.',
        C: 'Through categories, crop, farming operation, tractor HP and farm size.',
        D: 'Through an intelligent “Find My Machine” journey that recommends the best options.'
      }
    },
    {
      id: 6,
      number: '06',
      category: 'PRODUCT EXPERIENCE',
      question: 'How detailed should product pages be?',
      options: {
        A: 'Product name, images and basic description.',
        B: 'Product description, specifications and brochure.',
        C: 'Detailed specifications, applications, compatibility, videos, downloads and enquiry options.',
        D: 'Complete digital product experience including comparison, compatibility, recommendation, quotation and dealer availability.'
      }
    },
    {
      id: 7,
      number: '07',
      category: 'PRODUCT EXPERIENCE',
      question: 'What is your view on product comparison?',
      options: {
        A: 'Not necessary.',
        B: 'Useful but not essential.',
        C: 'Customers should be able to compare Agriona models.',
        D: 'Comparison should be a core buying tool along with tractor compatibility and recommendation.'
      }
    },
    {
      id: 8,
      number: '08',
      category: 'PRODUCT COMPATIBILITY',
      question: 'Should customers be able to enter their tractor information?',
      options: {
        A: 'No, dealers can handle that.',
        B: 'It could be useful for some products.',
        C: 'Yes, the website should show compatible machines based on tractor HP/model.',
        D: 'Yes, this should become part of a complete machine recommendation engine.'
      }
    },
    {
      id: 9,
      number: '09',
      category: 'DEALER NETWORK',
      question: 'What role should the dealer network play on the website?',
      options: {
        A: 'Simply display dealer information.',
        B: 'Allow customers to find and contact dealers.',
        C: 'Automatically connect enquiries with relevant dealers.',
        D: 'Give dealers their own digital portal to manage leads, quotations, demos and customers.'
      }
    },
    {
      id: 10,
      number: '10',
      category: 'SALES WORKFLOW',
      question: 'How should an enquiry be handled?',
      options: {
        A: 'Customer submits a contact form and Agriona receives an email.',
        B: 'Enquiry is stored and followed up by the sales team.',
        C: 'Enquiry is automatically categorised and assigned to the relevant person/dealer.',
        D: 'Complete workflow: Lead → Assignment → Follow-up → Demo → Quote → Sale → Customer record.'
      }
    },
    {
      id: 11,
      number: '11',
      category: 'SALES WORKFLOW',
      question: 'How important is online quotation?',
      options: {
        A: 'Not necessary; customers can call.',
        B: 'A basic “Request Quote” form is enough.',
        C: 'Customers should be able to request quotations for specific models.',
        D: 'Quotation should become part of an integrated digital sales workflow.'
      }
    },
    {
      id: 12,
      number: '12',
      category: 'DEALER RECRUITMENT',
      question: 'What should “Become a Dealer” mean?',
      options: {
        A: 'A simple contact form.',
        B: 'An application form with basic business information.',
        C: 'A structured application with documents, location and business details.',
        D: 'Complete digital dealer onboarding with application → verification → approval → dealer account.'
      }
    },
    {
      id: 13,
      number: '13',
      category: 'AFTER SALES',
      question: 'How important is after-sales functionality?',
      options: {
        A: 'We mainly need a contact/support page.',
        B: 'Customers should have access to manuals, brochures and contact information.',
        C: 'Customers should be able to request service, warranty support and spare parts.',
        D: 'Customers should have a complete digital machine lifecycle: warranty → service → parts → service history.'
      }
    },
    {
      id: 14,
      number: '14',
      category: 'AFTER SALES',
      question: 'Should customers register their purchased machine online?',
      options: {
        A: 'No, dealer records are sufficient.',
        B: 'It could be useful in the future.',
        C: 'Yes, for warranty and customer records.',
        D: 'Yes, and it should create a complete digital customer/machine profile.'
      }
    },
    {
      id: 15,
      number: '15',
      category: 'CMS',
      question: 'Who should manage website content?',
      options: {
        A: 'Developer/technical team.',
        B: 'Marketing team with developer support.',
        C: 'Agriona employees should independently manage products, dealers, news and content.',
        D: 'Different departments should have role-based CMS access and approval workflows.'
      }
    },
    {
      id: 16,
      number: '16',
      category: 'CMS',
      question: 'How should product information be maintained?',
      options: {
        A: 'Developer updates it when required.',
        B: 'Marketing provides information and developer updates it.',
        C: 'Product managers should manage specifications through CMS.',
        D: 'Product data should have structured fields, approval, version history and publishing workflows.'
      }
    },
    {
      id: 17,
      number: '17',
      category: 'ANALYTICS',
      question: 'How important is management analytics?',
      options: {
        A: 'Basic website visitor statistics are enough.',
        B: 'We should know which products are being viewed.',
        C: 'We should track products, enquiries, locations, dealers and conversions.',
        D: 'Management should have a complete business dashboard showing customer demand, product performance, dealer performance and sales opportunities.'
      }
    },
    {
      id: 18,
      number: '18',
      category: 'FUTURE VISION',
      question: 'Where do you see the Agriona website in 3 years?',
      options: {
        A: 'A much better corporate website.',
        B: 'A strong product catalogue and lead-generation website.',
        C: 'A digital sales and customer-support platform.',
        D: 'A complete Agriona digital ecosystem connecting farmers, dealers, products, sales, service and data.'
      }
    },
    {
      id: 19,
      number: '19',
      category: 'FUTURE VISION',
      question: 'What is your opinion about AI recommendations, voice search and regional languages?',
      options: {
        A: 'Not necessary right now.',
        B: 'Interesting but low priority.',
        C: 'Useful features that we can introduce after the core website.',
        D: 'Important capabilities for Agriona\'s long-term digital strategy.'
      }
    },
    {
      id: 20,
      number: '20',
      category: 'FUTURE VISION',
      question: 'If budget and technology were not constraints, what would you want the website to become?',
      options: {
        A: 'The best-looking agricultural machinery website.',
        B: 'The best product discovery and enquiry website.',
        C: 'The best digital sales platform for agricultural machinery.',
        D: 'A complete digital ecosystem where a farmer can discover, select, buy and maintain Agriona machinery.'
      }
    }
  ];
}));

