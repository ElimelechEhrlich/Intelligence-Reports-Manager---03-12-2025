import { intelligence_reports as reports, required_report_keys as keys } from "../data/reports.js"
import { testlist } from "../client/creating_new_report.js"
import { add_report_to_database } from "./saving_into_DB.js"

function get_reports_by_field(reports=reports, filed='id') {
    for (let i = 0; i < reports.length; i++) {
        return reports.toSorted((a, b) => String(a[filed]).localeCompare(b[filed]))
    }
}

const get_all_sort_by_id = () => get_reports_by_field() 
