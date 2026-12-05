# DevTinder Frontend Deployment on AWS EC2

This guide explains how to deploy the DevTinder React frontend on an AWS EC2 Ubuntu server using **Nginx**.

## Tech Stack

- React
- Vite
- Tailwind CSS
- AWS EC2
- Ubuntu
- Nginx
- Git and GitHub

**Deployment architecture:**

```text
Developer (Local Machine)
        |
        | git push
        v
      GitHub
        |
        | git pull
        v
   AWS EC2 (Ubuntu)
        |
        | npm run build
        v
     dist/
        |
        | Copy build files
        v
   /var/www/html
        |
        v
      Nginx
        |
        v
   Public Website
```

---

## 1. Create an AWS Account

1. Visit https://aws.amazon.com/
2. Create an AWS account.
3. Complete account verification.
4. Sign in to the AWS Management Console.
5. Open the EC2 service.

> AWS may require payment details and may charge for resources depending on usage and your account's free-tier eligibility.

## 2. Launch an EC2 Instance

1. Open **EC2 → Instances → Launch instances**.
2. Enter the instance name: `DevTinder`.
3. Select Ubuntu Server.
4. Choose a suitable instance type.
5. Create or select an SSH key pair.
6. Download the `.pem` key file.
7. Configure the security group.

### Security Group Inbound Rules

| Type | Port | Source |
|---|---:|---|
| SSH | 22 | My IP |
| HTTP | 80 | 0.0.0.0/0 |

8. Launch the instance.
9. Copy the instance's Public IPv4 address.

## 3. Connect to EC2 Using SSH

Open PowerShell on your Windows machine.

Navigate to the folder containing your `.pem` key:

```powershell
cd C:\Users\us\Favorites\Downloads
```

Connect to the EC2 instance:

```powershell
ssh -i "devTinder-secret.pem" ubuntu@YOUR_EC2_PUBLIC_IP
```

Replace `YOUR_EC2_PUBLIC_IP` with your instance's public IP.

## 4. Update Ubuntu Packages

Update the package list:

```bash
sudo apt update
```

Upgrade installed packages:

```bash
sudo apt upgrade -y
```

## 5. Install Git

Check whether Git is installed:

```bash
git --version
```

If it is not installed:

```bash
sudo apt install git -y
```

## 6. Install Node.js Using NVM

Install NVM:

```bash
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.3/install.sh | bash
```

Load NVM:

```bash
source ~/.bashrc
```

Install Node.js:

```bash
nvm install 22.22.2
```

Set the default Node.js version:

```bash
nvm alias default 22.22.2
```

Verify installation:

```bash
node -v
npm -v
```

## 7. Clone the Frontend Repository

Clone the GitHub repository:

```bash
git clone YOUR_FRONTEND_GITHUB_REPOSITORY_URL
```

Move into the project directory:

```bash
cd devTinder-web
```

Install dependencies:

```bash
npm install
```

## 8. Build the React Application

Generate the production build:

```bash
npm run build
```

Vite generates a `dist` folder containing the optimized frontend files.

Check the generated files:

```bash
ls -la dist
```

**Important:** Nginx serves the production build, not the React source code.

## 9. Install Nginx

Install Nginx:

```bash
sudo apt install nginx -y
```

Start Nginx:

```bash
sudo systemctl start nginx
```

Enable Nginx to start automatically after a server reboot:

```bash
sudo systemctl enable nginx
```

Check its status:

```bash
sudo systemctl status nginx
```

## 10. Understand Nginx Configuration

Nginx configuration files are stored outside the project directory.

Main configuration directory:

```bash
ls -la /etc/nginx/
```

Available website configurations:

```bash
ls -la /etc/nginx/sites-available/
```

Enabled website configurations:

```bash
ls -la /etc/nginx/sites-enabled/
```

The default website configuration is:

```text
/etc/nginx/sites-available/default
```

Edit it:

```bash
sudo nano /etc/nginx/sites-available/default
```

Use the following configuration:

```nginx
server {
    listen 80;
    server_name _;

    root /var/www/html;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

### Why `try_files`?

React uses client-side routing. When someone directly visits `/Login` or `/feed`, Nginx must return `index.html` so React Router can handle the route.

Without this configuration, refreshing a React route can result in an Nginx 404 error.

Save the file:

- Press `Ctrl + O`
- Press `Enter`
- Press `Ctrl + X`

Test the Nginx configuration:

```bash
sudo nginx -t
```

Reload Nginx:

```bash
sudo systemctl reload nginx
```

## 11. Copy the Production Build to Nginx

Vite generates the production files inside `dist/`.

Copy those files into Nginx's default web directory:

```bash
sudo cp -r dist/. /var/www/html/
```

Set the ownership:

```bash
sudo chown -R www-data:www-data /var/www/html
```

Now Nginx can serve the React production build.

## 12. Access the Deployed Website

Open your browser:

```text
http://YOUR_EC2_PUBLIC_IP
```

Your DevTinder frontend should now be publicly accessible.

Example:

```text
http://YOUR_EC2_PUBLIC_IP/Login
```

---

## 13. How to Deploy Future Frontend Updates

Whenever you make frontend changes locally:

### On Your Local Machine

```bash
git add .
git commit -m "update frontend"
git push origin main
```

### On Your EC2 Server

Connect through SSH and navigate to the frontend repository:

```bash
cd ~/devTinder-web
```

Pull the latest code:

```bash
git pull origin main
```

Build the updated application:

```bash
npm run build
```

Replace the old production files:

```bash
sudo rm -rf /var/www/html/*
sudo cp -r dist/. /var/www/html/
```

Set ownership:

```bash
sudo chown -R www-data:www-data /var/www/html
```

Your updated frontend is now deployed.

> Run `npm install` again if your dependencies or lockfile have changed. Vite environment variables are included at build time, so rebuild after changing them.

---

## 14. Important Deployment Concepts

| Technology | Purpose |
|---|---|
| AWS EC2 | Provides the cloud server |
| Ubuntu | Operating system running on EC2 |
| SSH | Secure connection to the server |
| Git | Version control |
| GitHub | Stores project source code |
| Node.js | Runs build tools and the future backend |
| NPM | Installs project dependencies |
| Vite | Builds the React application |
| `dist/` | Contains production-ready frontend files |
| Nginx | Serves frontend files to visitors |
| `/var/www/html` | Nginx's default website directory |

## 15. Important Notes

- This deployment uses Nginx directly on Ubuntu.
- Docker is not used.
- Nginx serves the React frontend.
- The backend still needs to be deployed and connected separately.
- A working frontend does not mean the login/signup API is connected.
- For production, configure HTTPS using an SSL certificate.
- Restrict SSH access to your own IP address.
- Never commit `.env` files, private keys, or secrets to GitHub.
- Consider GitHub Actions for automating future deployments.



**Frontend deployment completed using AWS EC2 and Nginx!**