import { verifiedContacts } from "../navigation";

/**
 * The facts the legal pages quote. Anything in [square brackets] is a blank to fill in before
 * launch. In development, a banner on the page lists every blank that is still open.
 */
export const legal = {
  /** The legal name of the business that contracts with institutes. */
  entity: "NuroAI",
  entityDetail: "[Registered business name and type, e.g. proprietorship or private limited company]",
  address: "[Registered office address]",
  city: "[City]",
  state: "[State]",
  email: verifiedContacts.primaryEmail,
  phone: verifiedContacts.phoneNumbers[0].number,
  grievanceOfficer: "[Name of Grievance Officer]",
  gstin: "[GSTIN, if registered]",
  updated: "3 December 2026",
  /** Days after the first payment in which a full refund can be asked for. */
  refundWindowDays: 7,
  /** Days after a plan ends in which an institute can still export its data. */
  exportDays: 30,
  /** Days after that in which data is deleted from live systems. */
  deleteDays: 90,
  /** Days of notice before terms or fees change. */
  noticeDays: 30,
  /** Days after a written reminder before an unpaid account may be suspended. */
  paymentGraceDays: 7,
  supportHours: "Monday to Saturday, 10:00 to 18:00 IST",
};
