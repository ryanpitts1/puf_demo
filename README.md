# PUF Demo

This is an [Expo](https://expo.dev) project that uses **Wix React Native Navigation** (RNN) for native navigation with bottom tabs.

## Get started

1. Install dependencies

   ```bash
   npm install
   ```

2. **Native setup (required for RNN)**
   See [RNN_SETUP.md](./RNN_SETUP.md) for linking RNN and running on iOS/Android.

3. Start the dev server

   ```bash
   npx expo start
   ```

4. Run on a device/simulator (development build; Expo Go does not support RNN):

   ```bash
   npx expo run:ios
   npx expo run:android
   ```

Navigation is configured in **index.tsx** (screen registration and root layout). Screens live in **screens/**.

## Get a fresh project

When you're ready, run:

```bash
npm run reset-project
```

This command will move the starter code to the **app-example** directory and create a blank **app** directory where you can start developing.

## Learn more

To learn more about developing your project with Expo, look at the following resources:

- [Expo documentation](https://docs.expo.dev/): Learn fundamentals, or go into advanced topics with our [guides](https://docs.expo.dev/guides).
- [Learn Expo tutorial](https://docs.expo.dev/tutorial/introduction/): Follow a step-by-step tutorial where you'll create a project that runs on Android, iOS, and the web.

## Join the community

Join our community of developers creating universal apps.

- [Expo on GitHub](https://github.com/expo/expo): View our open source platform and contribute.
- [Discord community](https://chat.expo.dev): Chat with Expo users and ask questions.
