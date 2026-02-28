# otter-qa-playwright-foundation
Internal Playwright + TypeScript learning repository to enable QA engineers in test automation.

📦 Tech Stack
    1.Playwright
    2.TypeScript
    3.Page Object Model (POM)
    4.Environment-based configuration


    🚀 Getting Started
1️⃣ Clone the Repository
git clone https://github.com/Kavitha-rag/otter-qa-playwright-foundation.git
cd otter-qa-playwright-foundation

2️⃣ Install Dependencies
npm install
npx playwright install

🔐 Environment Configuration
This project uses environment variables for test configuration and credentials.
Each team member must create their own .env file locally.

📌 Create a .env File

In the root directory of the project:

touch .env

Add the following variables:

QA_URL=https://your-qa-environment-url.com
TEST_EMAIL=your-test-email@example.com
TEST_PASSWORD=your-test-password