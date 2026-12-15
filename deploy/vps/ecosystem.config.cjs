// PM2 process file for the VPS: pm2 start deploy/vps/ecosystem.config.cjs
// One Next.js process (site + CMS + API) on 127.0.0.1:3000, behind Nginx.
module.exports = {
  apps: [
    {
      name: 'bidecerp',
      cwd: __dirname + '/../..',
      script: 'node_modules/next/dist/bin/next',
      args: 'start -p 3000 -H 127.0.0.1',
      env: { NODE_ENV: 'production', JOBS_AUTORUN: 'true' },
      instances: 1, // one instance: the page cache and scheduled jobs live in this process
      max_memory_restart: '1500M',
      time: true,
      out_file: '/var/log/bidecerp/out.log',
      error_file: '/var/log/bidecerp/error.log',
    },
  ],
}
