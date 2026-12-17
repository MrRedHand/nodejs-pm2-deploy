require('dotenv').config({ path: '.env.deploy' });

const path = require('path');

const {
  DEPLOY_USER,
  DEPLOY_HOST,
  DEPLOY_PATH,
  DEPLOY_REF = 'origin/master',
  DEPLOY_REPO,
} = process.env;

module.exports = {
  apps: [{
    name: 'mesto-backend',
    script: path.join(__dirname, 'dist', 'app.js'),
    cwd: __dirname,
    autorestart: true,
    env_production: {
      NODE_ENV: 'production',
    },
  }],
  deploy: {
    production: {
      user: DEPLOY_USER,
      host: DEPLOY_HOST,
      ref: DEPLOY_REF,
      repo: DEPLOY_REPO,
      path: DEPLOY_PATH,
      key: '~/.ssh/id_ed25519',
      ssh_options: 'IdentitiesOnly=yes',
      // pre-deploy в pm2 выполняется на сервере, поэтому загрузка .env идёт локально
      'pre-deploy-local': `scp -i ~/.ssh/id_ed25519 -o IdentitiesOnly=yes .env ${DEPLOY_USER}@${DEPLOY_HOST}:${DEPLOY_PATH}/shared/.env`,
      'pre-deploy': `cp ${DEPLOY_PATH}/shared/.env ${DEPLOY_PATH}/current/backend/.env && chmod 600 ${DEPLOY_PATH}/current/backend/.env`,
      'post-deploy': 'cd backend && npm i && npm run build && pm2 startOrRestart ecosystem.config.js --env production && pm2 save',
    },
  },
};
