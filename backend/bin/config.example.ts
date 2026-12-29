// backend/bin/config.example.ts
// Copy to config.ts and fill in your values. config.ts is gitignored.
//
//   cp backend/bin/config.example.ts backend/bin/config.ts

export const config = {
  // id is read from the sibling aws-cdk-cognito-s3-base/base/bin/config.ts.
  // Set id here only to keep an already-deployed stack name.

  awsRegion: "us-east-1",

  // Cognito User Pool ID — same pool as aws-cdk-dropbox (API authorizer; no extra client).
  userPoolId: "us-east-1_XXXXXXXXX",

  // Private bucket from aws-cdk-cognito-s3-base — imported, never created or deleted.
  // Deploy aws-cdk-dropbox first. Users open the MP4 from the Dropbox file list.
  // CLI discs land in Videos/. Web uploads land in users/{cognito-sub}/Videos/.
  privateBucket: "your-id-here-private",
};
