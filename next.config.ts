import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: {
    // @ts-expect-error - buildActivity might be deprecated in this version but often still works or is needed
    buildActivity: false,
    appIsrStatus: false,
  },
};

export default nextConfig;
