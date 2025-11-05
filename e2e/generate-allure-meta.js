const fs = require('fs');
const path = require('path');

const allureDir = path.resolve(__dirname, 'allure-results');

if (!fs.existsSync(allureDir)) {
  console.error(' allure-results directory not found');
  process.exit(1);
}

// ENVIRONMENT.PROPERTIES
const envProps = [
  `GIT_BRANCH=${process.env.CI_COMMIT_REF_NAME || 'local'}`,
  `GIT_COMMIT=${process.env.CI_COMMIT_SHORT_SHA || 'local'}`,
  `GIT_AUTHOR=${process.env.GITLAB_USER_NAME || 'local'}`,
  `GIT_AUTHOR=${process.env.GITLAB_USER_NAME || 'local'}`,
  `GIT_MESSAGE=${process.env.CI_COMMIT_MESSAGE || 'no message'}`,
  `PIPELINE_ID=${process.env.CI_PIPELINE_ID || 'local'}`,
  `JOB_URL=${process.env.CI_JOB_URL || 'n/a'}`
].join('\n');

fs.writeFileSync(path.join(allureDir, 'environment.properties'), envProps);
console.log(' environment.properties created');

const executor = {
  name: "GitLab CI",
  type: "gitlab",
  url: `${process.env.CI_PROJECT_URL}/-/pipelines/${process.env.CI_PIPELINE_ID}`,
  buildOrder: parseInt(process.env.CI_PIPELINE_ID || 1),
  buildName: process.env.CI_JOB_NAME || 'job',
  buildUrl: process.env.CI_JOB_URL || '',
  reportUrl: `${process.env.CI_PROJECT_URL}/-/jobs/${process.env.CI_JOB_ID}/artifacts/browse`
};

fs.writeFileSync(path.join(allureDir, 'executor.json'), JSON.stringify(executor, null, 2));
console.log(' executor.json created');
