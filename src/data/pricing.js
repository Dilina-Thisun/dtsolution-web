const sysExtra = [['Extra Custom Module','Rs. 15,000+ / module'],['On-site Installation & Staff Training','Rs. 10,000+'],['Data Migration (Excel to System)','Rs. 10,000+'],['Barcode Printer / Scanner Setup','Rs. 5,000+'],['Custom Report / Invoice Design','Rs. 5,000+'],['Monthly System Maintenance & Support','Rs. 8,000/month'],['Hosting + Domain (Online Systems)','Rs. 15,000/year']]
const P = (n, f, p, note, feats, pop) => ({ n, f, p, note: note || 'One-time payment', feats: feats.split('|'), pop })
export const PRICING = [
  { key: 'Websites', intro: 'Websites for businesses, companies and personal brands: fast, mobile friendly and SEO ready.',
    plans: [
      P('Starter','Small businesses & personal sites','Rs. 40,000',0,'Up to 5 Pages|Mobile Responsive Design|Contact Form|WhatsApp Integration|Basic SEO Setup|1 Month Support'),
      P('Business','Growing businesses & companies','Rs. 70,000',0,'Up to 10 Pages|Premium UI Design|WhatsApp Integration|Contact Forms|Google Maps|SEO Optimization|Speed Optimization|3 Months Support',1),
      P('Premium','Dynamic sites with admin panel','Rs. 120,000',0,'Unlimited Pages|Admin Dashboard|Database Integration|Custom Features|Performance Optimization|Security Setup|Contact & Inquiry Forms|Advanced SEO|Domain & Hosting Setup Assistance|5 Free Revisions|6 Months Support'),
    ],
    extra: [['Domain Registration','Rs. 5,000/8,000/year'],['Hosting Setup','Rs. 10,000/year'],['Website Maintenance','Rs. 5,000/month'],['SEO Optimization','Rs. 15,000+'],['Logo Design','Rs. 5,000+'],['Graphic Design','Rs. 3,000+'],['Social Media Management','Rs. 15,000/month']] },
  { key: 'Billing & Inventory', intro: 'Billing, POS and inventory systems for shops, wholesalers and retail: track stock, print bills and see sales in one place.',
    plans: [
      P('Basic','Single shop','Rs. 80,000',0,'Billing / POS Screen|Product & Stock Management|Customer Records|Invoice & Receipt Printing|Daily Sales Report|Offline Desktop Version|2 Months Support'),
      P('Standard','Full inventory + billing','Rs. 150,000',0,'Everything in Basic|Role-Based Access (Admin / Cashier)|Supplier & Purchase (GRN) Management|Low Stock Alerts|Barcode Support|Profit, Stock & Sales Reports|Data Backup & Restore|4 Months Support',1),
      P('Multi-Shop','2+ shops, one shared system','Rs. 250,000',0,'Everything in Standard|Separate Billing per Shop|Shared Stock & Customer Data|Stock Transfer Between Shops|Combined & Per-Shop Reports|Owner Dashboard|On-site Installation & Training|6 Months Support'),
    ], extra: sysExtra },
  { key: 'Management Systems', intro: 'Systems built around your business: Learning Management (LMS), Vehicle Service, Rental Management and more.',
    plans: [
      P('Starter','Simple single-purpose system','Rs. 120,000',0,'Up to 4 Core Modules|Admin Login|Dashboard & Search|Basic Reports|Offline Desktop or Web Version|3 Months Support'),
      P('Professional','Rental, Service, LMS & more','Rs. 220,000',0,'Up to 8 Modules|Role-Based User Access|Billing / Invoice Integration|Advanced Search & Filters|Dashboard with Analytics|PDF / Print Reports|Backup & Restore|6 Months Support',1),
      P('Enterprise','Fully custom, top-level quality','Rs. 350,000+','Final price after requirement analysis','Unlimited Modules|Fully Customizable Design & Features|Multi-User & Multi-Branch|Custom Reports & Automation|Online + Offline Deployment|On-site Installation & Training|User Manual & Documentation|12 Months Support'),
    ], extra: sysExtra },
  { key: 'IoT & Embedded', intro: 'ESP32 based devices, GPS tracking and real-time monitoring with a web dashboard.',
    plans: [
      P('Basic','Single device monitoring','Rs. 60,000','One-time payment (hardware extra)','ESP32 Device Programming|Sensor Integration|Cloud Data Storage (Firebase)|Simple Web Dashboard|2 Months Support'),
      P('Smart','Tracking & real-time control','Rs. 120,000','One-time payment (hardware extra)','Live GPS Tracking|Real-Time Dashboard|Alerts & Notifications|Remote Control Features|Data History & Reports|User Login|4 Months Support',1),
      P('Custom','Multi-device / final year type','Rs. 200,000+','Final price after requirement analysis','Multiple Devices & Sensors|Custom Hardware Integration|Web + Mobile Friendly Dashboard|Advanced Analytics|Installation & Testing|Documentation|6 Months Support'),
    ], extra: sysExtra },
]
