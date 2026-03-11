# NeuralTele Website

AI-Powered Enterprise Telecom Solutions - A modern website for NeuralTele showcasing AI agents that handle large call volumes with multi-language support and website integration.

## 🚀 Live Demo

The website is available at: [neuraltele.com](https://neuraltele.com)

## 📋 Features

- **Hero Section** - Compelling introduction with AI agent phone mockup
- **Features** - 6 key capabilities (high-volume handling, multi-language support, etc.)
- **Pricing** - Transparent pricing with 3 tiers (Starter, Professional, Enterprise)
- **Live Demo Agents** - Showcase of working AI phone numbers
- **Interactive Demo Generator** - Form for businesses to create custom demos
- **Contact Section** - Professional contact form and company information
- **Responsive Design** - Works perfectly on all devices

## 🛠️ Technology Stack

- **Frontend:** HTML5, CSS3, JavaScript
- **Styling:** Custom CSS with modern design system
- **Fonts:** Inter font family from Google Fonts
- **Deployment:** Vercel
- **Domain:** GoDaddy

## 📁 Project Structure

```
neuraltele.com/
├── index.html          # Main website
├── styles.css          # Styling and responsive design
├── script.js          # Interactive functionality
└── README.md          # This documentation
```

## 🚀 Deployment Instructions

### Step 1: Deploy to Vercel

#### Option A: Using Vercel CLI (Recommended)

1. **Install Vercel CLI** (if not already installed):
   ```bash
   npm install -g vercel
   ```

2. **Login to Vercel**:
   ```bash
   vercel login
   ```
   Follow the authentication prompts.

3. **Deploy your project**:
   ```bash
   vercel
   ```
   Answer the prompts:
   - Set up and deploy? → `Y`
   - Which scope? → Select your account
   - Link to existing project? → `N`
   - Project name → `neuraltele` (or your preferred name)
   - In which directory is your code located? → `./` (current directory)

4. **Your site will be deployed!** You'll get a URL like `https://neuraltele.vercel.app`

#### Option B: Using Vercel Dashboard

1. **Go to Vercel.com** and sign up/login
2. **Click "New Project"**
3. **Import your Git repository** (GitHub, GitLab, or Bitbucket)
4. **Vercel will automatically detect it's a static site**
5. **Deploy** - your site will be live instantly

### Step 2: Domain Setup with GoDaddy

#### Method 1: Direct Domain Connection (Recommended)

1. **Purchase a domain on GoDaddy**:
   - Go to [godaddy.com](https://godaddy.com)
   - Search for "neuraltele.com" (or your preferred domain)
   - Complete the purchase

2. **Connect GoDaddy domain to Vercel**:

   **Option A: Using Vercel Dashboard**
   - Go to your Vercel project dashboard
   - Click on "Settings" tab
   - Click on "Domains"
   - Click "Add" and enter your domain (e.g., `neuraltele.com`)
   - Vercel will show you the DNS records you need to add

   **Option B: Using Vercel CLI**
   ```bash
   vercel domains add neuraltele.com
   ```

3. **Update DNS records in GoDaddy**:
   - Login to your GoDaddy account
   - Go to "My Products" → "DNS"
   - Click on your domain
   - Add the DNS records that Vercel provided:
     - **Type:** CNAME
     - **Name:** www (or @ for root domain)
     - **Value:** cname.vercel-dns.com (or the value Vercel gave you)
     - **TTL:** 3600 (or default)

4. **Wait for DNS propagation** (can take 24-48 hours)

#### Method 2: Transfer Domain to Vercel

1. **Unlock your domain in GoDaddy**:
   - Login to GoDaddy
   - Go to Domain Settings
   - Turn OFF "Domain Lock"
   - Get the authorization code

2. **Transfer to Vercel**:
   ```bash
   vercel domains transfer neuraltele.com
   ```
   Follow the prompts to complete the transfer.

### Step 3: SSL Certificate (Automatic)

Vercel automatically provides SSL certificates for all domains, so your site will be secure with HTTPS.

### Step 4: Custom Domain Configuration

1. **Set up www redirect** (optional):
   - In Vercel dashboard → Settings → Domains
   - Add both `neuraltele.com` and `www.neuraltele.com`
   - Set `www.neuraltele.com` to redirect to `neuraltele.com`

2. **Verify deployment**:
   - Visit your domain
   - Check all pages load correctly
   - Test the contact form
   - Verify mobile responsiveness

## 🔧 Local Development

### Prerequisites

- Modern web browser
- Text editor (VS Code recommended)
- Git (for version control)

### Running Locally

1. **Clone or download the project files**

2. **Open in browser**:
   - Simply open `index.html` in your browser
   - Or use a local server:

   **Using Python:**
   ```bash
   python3 -m http.server 8000
   ```
   Visit: `http://localhost:8000`

   **Using Node.js:**
   ```bash
   npx serve .
   ```
   Visit: `http://localhost:5000`

## 📱 Features Overview

### Pricing Tiers

- **Starter ($499/month)**: 500 minutes, 1 number, basic features
- **Professional ($1,299/month)**: 2,500 minutes, 3 numbers, advanced features
- **Enterprise ($3,999/month)**: 10,000 minutes, unlimited numbers, premium features

### Demo Phone Numbers

- General Agent: +1 (856) 699-1536
- Hotel Agent: +1 (213) 699-1613
- Performance Auto: +1 (423) 407-2111
- Princess Auto: +1 (949) 669-3870
- Summit International: +1 (281) 915-0314
- Abdulghani Motors: +1 (949) 696-5774

## 🎨 Customization

### Colors and Branding

The design uses CSS custom properties (variables) for easy customization:

```css
:root {
  --primary-color: #2563eb;    /* Main brand color */
  --accent-color: #06b6d4;     /* Secondary accent */
  --text-primary: #1e293b;     /* Primary text */
  /* ... more variables */
}
```

### Content Updates

- Update company information in the contact section
- Modify pricing in the HTML
- Add new demo numbers to the demos section
- Customize the hero section content

## 📞 Support

For technical support or questions:
- Email: contact@neuraltele.com
- Phone: +1 (856) 699-1536

## 📄 License

This project is proprietary to NeuralTele.

---

**Built with ❤️ for NeuralTele - Transforming enterprise communications with AI**