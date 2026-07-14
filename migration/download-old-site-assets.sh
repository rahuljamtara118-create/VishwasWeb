#!/usr/bin/env bash
#
# Vishwas Fincap — harvest every asset from the OLD site before the domain cuts over.
#
# WHY THIS EXISTS
#   www.vishwasfincap.com currently serves ~54 PDFs/forms/policies. When the new
#   Next.js site takes over that hostname, those paths are answered by the new site,
#   which does not have the files — so every statutory disclosure link 404s at once.
#   old.vishwasfincap.com is DEAD (HTTP 503, verified), so there is no fallback host.
#   This script pulls the files down and lays them out so the NEW site serves them at
#   the IDENTICAL URLs. Bookmarks, regulator records and inbound links keep working.
#
# IMPORTANT
#   The old server BLOCKS bot user-agents — a plain `curl` gets an empty body even on
#   pages that are HTTP 200. We therefore send a real browser UA. If you re-verify these
#   URLs with a naive script you will wrongly conclude the files are already gone.
#
# USAGE
#   cd ~/vishwas-redesign          # the repo root
#   bash /path/to/download-old-site-assets.sh
#
#   Files land in ./public/... — commit them.
#
# RUN THIS WHILE THE OLD SITE IS STILL UP. After DNS cutover the source is gone forever.

set -uo pipefail

BASE="https://www.vishwasfincap.com"
DEST="${1:-./public}"
UA="Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36"

ok=0; fail=0; failed_list=()

fetch() {
  local path="$1"                       # URL-encoded path, exactly as it appears in links
  local decoded
  decoded=$(printf '%b' "${path//%/\\x}")   # decode %20 etc. for the on-disk filename
  local out="${DEST}${decoded}"
  mkdir -p "$(dirname "$out")"

  local code
  code=$(curl -sS -L --compressed \
      -A "$UA" \
      -H "Accept: text/html,application/pdf,application/xhtml+xml,*/*" \
      -H "Referer: ${BASE}/" \
      --retry 2 --retry-delay 1 --max-time 60 \
      -o "$out" -w "%{http_code}" "${BASE}${path}")

  if [[ "$code" == "200" && -s "$out" ]]; then
    printf '  ✓ %-72s %s\n' "$decoded" "$(du -h "$out" | cut -f1)"
    ok=$((ok+1))
  else
    printf '  ✗ %-72s HTTP %s\n' "$decoded" "$code"
    rm -f "$out"
    fail=$((fail+1)); failed_list+=("$path (HTTP $code)")
  fi
}

echo "Harvesting old-site assets → ${DEST}"
echo

# ─── /Policy — statutory policies & disclosures (SEBI) ──────────────────────────
echo "Policy documents:"
fetch "/Policy/PMLA_Updated.pdf"
fetch "/Policy/RMS_POLICY.pdf"
fetch "/Policy/Inactive_Client_Policy.pdf"
fetch "/Policy/Conflict_of_Interest.pdf"
fetch "/Policy/Internal_Control.pdf"
fetch "/Policy/Policy_on_Limit_Setting.pdf"
fetch "/Policy/Guidelines_on_Identification_of_Beneficial_Ownership.pdf"
fetch "/Policy/Policy_on_facility_of_voluntary_freezing.pdf"
fetch "/Policy/How_do_I_update_my_KYC_details_through_a_KRA.pdf"
fetch "/Policy/ImpersonationCautionNotice-INVESTOR%20ALERT.pdf"
fetch "/Policy/Pre_funded_Instrument_Policy.pdf"
fetch "/Policy/Precautions-for-Clients-Dealing-in-Options.pdf"
fetch "/Policy/Survillance_policy.pdf"
fetch "/Policy/Survillance_policy_DP.pdf"
fetch "/Policy/blog_chat_Policy.pdf"
fetch "/Policy/client_code_modification_new.pdf"
fetch "/Policy/irra.pdf"
fetch "/Policy/BankDetails.pdf"
fetch "/Policy/INSP49434.pdf"

# ─── /Downloads — investor awareness + disclosures ──────────────────────────────
echo
echo "Investor awareness & disclosures:"
fetch "/Downloads/RISKDISCLOSURES.pdf"
fetch "/Downloads/JagoGrahakJago.pdf"
fetch "/Downloads/INSP45565.pdf"
fetch "/Downloads/policies/Do%20and%20Donts.pdf"
fetch "/Downloads/Investor.Charter.in_.respect.of_.Stock_.Broking.pdf"
fetch "/Downloads/InvestorComplain.pdf"
fetch "/Downloads/RightandObligationforDP.pdf"
fetch "/Downloads/ICD01022022.pdf"
fetch "/Downloads/policies/INACTIVE_CLIENT_POLICY.pdf"
fetch "/Downloads/policies/KRA%20Policy.doc"
fetch "/Downloads/policies/POLICY%20(Internal%20Controls).docx"
fetch "/Downloads/policies/Policy%20on%20Dister%20Management.docx"
fetch "/Downloads/policies/RMS%20Policy%20Revised.docx"

# ─── /Downloads/form — client account forms ────────────────────────────────────
echo
echo "Client account forms:"
fetch "/Downloads/Vishwas_Acc_Closure_form.pdf"
fetch "/Downloads/form/MasterForm.pdf"
fetch "/Downloads/form/ModificationForm.pdf"
fetch "/Downloads/form/ACCOUNT_OPENING_PROCESS.pdf"
fetch "/Downloads/form/ANNEX_A-SARAL_AOF.pdf"
fetch "/Downloads/form/CDSLFREEZE.pdf"
fetch "/Downloads/form/Change%20Individuals%20Form.pdf"
fetch "/Downloads/form/FATCCA.pdf"
fetch "/Downloads/form/MCX.pdf"
fetch "/Downloads/form/NOMINEE.pdf"
fetch "/Downloads/form/NSEBSE.pdf"
fetch "/Downloads/form/OFF-MARKET-ANNEXURE-A.pdf"
fetch "/Downloads/form/PLEDGE-REQUEST-FORM-CDSL.pdf"
fetch "/Downloads/form/REACTIVATION%20FORM%20VFSPL.pdf"
fetch "/Downloads/form/DRF.doc"
fetch "/Downloads/form/ISSUANCE%20OF%20DIS%20BOOK.docx"
fetch "/Downloads/form/RE-ISSUANCE%20OF%20BOOK_MISSED.doc"
fetch "/Downloads/form/RE-ISSUANCE%20OF%20BOOK_NOT%20RECIEVED.doc"
fetch "/Downloads/form/transmission%20request%20form%20(death%20of%20sole%20holder).doc"
fetch "/Downloads/form/transposition%20request%20form.doc"

# ─── margin files ──────────────────────────────────────────────────────────────
echo
echo "Margin files:"
fetch "/Downloads/margin-file/REPORT.xls"
fetch "/Downloads/margin-file/SymbolMargin.xls"

# NOTE: /Downloads/software/BOW1.zip returns 404 on the OLD site already —
# it was broken before this migration. Not our regression. Remove the link.

# ─── archive the legacy HTML pages (source of truth for the rebuild) ───────────
echo
echo "Archiving legacy pages (reference only — not served):"
ARCHIVE="./legacy-archive"
for p in index about contact download blog gallery investor-charter Legal_Regulatory \
         KMP_and_compliance_officer_details ApDetails Cyber_security_incident \
         videoAwareness Equity_Trading Derivatives_Trading Depository-Services \
         Other-Services bankdetails sipcalculator incometaxcalculator term_and_condition; do
  mkdir -p "$ARCHIVE"
  code=$(curl -sS -L --compressed -A "$UA" -H "Referer: ${BASE}/" --max-time 30 \
         -o "${ARCHIVE}/${p}.aspx.html" -w "%{http_code}" "${BASE}/${p}.aspx")
  [[ "$code" == "200" ]] && printf '  ✓ %s\n' "${p}.aspx" || printf '  ✗ %s (HTTP %s)\n' "${p}.aspx" "$code"
done

echo
echo "──────────────────────────────────────────────"
echo "  Assets downloaded : $ok"
echo "  Failed            : $fail"
if (( fail > 0 )); then
  printf '  %s\n' "${failed_list[@]}"
  echo
  echo "  If EVERYTHING failed, the old server is blocking this client."
  echo "  Open one URL in a real browser to confirm the site is still up, then"
  echo "  re-run. Do NOT assume the files are gone."
fi
echo "──────────────────────────────────────────────"
echo
echo "Next: verify a file serves from the new site locally —"
echo "  npm run dev  →  http://localhost:3000/Policy/PMLA_Updated.pdf"
