import { check_id_if_use } from "../utils/id_validations.js"
import { check_contains_all_keys } from "../utils/add_validetions.js"
import { intelligence_reports as reports ,required_report_keys as keys } from "../data/reports.js"
// import { a, b, c } from "../client/creating_new_report.js"

function add_report_to_database(reports, report, keys) {
    check_contains_all_keys(keys ,report) && check_id_if_use(reports, report.id)? reports.push(report): console.log(`The keys do not match the requirements.`)
}

export { add_report_to_database }
// console.log(reports)
// add_report_to_database(reports, b, keys)
// console.log(reports)