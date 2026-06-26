#!/bin/bash
# count_new_comments.sh
# Rafik Akaba | Student ID: 39981983
# LZIFC005L Computer Science Ecosystems — Assessment B
#
# new: script counts all inline "new:" learning annotations across the project
# and saves a formatted report to Rafik_bash_report.txt

# ── Configuration ──────────────────────────────────────────────────────────
# new: output report filename as a variable for easy editing
OUTPUT_FILE="Rafik_bash_report.txt"

# new: script directory so it works from any working directory
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

# new: timestamp for the report header
TIMESTAMP=$(date "+%A %d %B %Y, %H:%M:%S")

# ── Counting Function ──────────────────────────────────────────────────────
# new: reusable function — counts "new:" occurrences in files of a given extension
count_new_in_ext() {
    local ext="$1"        # file extension (e.g. html, css, js)
    local label="$2"      # display label (e.g. HTML, CSS, JS)
    local total=0
    local file_count=0

    # new: find all matching files recursively, skip node_modules and hidden dirs
    while IFS= read -r -d '' file; do
        # new: count lines containing "new:" (case-sensitive grep)
        count=$(grep -c "new:" "$file" 2>/dev/null || echo 0)
        if [ "$count" -gt 0 ]; then
            echo "  [$label] $file → $count annotation(s)"
            total=$((total + count))
            file_count=$((file_count + 1))
        fi
    done < <(find "$SCRIPT_DIR" -name "*.${ext}" \
        ! -path "*/node_modules/*" \
        ! -path "*/.git/*" \
        -print0)

    # new: return total via a global variable (bash workaround)
    LAST_COUNT=$total
    LAST_FILES=$file_count
}

# ── Build Report ──────────────────────────────────────────────────────────
# new: build the full report string, then print + save simultaneously
{
    echo "============================================================"
    echo "  ASSESSMENT B — NEW LEARNING COMMENT REPORT"
    echo "  Rafik Akaba | Student ID: 39981983"
    echo "  LZIFC005L Computer Science Ecosystems"
    echo "  Generated: $TIMESTAMP"
    echo "============================================================"
    echo ""

    # new: counters for the grand total
    GRAND_TOTAL=0

    # ── HTML Files ──
    echo "── HTML FILES ──────────────────────────────────────────────"
    count_new_in_ext "html" "HTML"
    HTML_COUNT=$LAST_COUNT
    HTML_FILES=$LAST_FILES
    GRAND_TOTAL=$((GRAND_TOTAL + HTML_COUNT))
    echo "  SUBTOTAL HTML : $HTML_COUNT annotation(s) across $HTML_FILES file(s)"
    echo ""

    # ── CSS Files ──
    echo "── CSS FILES ───────────────────────────────────────────────"
    count_new_in_ext "css" "CSS"
    CSS_COUNT=$LAST_COUNT
    CSS_FILES=$LAST_FILES
    GRAND_TOTAL=$((GRAND_TOTAL + CSS_COUNT))
    echo "  SUBTOTAL CSS  : $CSS_COUNT annotation(s) across $CSS_FILES file(s)"
    echo ""

    # ── JS Files ──
    echo "── JAVASCRIPT FILES ─────────────────────────────────────────"
    count_new_in_ext "js" "JS"
    JS_COUNT=$LAST_COUNT
    JS_FILES=$LAST_FILES
    GRAND_TOTAL=$((GRAND_TOTAL + JS_COUNT))
    echo "  SUBTOTAL JS   : $JS_COUNT annotation(s) across $JS_FILES file(s)"
    echo ""

    # ── Grand Total ──
    # new: summary box showing totals per type and combined grand total
    echo "============================================================"
    echo "  SUMMARY"
    echo "------------------------------------------------------------"
    printf "  %-20s %5d annotation(s)\n" "HTML:"        "$HTML_COUNT"
    printf "  %-20s %5d annotation(s)\n" "CSS:"         "$CSS_COUNT"
    printf "  %-20s %5d annotation(s)\n" "JavaScript:"  "$JS_COUNT"
    echo "------------------------------------------------------------"
    printf "  %-20s %5d annotation(s)\n" "GRAND TOTAL:" "$GRAND_TOTAL"
    echo "============================================================"
    echo ""
    echo "  Report saved to: $OUTPUT_FILE"
    echo "============================================================"

} | tee "$SCRIPT_DIR/$OUTPUT_FILE"
# new: tee prints to terminal AND writes to the output file simultaneously

echo ""
echo "✅ Done! Report saved to: $SCRIPT_DIR/$OUTPUT_FILE"
