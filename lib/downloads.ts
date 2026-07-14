// Downloadable forms/files — SELF-HOSTED in public/Downloads at the exact
// legacy paths (harvested before cutover, migration Task 1/3).

export type DownloadFile = { label: string; desc: string; url: string; ext: string };
export type DownloadCategory = { title: string; files: DownloadFile[] };

const D = "/Downloads";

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
  // "Trading Software" section removed (migration Task 3/7): BOW1.zip has been
  // 404 on the old site for ages; GreekSoft.rar is a 407 MB installer that can't
  // ship in public/ — preserved offline, pending a hosting decision (S3/Drive).
];
