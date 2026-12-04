import { test } from '@playwright/test';
import { POManager } from '../pages/POManager';
import { createRegistrationData, saveCredentials } from '../utils/testData';

test('Register a new user', async ({ page }) => {
  const poManager = new POManager(page);
  const registrationData = createRegistrationData();

  await poManager.getHomePage().open();
  await poManager.getHomePage().goToRegistration();
  await poManager.getRegisterPage().fillRegistrationDetails(registrationData);
  await poManager.getRegisterPage().submitRegistration();
  await poManager.getRegisterPage().verifyRegistrationSuccess();
  await saveCredentials({ email: registrationData.email, password: registrationData.password });
});
