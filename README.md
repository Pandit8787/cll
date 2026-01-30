# Startup Benefits Platform

A platform for startup founders, early-stage teams, and indie hackers to access exclusive deals on premium SaaS tools.

## Features

- **User Authentication**: Register and login with email/password. JWT-based session management.
- **Deals Listing**: Browse and search for exclusive deals from partners like AWS, HubSpot, Notion, etc.
- **Deal Details**: View detailed information about each deal, including eligibility and discount details.
- **Locked Deals**: Some deals are locked and require user verification (mocked) to access.
- **Claims System**: Users can claim deals, which are tracked in their dashboard.
- **User Dashboard**: View profile information and status of claimed deals.
- **Responsive UI**: Built with Tailwind CSS for a modern, responsive design.
- **Animations**: Smooth transitions and interactions using Framer Motion.

## Tech Stack

- **Frontend**: Next.js 14 (App Router), TypeScript, Tailwind CSS, Framer Motion, Axios, Lucide React.
- **Backend**: Node.js, Express.js, MongoDB (Mongoose), JWT, Bcrypt.

## Setup Instructions

### Prerequisites

- Node.js (v18+ recommended)
- MongoDB (Local or Atlas URI)

### Installation

1.  **Clone the repository**
    ```bash
    git clone <repository-url>
    cd startup-benefits-platform
    ```

2.  **Backend Setup**
    ```bash
    cd server
    npm install
    ```
    Create a `.env` file in the `server` directory:
    ```env
    PORT=5000
    MONGO_URI=your_mongodb_connection_string
    JWT_SECRET=your_jwt_secret_key
    ```
    Start the server:
    ```bash
    npm run dev
    ```

3.  **Frontend Setup**
    ```bash
    cd client
    npm install
    ```
    Start the client:
    ```bash
    npm run dev
    ```

4.  **Seed Data**
    To populate the database with initial deals, run:
    ```bash
    curl http://localhost:5000/api/deals/seed
    ```
    Or visit the URL in your browser.

## Application Flow

1.  **Landing Page**: Users arrive at the landing page showcasing the value proposition.
2.  **Register/Login**: Users create an account to access deals.
3.  **Browse Deals**: Users can filter and search for specific tools.
4.  **View Deal**: Detailed view shows discount info. If locked, users must verify (mocked via database flag).
5.  **Claim Deal**: Users click "Claim Deal".
6.  **Dashboard**: Users can see their claimed deals and their status (Pending/Approved).

## API Endpoints

- `POST /api/auth/register`: Create a new user.
- `POST /api/auth/login`: Authenticate user and get token.
- `GET /api/auth/me`: Get current user profile.
- `GET /api/deals`: List all deals (supports search/filter).
- `GET /api/deals/:id`: Get single deal details.
- `GET /api/deals/seed`: Seed database with sample deals.
- `POST /api/claims`: Claim a deal.
- `GET /api/claims`: Get user's claimed deals.

## Limitations & Future Improvements

- **Email Verification**: Currently, the `isVerified` flag on users is manual/mocked. Real implementation would use email magic links (e.g., SendGrid/Resend).
- **Admin Panel**: No UI for admins to add/edit deals or approve claims.
- **3D Elements**: Could be enhanced with Three.js for more immersive visuals.
- **Payment Integration**: Future scope could include paid memberships for premium deals.
