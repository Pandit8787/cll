import { Request, Response } from 'express';
import Deal from '../models/Deal';

export const getDeals = async (req: Request, res: Response) => {
  try {
    const deals = await Deal.find({});
    res.json(deals);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const getDealById = async (req: Request, res: Response) => {
  try {
    const deal = await Deal.findById(req.params.id);
    if (deal) {
      res.json(deal);
    } else {
      res.status(404).json({ message: 'Deal not found' });
    }
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

// Seed function to populate DB
export const seedDeals = async (req: Request, res: Response) => {
  const dealsData = [
    {
      title: 'AWS Activate',
      description: 'Get $1000 in AWS credits for 2 years.',
      partnerName: 'Amazon Web Services',
      partnerLogo: 'https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg',
      discountDetails: '$1000 Credits',
      category: 'Cloud',
      link: 'https://aws.amazon.com/activate/',
      isLocked: true,
      eligibility: 'New startup, bootstrapped or funded.',
    },
    {
      title: 'HubSpot for Startups',
      description: 'Up to 90% off HubSpot software for eligible startups.',
      partnerName: 'HubSpot',
      partnerLogo: 'https://upload.wikimedia.org/wikipedia/commons/1/15/HubSpot_Logo.png',
      discountDetails: '90% Off',
      category: 'Marketing',
      link: 'https://www.hubspot.com/startups',
      isLocked: false,
      eligibility: 'Less than $2M funding.',
    },
    {
      title: 'Notion',
      description: '6 months free of Notion Plus with AI.',
      partnerName: 'Notion',
      partnerLogo: 'https://upload.wikimedia.org/wikipedia/commons/4/45/Notion_app_logo.png',
      discountDetails: '6 Months Free',
      category: 'Productivity',
      link: 'https://www.notion.so/startups',
      isLocked: true,
      eligibility: 'New workspace only.',
    },
    {
      title: 'Stripe',
      description: '$50,000 in fee-free processing.',
      partnerName: 'Stripe',
      partnerLogo: 'https://upload.wikimedia.org/wikipedia/commons/b/ba/Stripe_Logo%2C_revised_2016.svg',
      discountDetails: '$50k Fee-Free',
      category: 'Finance',
      link: 'https://stripe.com/startups',
      isLocked: true,
      eligibility: 'New account.',
    },
    {
      title: 'Linear',
      description: '6 months free of the standard plan.',
      partnerName: 'Linear',
      partnerLogo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c8/Linear_logo.svg/1200px-Linear_logo.svg.png',
      discountDetails: '6 Months Free',
      category: 'Productivity',
      link: 'https://linear.app/',
      isLocked: false,
      eligibility: 'Early stage startups.',
    },
     {
      title: 'Vercel',
      description: 'Pro plan free for 3 months.',
      partnerName: 'Vercel',
      partnerLogo: 'https://assets.vercel.com/image/upload/v1588805858/repositories/vercel/logo.png',
      discountDetails: '3 Months Pro',
      category: 'Cloud',
      link: 'https://vercel.com/startups',
      isLocked: true,
      eligibility: 'Hobby users upgrading.',
    }
  ];

  try {
    await Deal.deleteMany({});
    const createdDeals = await Deal.insertMany(dealsData);
    res.json(createdDeals);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};
