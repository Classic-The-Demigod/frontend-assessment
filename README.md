# Crypto Checkout Widget

A production-ready, embeddable cryptocurrency checkout experience built with Next.js, TypeScript, React Hook Form, and Zod validation. This widget enables users to convert crypto to fiat currency with a seamless, multi-step payment flow.

## Features

- ✅ **Type-safe forms** with Zod schema validation
- ✅ **Clean component architecture** with separation of concerns
- ✅ **Comprehensive error handling** and logging system
- ✅ **Real-time exchange rate calculation** (mocked)
- ✅ **Bank account verification** (mocked)
- ✅ **Multi-step checkout flow** with state management
- ✅ **Responsive design** maintained from original UI
- ✅ **Production-ready** error logging infrastructure

## Tech Stack

- **Framework:** Next.js 14+ (App Router)
- **Language:** TypeScript
- **Form Management:** React Hook Form
- **Validation:** Zod
- **UI Components:** shadcn/ui
- **Styling:** Tailwind CSS

## Project Structure

```
src/
├── app/
│   ├── layout.tsx                    # Root layout with providers
│   ├── page.tsx                      # Main checkout page
|   └── payment-confirmation/
│       └── page.tsx                  # Payment Confirmation page
│   └── recipient-details/
│       └── page.tsx                  # Recipient details page
├── components/
│   ├── checkout/
│   │   ├── TransactionForm.tsx       # Step 1: Transaction details
│   │   ├── RecipientDetailsForm.tsx  # Step 2: Recipient info
│   │   ├── CurrencySelector.tsx      # Reusable currency picker
│   │   └── WalletSelector.tsx        # Reusable wallet picker
│   └── ui/                           # shadcn/ui components
├── contexts/
│   └── CheckoutContext.tsx           # Global checkout state
├── lib/
│   ├── validations/
│   │   └── checkout.ts               # Zod schemas
│   ├── types/
│   │   └── checkout.ts               # TypeScript interfaces
│   ├── constants/
│   │   └── checkout.ts               # Static data (wallets, currencies)
```

## Setup Instructions

### Prerequisites

- Node.js 18+
- npm, yarn, or pnpm

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd crypto-checkout
   ```

2. **Install dependencies**

   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Install required packages** (if not already in package.json)

   ```bash
   npm install react-hook-form @hookform/resolvers zod
   ```

4. **Set up shadcn/ui components**

   If you haven't already initialized shadcn/ui, run:

   ```bash
   npx shadcn-ui@latest init
   ```

   Then add the required components:

   ```bash
   npx shadcn-ui@latest add button
   npx shadcn-ui@latest add input
   npx shadcn-ui@latest add select
   npx shadcn-ui@latest add popover
   npx shadcn-ui@latest add command
   ```

5. **Run the development server**

   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

6. **Open your browser**

   Navigate to [http://localhost:3000](http://localhost:3000)

## Usage

### Step 1: Transaction Details

1. Enter the amount you want to pay
2. Select cryptocurrency and fiat currency
3. Choose payment source and destination wallets
4. Click "Convert Now"

### Step 2: Recipient Details

1. Select your bank
2. Enter your 10-digit account number
3. Account name auto-verifies (mocked)
4. Click "Next" to complete

### Embedding in Other Applications

To embed this checkout widget in another application:

```tsx
// In your parent application
import { CheckoutProvider } from "@/contexts/CheckoutContext";

function App() {
  return (
    <CheckoutProvider>
      <YourCheckoutWidget />
    </CheckoutProvider>
  );
}
```

## Form Validation

All forms use Zod for runtime type checking and validation:

### Transaction Form Validation

- **Pay Amount:** Required, must be greater than 0
- **Pay Currency:** Required selection
- **Receive Amount:** Auto-calculated, read-only
- **Receive Currency:** Required selection
- **Pay From Wallet:** Required selection
- **Pay To Wallet:** Required selection

### Recipient Details Validation

- **Bank:** Required selection
- **Account Number:** Must be exactly 10 digits, numbers only
- **Account Name:** Auto-verified based on account number

## Assumptions & Trade-offs

### Assumptions

1. **Mock Data:**

   - Exchange rates are simulated (ETH to NGN ~1.6M rate)
   - Account verification is mocked with 1-second delay
   - Bank list is limited to Nigerian banks

2. **Single Currency Flow:**

   - Currently supports crypto-to-cash flow only
   - Other tabs (cash-to-crypto, crypto-to-fiat-loan) are UI-only

3. **Browser Environment:**

   - Assumes modern browser with JavaScript enabled
   - No server-side rendering considerations for form state

4. **No Authentication:**
   - No user authentication/authorization layer
   - Checkout is anonymous

### Trade-offs

1. **Client-Side Validation Only**

   - **Trade-off:** Zod validation runs client-side only
   - **Why:** Faster user feedback, reduced server load
   - **Production Note:** Should add server-side validation in API routes

2. **Context API for State Management**

   - **Trade-off:** Using React Context instead of Redux/Zustand
   - **Why:** Simpler for small-to-medium state, fewer dependencies
   - **When to Change:** If state becomes complex or needs persistence

3. **No Persistent Storage**

   - **Trade-off:** Checkout state resets on page refresh
   - **Why:** Security consideration for financial data
   - **Alternative:** Could use sessionStorage with encryption

4. **Mocked API Calls**

   - **Trade-off:** All external calls are simulated
   - **Why:** Focuses on form architecture and UX
   - **Production:** Replace with actual API endpoints

5. **Account Verification Timing**

   - **Trade-off:** Auto-verifies on 10-digit input, not on blur
   - **Why:** Better UX, immediate feedback
   - **Consideration:** More API calls (add debouncing in production)

6. **Error Boundaries**

   - **Trade-off:** No React Error Boundaries implemented
   - **Why:** Focused on form validation errors
   - **Production:** Should add for runtime error catching

7. **UI Library Choice**
   - **Trade-off:** Using shadcn/ui instead of Material-UI or Chakra
   - **Why:** Lightweight, customizable, Tailwind-native
   - **Consideration:** Less out-of-box functionality vs heavier libraries
