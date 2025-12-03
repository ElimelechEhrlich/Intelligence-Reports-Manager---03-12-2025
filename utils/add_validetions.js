import { intelligence_reports, required_report_keys as keys } from "../data/reports.js"
import { create_report } from "../client/creating_new_report.js"


// const a = create_report([`aaa`, `bbb`], 'tkhnlgfkfdg adsjjbj11111')
// const b = {
//             id:'dsaaf',
//             terorist_name:'adsf',
//             text:'afd', 
//             weapons:['fasd','af'],
//             fdsaf: 'dsfads'           
//         }

function check_contains_all_keys(keys, object) {
    let required_keys_exist = true
    let found = ``
    for (let key = 0; key < keys.length; key++) {
        found = (keys.find((k) => Object.keys(object)[key] === k))
        if (!found) { 
            required_keys_exist = false
        }
    }
    return required_keys_exist
}

export { check_contains_all_keys }
