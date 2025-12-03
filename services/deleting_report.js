export function deleting_report(reports, id) { 
    for (let i = 0; i < reports.length; i++) {
        if (id === reports[i].id) {
            reports.splice(0, 1)
            return `deleted`
        }
    }
    return'report not found'
}