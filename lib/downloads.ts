// Downloadable forms/files. URLs point at the live /Downloads/ folder on
// www.vishwasfincap.com (verified serving files); the legacy /download PAGE
// 404s, so we recreate that page here.

export type DownloadFile = { label: string; desc: string; url: string; ext: string };
export type DownloadCategory = { title: string; files: DownloadFile[] };

const D = "https://www.vishwasfincap.com/Downloads";

export const DOWNLOAD_CATEGORIES: DownloadCategory[] = [
  {
    title: "Account Forms",
    files: [
      { label: "Account Opening Form", desc: "Open your trading and demat account.", url: `${D}/form/MasterForm.pdf`, ext: "PDF" },
      { label: "Account Modification", desc: "Update your account and personal details.", url: `${D}/form/ModificationForm.pdf`, ext: "PDF" },
      { label: "Account Closure Form", desc: "Request closure of your trading account.", url: `${D}/Vishwas_Acc_Closure_form.pdf`, ext: "PDF" },
      { label: "Reactivation Form", desc: "Reactivate your inactive trading account.", url: `${D}/form/REACTIVATION%20FORM%20VFSPL.pdf`, ext: "PDF" },
      { label: "Change Individuals Form", desc: "Update individual account holder details.", url: `${D}/form/Change%20Individuals%20Form.pdf`, ext: "PDF" },
      { label: "Nominee Form", desc: "Add or update nominee information.", url: `${D}/form/NOMINEE.pdf`, ext: "PDF" },
      { label: "FATCA Declaration", desc: "FATCA declaration form (individual).", url: `${D}/form/FATCCA.pdf`, ext: "PDF" },
    ],
  },
  {
    title: "Demat & DP Forms",
    files: [
      { label: "DRF Form", desc: "Delivery Request Form.", url: `${D}/form/DRF.doc`, ext: "DOC" },
      { label: "Pledge / Unpledge Request", desc: "Submit a pledge or unpledge request.", url: `${D}/form/PLEDGE-REQUEST-FORM-CDSL.pdf`, ext: "PDF" },
      { label: "Issuance of DIS Book", desc: "Apply for issuance of a DIS book.", url: `${D}/form/ISSUANCE%20OF%20DIS%20BOOK.docx`, ext: "DOCX" },
      { label: "Re-issuance of Book (Missed)", desc: "Request re-issuance of a missed book.", url: `${D}/form/RE-ISSUANCE%20OF%20BOOK_MISSED.doc`, ext: "DOC" },
      { label: "CDSL Freeze / Unfreeze", desc: "Freeze or unfreeze your demat account.", url: `${D}/form/CDSLFREEZE.pdf`, ext: "PDF" },
    ],
  },
  {
    title: "Margin Files",
    files: [
      { label: "MCX Margin", desc: "Updated commodity margin details.", url: `${D}/margin-file/SymbolMargin.xls`, ext: "XLS" },
      { label: "F&O Margin", desc: "Futures & options margin reports.", url: `${D}/margin-file/REPORT.xls`, ext: "XLS" },
    ],
  },
  {
    title: "Trading Software",
    files: [
      { label: "GreekSoft", desc: "Trading software for market analysis and execution.", url: `${D}/software/GreekSoft.rar`, ext: "RAR" },
      { label: "BOW", desc: "Advanced trading platform for real-time monitoring.", url: `${D}/software/BOW1.zip`, ext: "ZIP" },
    ],
  },
];
