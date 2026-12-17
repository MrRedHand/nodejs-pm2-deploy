require('dotenv').config({ path: '.env.deploy' });

const {
  DEPLOY_USER,
  DEPLOY_HOST,
  DEPLOY_PATH,
  DEPLOY_REF = 'origin/master',
  DEPLOY_REPO,
} = process.env;

module.exports = {
  deploy: {
    production: {
      user: DEPLOY_USER,
      host: DEPLOY_HOST,
      ref: DEPLOY_REF,
      repo: DEPLOY_REPO,
      path: DEPLOY_PATH,
      key: '~/.ssh/id_ed25519',
      ssh_options: '-o IdentitiesOnly=yes',
      'post-deploy': 'cd frontend && npm i && NODE_OPTIONS=--openssl-legacy-provider npm run build',
    },
  },
};
