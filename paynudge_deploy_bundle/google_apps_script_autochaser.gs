/**
 * PayNudge — Zero-Server Daily Overdue Invoice Auto-Chaser
 * Paste into script.google.com, replace PAYLOAD_JSON with your PayNudge Chaser JSON,
 * and add a daily Time-Driven Trigger (e.g., 9:00 AM).
 */
function runDailyPayNudgeChaser() {
  var invoice = {
    invoiceNumber: "INV-2026-101",
    clientEmail: "finance@example.com",
    stage: 2,
    daysOverdue: 14,
    amountDue: 2400.00,
    currency: "USD",
    paymentLink: "https://pay.example.com/inv-101",
    subject: "Follow-up: Overdue Invoice INV-2026-101 — Action Needed"
  };

  if (invoice.daysOverdue <= 0) return;

  var body = [
    "Hello,",
    "",
    "This is an automated reminder that invoice " + invoice.invoiceNumber +
      " (" + invoice.currency + " " + invoice.amountDue.toFixed(2) + ") is " +
      invoice.daysOverdue + " days past due.",
    "",
    "Please settle the balance directly here: " + invoice.paymentLink,
    "",
    "Thank you!"
  ].join("\n");

  GmailApp.sendEmail(invoice.clientEmail, invoice.subject, body);
}
