import { BlogArticle, Enquiry, Order, Product, PromoPopupConfig } from "@/types";

export interface FullBackupPayload {
  exportedAt: string;
  brand: string;
  summary: {
    totalProducts: number;
    totalOrders: number;
    totalArticles: number;
    totalEnquiries: number;
    totalRevenue: number;
  };
  promoPopup: PromoPopupConfig;
  products: Product[];
  orders: Order[];
  articles: BlogArticle[];
  enquiries: Enquiry[];
}

function triggerDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function escapeCsvCell(val: unknown): string {
  const str = String(val ?? "");
  if (/[",\n\r]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

function escapeHtml(val: unknown): string {
  return String(val ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function getDateStamp(): string {
  return new Date().toISOString().slice(0, 10);
}

export function downloadJsonBackup(payload: FullBackupPayload) {
  const json = JSON.stringify(payload, null, 2);
  const blob = new Blob([json], { type: "application/json;charset=utf-8" });
  triggerDownload(blob, `hostelers-bite-backup-${getDateStamp()}.json`);
}

export function downloadOrdersCsv(orders: Order[]) {
  const headers = [
    "Order ID",
    "Date",
    "Customer Name",
    "Phone",
    "Email",
    "Address",
    "PIN Code",
    "Payment Method",
    "Payment Status",
    "UTR Number",
    "Subtotal",
    "Discount",
    "Delivery Fee",
    "Total",
    "Order Status",
    "Tracking ID",
    "Items",
  ];
  const rows = orders.map((o) => [
    o.id,
    o.createdAt,
    o.customerName,
    o.phone,
    o.email,
    o.address,
    o.pincode,
    o.paymentMethod,
    o.paymentStatus,
    o.utrNumber ?? "",
    o.subtotal,
    o.discount,
    o.deliveryFee,
    o.total,
    o.status,
    o.trackingId,
    o.items.map((i) => `${i.name} (${i.packLabel}) x${i.quantity}`).join(" | "),
  ]);
  const csv = [headers, ...rows]
    .map((row) => row.map(escapeCsvCell).join(","))
    .join("\r\n");
  const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
  triggerDownload(blob, `hostelers-bite-orders-${getDateStamp()}.csv`);
}

export function downloadProductsCsv(products: Product[]) {
  const headers = [
    "Product ID",
    "Slug",
    "Name",
    "Category",
    "Price",
    "MRP",
    "Rating",
    "Reviews",
    "Highlight",
    "Goals",
  ];
  const rows = products.map((p) => [
    p.id,
    p.slug,
    p.name,
    p.category,
    p.price,
    p.mrp,
    p.rating,
    p.reviewCount,
    p.doshaNote,
    p.goals.join(" | "),
  ]);
  const csv = [headers, ...rows]
    .map((row) => row.map(escapeCsvCell).join(","))
    .join("\r\n");
  const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
  triggerDownload(blob, `hostelers-bite-products-${getDateStamp()}.csv`);
}

export function downloadExcelWorkbookBackup(payload: FullBackupPayload) {
  const orderRows = payload.orders
    .map(
      (o) => `<tr>
        <td>${escapeHtml(o.id)}</td>
        <td>${escapeHtml(o.createdAt)}</td>
        <td>${escapeHtml(o.customerName)}</td>
        <td>${escapeHtml(o.phone)}</td>
        <td>${escapeHtml(o.email)}</td>
        <td>${escapeHtml(o.address)}</td>
        <td>${escapeHtml(o.pincode)}</td>
        <td>${escapeHtml(o.paymentMethod)}</td>
        <td>${escapeHtml(o.paymentStatus)}</td>
        <td>${escapeHtml(o.utrNumber ?? "")}</td>
        <td>${o.total}</td>
        <td>${escapeHtml(o.status)}</td>
        <td>${escapeHtml(o.items.map((i) => `${i.name} x${i.quantity}`).join("; "))}</td>
      </tr>`
    )
    .join("");

  const productRows = payload.products
    .map(
      (p) => `<tr>
        <td>${escapeHtml(p.id)}</td>
        <td>${escapeHtml(p.name)}</td>
        <td>${escapeHtml(p.category)}</td>
        <td>${p.price}</td>
        <td>${p.mrp}</td>
        <td>${p.rating}</td>
        <td>${escapeHtml(p.doshaNote)}</td>
      </tr>`
    )
    .join("");

  const enquiryRows = payload.enquiries
    .map(
      (e) => `<tr>
        <td>${escapeHtml(e.createdAt)}</td>
        <td>${escapeHtml(e.name)}</td>
        <td>${escapeHtml(e.contact)}</td>
        <td>${escapeHtml(e.topic)}</td>
        <td>${escapeHtml(e.message)}</td>
      </tr>`
    )
    .join("");

  const html = `
  <html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel">
    <head><meta charset="UTF-8" /></head>
    <body>
      <h2>Hosteler's Bite — Full Store Backup (${escapeHtml(payload.exportedAt)})</h2>
      <p>Active Popup Coupon: <b>${escapeHtml(payload.promoPopup.couponCode)}</b> (${payload.promoPopup.discountPercent}% OFF)</p>

      <h3>1. Orders (${payload.orders.length})</h3>
      <table border="1">
        <tr>
          <th>Order ID</th><th>Date</th><th>Customer</th><th>Phone</th><th>Email</th>
          <th>Address</th><th>PIN</th><th>Method</th><th>Payment Status</th><th>UTR</th>
          <th>Total (INR)</th><th>Order Status</th><th>Items</th>
        </tr>
        ${orderRows}
      </table>

      <h3>2. Products (${payload.products.length})</h3>
      <table border="1">
        <tr><th>ID</th><th>Name</th><th>Category</th><th>Price</th><th>MRP</th><th>Rating</th><th>Highlight</th></tr>
        ${productRows}
      </table>

      <h3>3. Customer Enquiries (${payload.enquiries.length})</h3>
      <table border="1">
        <tr><th>Date</th><th>Name</th><th>Contact</th><th>Topic</th><th>Message</th></tr>
        ${enquiryRows}
      </table>
    </body>
  </html>`;

  const blob = new Blob([html], { type: "application/vnd.ms-excel;charset=utf-8" });
  triggerDownload(blob, `hostelers-bite-all-data-${getDateStamp()}.xls`);
}

export function openPrintablePdfBackup(payload: FullBackupPayload) {
  const win = window.open("", "_blank", "width=960,height=720");
  if (!win) return;

  const orderRows = payload.orders
    .map(
      (o) => `<tr>
        <td>${escapeHtml(o.id)}</td>
        <td>${escapeHtml(o.customerName)}<br/><small>${escapeHtml(o.phone)}</small></td>
        <td>${escapeHtml(o.paymentStatus)}${o.utrNumber ? `<br/><small>UTR: ${escapeHtml(o.utrNumber)}</small>` : ""}</td>
        <td>₹${o.total}</td>
        <td>${escapeHtml(o.status)}</td>
      </tr>`
    )
    .join("");

  const productRows = payload.products
    .map(
      (p) => `<tr>
        <td>${escapeHtml(p.name)}</td>
        <td>${escapeHtml(p.category)}</td>
        <td>₹${p.price} (MRP ₹${p.mrp})</td>
      </tr>`
    )
    .join("");

  win.document.write(`
    <!doctype html>
    <html>
      <head>
        <title>Hosteler's Bite Backup Report (${getDateStamp()})</title>
        <style>
          body { font-family: system-ui, -apple-system, sans-serif; padding: 28px; color: #1c231f; }
          h1 { color: #1e4631; margin-bottom: 4px; }
          .meta { color: #56625a; font-size: 12px; margin-bottom: 20px; }
          .cards { display: flex; gap: 12px; margin-bottom: 24px; }
          .card { border: 1px solid #dfd7c8; border-radius: 10px; padding: 10px 14px; flex: 1; }
          table { width: 100%; border-collapse: collapse; margin-bottom: 24px; font-size: 12px; }
          th, td { border: 1px solid #dfd7c8; padding: 8px; text-align: left; }
          th { background: #1e4631; color: #fff; }
        </style>
      </head>
      <body>
        <h1>Hosteler's Bite — Store Backup Report</h1>
        <p class="meta">Exported: ${escapeHtml(new Date().toLocaleString("en-IN"))} • Active Offer: ${escapeHtml(payload.promoPopup.couponCode)} (${payload.promoPopup.discountPercent}% OFF)</p>
        <div class="cards">
          <div class="card"><strong>Orders</strong><div>${payload.summary.totalOrders}</div></div>
          <div class="card"><strong>Revenue</strong><div>₹${payload.summary.totalRevenue}</div></div>
          <div class="card"><strong>Products</strong><div>${payload.summary.totalProducts}</div></div>
          <div class="card"><strong>Enquiries</strong><div>${payload.summary.totalEnquiries}</div></div>
        </div>
        <h3>Orders</h3>
        <table>
          <tr><th>Order ID</th><th>Customer</th><th>Payment</th><th>Total</th><th>Status</th></tr>
          ${orderRows}
        </table>
        <h3>Products</h3>
        <table>
          <tr><th>Name</th><th>Category</th><th>Pricing</th></tr>
          ${productRows}
        </table>
        <script>window.onload = () => { window.print(); };</script>
      </body>
    </html>
  `);
  win.document.close();
}
