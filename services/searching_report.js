import { intelligence_reports as reports, required_report_keys as keys } from "../data/reports.js"
import { reportslist } from "../client/creating_new_report.js"

export function searching_report(reports, id) { 
    for (let i = 0; i < reports.length; i++) {
        if (id === reports[i].id) {
            return reports[i]
        }
    }
    return'report not exist'
}
