import { Request, Response } from 'express';
import Claim from '../models/Claim';
import Deal from '../models/Deal';

export const createClaim = async (req: Request, res: Response) => {
  const { dealId } = req.body;
  const userId = req.user._id;

  try {
    const deal = await Deal.findById(dealId);

    if (!deal) {
      res.status(404).json({ message: 'Deal not found' });
      return;
    }

    // Check if locked and user is not verified
    // In this assignment, we assume "verified" means some criteria. 
    // The prompt says "Certain deals are locked and require verification".
    // "Unverified users must not be able to claim locked deals."
    if (deal.isLocked && !req.user.isVerified) {
        // For the sake of this demo, let's allow users to "verify" themselves or just block it.
        // Or better, let's say "isVerified" is a field on User.
        res.status(403).json({ message: 'User is not verified to claim this locked deal.' });
        return;
    }

    const existingClaim = await Claim.findOne({ user: userId, deal: dealId });

    if (existingClaim) {
      res.status(400).json({ message: 'You have already claimed this deal.' });
      return;
    }

    const claim = await Claim.create({
      user: userId,
      deal: dealId,
      status: 'approved', // Auto approve for now
    });

    res.status(201).json(claim);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const getMyClaims = async (req: Request, res: Response) => {
  try {
    const claims = await Claim.find({ user: req.user._id }).populate('deal');
    res.json(claims);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};
