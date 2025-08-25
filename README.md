# Firebase Studio

This is a NextJS starter in Firebase Studio.

To get started, take a look at src/app/page.tsx.

## Deployment

This application is ready to be deployed to Firebase App Hosting.

### Prerequisites

1.  **Node.js**: Make sure you have Node.js installed on your local machine.
2.  **Firebase CLI**: You'll need the Firebase CLI to deploy the app. If you don't have it, install it globally by running:
    ```bash
    npm install -g firebase-tools
    ```

### Steps to Deploy

1.  **Login to Firebase**: Open your terminal and log in to your Firebase account:
    ```bash
    firebase login
    ```

2.  **Build the Project**: Before deploying, you need to build the Next.js application for production. Run the following command in your project's root directory:
    ```bash
    npm run build
    ```

3.  **Deploy to App Hosting**: After the build is complete, deploy your application using the Firebase CLI:
    ```bash
    firebase apphosting:backends:deploy
    ```

    The CLI will guide you through selecting your Firebase project and will deploy the backend. After it's done, it will provide you with a URL where you can access your live application. You can then visit this URL from your phone or any other device.
