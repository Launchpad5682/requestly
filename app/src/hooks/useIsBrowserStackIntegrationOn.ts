import { useFeatureValue } from "@growthbook/growthbook-react";

export const useIsBrowserStackIntegrationOn = () => {
  const isBrowserStackIntegrationEnabled = useFeatureValue("browserstack_integration", true);

  // Disable BrowserStack integration for local development to use Firebase auth instead
  if (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1") {
    return false;
  }

  // TODO: Add localStorage.get("forceBsIntegration") check when bookmarklet is implemented
  return isBrowserStackIntegrationEnabled;
};
