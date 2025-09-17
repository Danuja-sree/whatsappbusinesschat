# WhatsApp-Style Business Messaging Inbox - Interview Chat

A modern, responsive React web application that mimics WhatsApp's interface for business messaging. Features a natural conversation between two girls discussing their interview experiences. Built with React, TypeScript, and TailwindCSS.

## ✨ Features

- **Responsive Design**: Optimized for both desktop (1440px) and mobile (375px)
- **WhatsApp-Style UI**: Clean, modern interface with familiar messaging patterns
- **Real-time Chat Simulation**: Natural conversation flow between two girls (Priya and Ananya) discussing their interview experiences
- **Message Status Indicators**: Read receipts and delivery status
- **Customer Information Panel**: Complete customer profile with order history and tags
- **Smooth Animations**: Hover effects and micro-interactions throughout
- **Mobile-First**: Collapsible panels for optimal mobile experience

## 🚀 Quick Start

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. **Extract the project files** to your desired directory

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

4. **Open your browser** and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## 📱 Responsive Design

- **Mobile**: < 768px - Single column layout with panel switching
- **Tablet**: 768px - 1024px - Two-column layout (chat list + chat window)
- **Desktop**: > 1024px - Three-column layout (sidebar + chat list + chat window)
- **Large Desktop**: > 1280px - Full layout with customer info panel

## 🎨 Design Features

### WhatsApp-Style Interface
- Message bubbles aligned left/right based on sender
- Green color scheme (#25D366) matching WhatsApp branding
- Read receipts with blue checkmarks
- Online status indicators
- Timestamp formatting

### Responsive Components
- **Sidebar**: Navigation with Inbox, Settings, Profile icons
- **Chat List**: User tiles with names, last messages, timestamps, unread badges
- **Chat Window**: Message bubbles with typing interface
- **Customer Info**: Profile panel with order details and tags

## 💬 Interview Conversation

The chat features Priya and Ananya discussing their interview experiences:

- **Technical Challenges**: Coding on whiteboards, algorithm questions
- **Interview Nerves**: Presentation anxiety, mind going blank
- **Funny Questions**: "If you were a fruit, what would you be?"
- **Classic Mistakes**: Weakness questions and typical responses
- **Waiting Game**: Timeline anxiety and email checking
- **Emotional Support**: Friendship and encouragement
- **Future Plans**: Backup strategies and entrepreneurial dreams
- **Self-Care**: Post-interview relaxation and treats

## 🛠️ Technical Stack

- **React 18** with TypeScript
- **Vite** for fast development and building
- **TailwindCSS** for styling
- **Lucide React** for icons
- **ESLint** for code quality

## 📊 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Sidebar.tsx     # Navigation sidebar
│   ├── Header.tsx      # Top header with branding
│   ├── ChatList.tsx    # Chat conversation list
│   ├── ChatTile.tsx    # Individual chat preview
│   ├── ChatWindow.tsx  # Main messaging interface
│   ├── MessageBubble.tsx # Individual message display
│   └── CustomerInfo.tsx # Customer profile panel
├── data/               # Mock data
│   └── mockData.ts     # Users, messages, customer info
├── types/              # TypeScript definitions
│   └── index.ts        # Core data types
└── App.tsx             # Main application component
```

## 🎯 Key Features Implemented

### Core Functionality
- ✅ WhatsApp-style message bubbles
- ✅ Read receipts and delivery status
- ✅ Online/offline status indicators
- ✅ Unread message counters
- ✅ Responsive design (375px to 1440px+)
- ✅ Customer information panel
- ✅ Natural conversation flow

### UI/UX Excellence
- ✅ Smooth hover animations
- ✅ Clean typography and spacing
- ✅ Mobile-first responsive design
- ✅ Intuitive navigation
- ✅ Professional color scheme
- ✅ Micro-interactions throughout

### Business Features
- ✅ Customer tags and categorization
- ✅ Order tracking integration
- ✅ Customer history and notes
- ✅ Search functionality (UI ready)
- ✅ Business branding elements

## 🚀 Deployment Options

### Vercel (Recommended)
1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Follow the prompts

### Netlify
1. Build the project: `npm run build`
2. Drag the `dist` folder to Netlify's deploy interface
3. Or connect your Git repository for automatic deployments

## 🔧 Customization

### Changing the Conversation
Edit `src/data/mockData.ts` to modify:
- User profiles and avatars
- Message content and timestamps
- Customer information and tags

### Styling Modifications
- Colors: Update TailwindCSS classes throughout components
- Layout: Modify responsive breakpoints in component classes
- Animations: Adjust transition classes and hover effects

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🎥 Demo Features

The application demonstrates:
- **Real-world messaging patterns** with authentic conversation flow
- **Professional UI design** suitable for business applications
- **Mobile responsiveness** that works seamlessly across devices
- **Modern React patterns** with TypeScript for type safety
- **Production-ready code** with proper component organization

## 📄 License

This project is open source and available under the MIT License.

---

**Perfect for**: Portfolio projects, React learning, UI/UX demonstrations, business messaging applications, and responsive design showcases.