# 📚 E-Commerce Bookstore

A full-stack e-commerce web application for selling books, built with Next.js, TypeScript, Prisma, and Stripe.

![Next.js](https://img.shields.io/badge/Next.js-15.0-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)
![Prisma](https://img.shields.io/badge/Prisma-6.0-2D3748)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.0-38B2AC)

## 🌟 Features

### User Features
- 🔐 **Authentication**: Secure login and registration with NextAuth.js
- 📖 **Book Catalog**: Browse and search through available books
- 🛒 **Shopping Cart**: Add/remove items and manage quantities
- 💳 **Stripe Checkout**: Secure payment processing
- 📦 **Order Tracking**: Track order status with unique tracking numbers
- ⭐ **Reviews**: Write, edit, and delete book reviews
- ❤️ **Wishlist**: Save books for later
- 👤 **User Dashboard**: View orders, reviews, and wishlist

### Admin Features
- 🛠️ **Admin Dashboard**: Centralized control panel
- 📚 **Manage Books**: Add, edit, and delete books from catalog
- 👥 **Manage Users**: View users, promote/demote admins
- 📦 **Manage Orders**: Update order statuses (Processing → Shipped → Delivered)
- ⭐ **Manage Reviews**: Moderate and delete inappropriate reviews
- 📊 **Analytics**: View sales statistics and platform metrics

## 🚀 Tech Stack

### Frontend
- **Framework**: Next.js 15.5.3 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Custom components with Radix UI primitives
- **State Management**: React Context API
- **Notifications**: React Hot Toast

### Backend
- **Runtime**: Node.js
- **API**: Next.js API Routes
- **Database**: SQLite (development) / PostgreSQL (production-ready)
- **ORM**: Prisma 6.16.3
- **Authentication**: NextAuth.js v5
- **Payment**: Stripe

## 📦 Installation

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Setup Steps

1. **Clone the repository**
```bash
git clone <your-repo-url>
cd e-commerce-bookstore
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up environment variables**

Create a `.env` file in the root directory:
```env
# Database
DATABASE_URL="file:./dev.db"

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key-here-generate-with-openssl"

# Stripe
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_test_your_publishable_key"
STRIPE_SECRET_KEY="sk_test_your_secret_key"
```

To generate `NEXTAUTH_SECRET`:
```bash
openssl rand -base64 32
```

4. **Set up the database**
```bash
# Generate Prisma client
npx prisma generate

# Run migrations
npx prisma migrate dev

# (Optional) Open Prisma Studio to view/edit data
npx prisma studio
```

5. **Seed the database with books**

Open Prisma Studio:
```bash
npx prisma studio
```

Then manually add books to the Book table, or create a seed script.

6. **Run the development server**
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 👤 Creating an Admin User

By default, all registered users have the `USER` role. To create an admin:

1. Register a new account through the website
2. Open Prisma Studio:
```bash
   npx prisma studio
```
3. Click on the **User** table
4. Find your user account
5. Change the `role` field from `USER` to `ADMIN`
6. Save changes
7. **Log out and log back in** to refresh your session

Now you can access the admin panel at `/admin`

## 📁 Project Structure
```
e-commerce-bookstore/
├── prisma/
│   └── schema.prisma          # Database schema
├── public/
│   └── books/                 # Book cover images
├── src/
│   ├── app/
│   │   ├── admin/             # Admin panel pages
│   │   │   ├── analytics/
│   │   │   ├── books/
│   │   │   ├── orders/
│   │   │   ├── reviews/
│   │   │   └── users/
│   │   ├── api/               # API routes
│   │   │   ├── admin/         # Admin APIs
│   │   │   ├── auth/          # NextAuth configuration
│   │   │   ├── checkout/      # Stripe checkout
│   │   │   ├── reviews/       # Review CRUD
│   │   │   └── wishlist/      # Wishlist management
│   │   ├── books/             # Book pages
│   │   ├── account/           # User dashboard
│   │   ├── cart/              # Shopping cart
│   │   ├── login/             # Authentication
│   │   └── order/             # Order tracking
│   ├── components/            # React components
│   ├── context/               # Context providers
│   ├── data/                  # Mock data
│   └── lib/                   # Utility functions
├── .env                       # Environment variables
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```

## 🔑 Key Features Explained

### Authentication Flow
- Users register with name, email, and password
- Passwords are hashed using bcrypt
- Sessions managed with NextAuth.js
- Protected routes redirect to login

### Shopping Cart
- Cart stored in React Context
- Persists across page navigation
- Checkout integration with Stripe

### Order Management
- Orders created after successful payment
- Unique tracking numbers generated
- Three status levels: Processing, Shipped, Delivered
- Users can track orders on `/order/{tracking-number}`

### Review System
- Users can write one review per book
- Reviews include rating (1-5 stars) and comment
- Users can edit/delete their own reviews
- Admins can moderate all reviews

### Admin Panel
- Role-based access control
- Comprehensive management tools
- Real-time analytics dashboard
- Full CRUD operations for all entities

## 🎨 Styling

The project uses a custom vintage bookstore theme:
- Warm beige background (`#f5f1e8`)
- Green and amber accent colors
- Card-based layout with decorative borders
- Responsive design for mobile and desktop

## 🔒 Security Features

- ✅ Password hashing with bcrypt
- ✅ JWT-based session management
- ✅ CSRF protection
- ✅ Role-based access control (RBAC)
- ✅ Admin-only API route protection
- ✅ Secure payment processing via Stripe

## 📊 Database Schema

Main entities:
- **User**: Authentication and profile data
- **Book**: Product catalog
- **Order**: Purchase records
- **Review**: User feedback
- **Wishlist**: Saved items

See `prisma/schema.prisma` for full schema details.

## 🚀 Deployment

### Recommended Platforms
- **Vercel** (recommended for Next.js)
- **Railway** (for database)
- **Heroku**
- **DigitalOcean**

### Pre-deployment Checklist
1. ✅ Switch to PostgreSQL for production
2. ✅ Set production environment variables
3. ✅ Configure Stripe webhooks
4. ✅ Set up proper domain for NextAuth
5. ✅ Enable database connection pooling
6. ✅ Add error monitoring (Sentry)
7. ✅ Configure CORS properly

## 🛠️ Development Commands
```bash
# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint

# Open Prisma Studio
npx prisma studio

# Reset database
npx prisma migrate reset

# Generate Prisma client
npx prisma generate
```

## 📝 API Routes

### Public APIs
- `GET /api/books` - Get all books
- `GET /api/reviews?bookId={id}` - Get reviews for a book

### Protected APIs (User)
- `POST /api/reviews` - Create review
- `PUT /api/reviews` - Update review
- `DELETE /api/reviews?reviewId={id}` - Delete review
- `GET /api/account/*` - User account data
- `POST /api/checkout` - Create Stripe checkout

### Admin APIs
- `GET /api/admin/books` - List all books
- `POST /api/admin/books` - Create book
- `PUT /api/admin/books/{id}` - Update book
- `DELETE /api/admin/books?id={id}` - Delete book
- `GET /api/admin/users` - List all users
- `PUT /api/admin/users/{id}` - Update user role
- `DELETE /api/admin/users/{id}` - Delete user
- `GET /api/admin/orders` - List all orders
- `PUT /api/admin/orders/{id}` - Update order status
- `GET /api/admin/reviews` - List all reviews
- `DELETE /api/admin/reviews/{id}` - Delete review
- `GET /api/admin/analytics` - Get platform statistics

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 👨‍💻 Author

**Your Name**
- GitHub: [@yourusername](https://github.com/yourusername)
- Email: your.email@example.com

## 🙏 Acknowledgments

- Next.js team for the amazing framework
- Vercel for hosting solutions
- Stripe for payment processing
- Prisma for the excellent ORM

## 📸 Screenshots

### Home Page
![Home Page](./screenshots/home.png)

### Book Detail
![Book Detail](./screenshots/book-detail.png)

### Shopping Cart
![Shopping Cart](./screenshots/cart.png)

### Admin Dashboard
![Admin Dashboard](./screenshots/admin.png)

---

**Happy Coding! 📚✨**
```

## Optional: Create a `screenshots/` folder

If you want to add screenshots to your README, create a `screenshots` folder in your project root and add images:
```
screenshots/
├── home.png
├── book-detail.png
├── cart.png
└── admin.png
```

## Additional Files to Consider:

### `.gitignore` (if not already present)
```
# dependencies
node_modules/
.pnp
.pnp.js

# testing
coverage/

# next.js
.next/
out/

# production
build/
dist/

# misc
.DS_Store
*.pem

# debug
npm-debug.log*
yarn-debug.log*
yarn-error.log*

# local env files
.env
.env*.local

# vercel
.vercel

# typescript
*.tsbuildinfo
next-env.d.ts

# prisma
prisma/*.db
prisma/*.db-journal

# IDE
.vscode/
.idea/