import type { DemoPrompt } from "@/types";

export const INTERACTIVE_DEMO_SECTION = {
  id: "demo",
  title: "See CodePilot in action",
  description:
    "Try our AI assistant — no signup required. Click Generate to watch it analyze code in real time.",
} as const;

export const DEMO_PROMPTS: DemoPrompt[] = [
  {
    id: "review",
    label: "Code Review",
    prompt: "Review this authentication middleware for security issues.",
    response: `I've analyzed your authentication middleware. Here are my findings:

**Critical Issues**
• JWT secret is hardcoded on line 12 — move to environment variables
• Missing token expiration validation in \`verifyToken()\`

**Recommendations**
• Add rate limiting to prevent brute-force attacks
• Implement refresh token rotation
• Use \`httpOnly\` cookies instead of localStorage

**Suggested Fix**
\`\`\`typescript
const secret = process.env.JWT_SECRET;
if (!secret) throw new Error("JWT_SECRET required");
\`\`\`

Overall score: 6/10 — address critical issues before deploying.`,
  },
  {
    id: "docs",
    label: "Generate Docs",
    prompt: "Generate API documentation for the UserService class.",
    response: `Here's the generated documentation for \`UserService\`:

## UserService

Handles user lifecycle operations including creation, authentication, and profile management.

### Methods

**\`createUser(data: CreateUserDto): Promise<User>\`**
Creates a new user account with email verification.

**\`authenticate(credentials: AuthDto): Promise<AuthToken>\`**
Validates credentials and returns JWT tokens.

**\`updateProfile(id: string, data: UpdateProfileDto): Promise<User>\`**
Updates user profile fields with validation.

### Example
\`\`\`typescript
const user = await userService.createUser({
  email: "dev@codepilot.ai",
  password: "secure-password",
});
\`\`\``,
  },
  {
    id: "search",
    label: "Smart Search",
    prompt: "Find all functions that handle payment processing.",
    response: `Found 4 payment-related functions across 3 files:

**payments/stripe.ts**
• \`processPayment(amount, customerId)\` — line 24
• \`refundPayment(transactionId)\` — line 89

**checkout/handler.ts**
• \`validatePaymentMethod(method)\` — line 15

**webhooks/stripe.ts**
• \`handlePaymentWebhook(event)\` — line 42

**Dependency graph:** All functions depend on \`StripeClient\` initialized in \`lib/stripe.ts\`.

Would you like me to trace the full payment flow?`,
  },
];

export const DEMO_DEFAULT_PROMPT_ID = DEMO_PROMPTS[0].id;
