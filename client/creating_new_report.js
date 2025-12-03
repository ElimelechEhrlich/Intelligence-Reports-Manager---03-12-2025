import { intelligence_reports as reports, required_report_keys as keys} from "../data/reports.js"
import { add_report_to_database } from "../services/saving_into_DB.js"
import { check_type_of_id } from "../utils/id_validations.js"
import { nanoid } from "nanoid"

function create_report(weapons, text, terorist_name=`Muhammad — unknown last name`, id=nanoid()) {
    if (check_type_of_id(id)) {
        var report = {
            id,
            terorist_name, 
            weapons, 
            text
        }
    }
    return report
}


function testlist(reports, keys) {
    const test = list => {for (let index = 0; index < 21; index++) {
        let a = create_report([`aaa`, `bbb`], 'tkhnlgfkfdg adsjjbj11111')
        list.push(a)
        }
        return list
    }
    const list = []
    const test1 = test(list)
    for (let i = 0; i < test1.length; i++) {
        add_report_to_database(reports, test1[i], keys)
    }
    return reports
}
import {deleting_report} from '../services/deleting_report.js'

const reportslist = testlist(reports, keys)
console.log(reportslist);
console.log(reportslist.length);
console.log(deleting_report(reportslist, reportslist[2][`id`]));
console.log(reportslist.length);

console.log(deleting_report(reportslist,`hj0lGgPZX7sUlxrZYh7v7`));


// let a = create_report([`aaa`, `bbb`], 'tkhnlgfkfdg adsjjbj11111')
// let b = create_report([`ss`, `gg`])
// let c = {id: 'jdfkg', terorist_name: 'adsgf'}
// // console.log(a)


export { create_report , reportslist}