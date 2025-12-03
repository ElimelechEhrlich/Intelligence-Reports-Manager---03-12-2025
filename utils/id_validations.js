import { intelligence_reports } from "../data/reports.js"
import { nanoid } from "nanoid"

function check_type_of_id(id) {
    if (id) {
        return true
    }
    else {
        console.log(`id is empty or not a truety value.`)
        return false
    }
}


function check_id_if_use(reports ,id) {
    let same_id =  false
    for (let i = 0; i < reports.length; i++) {
        if (reports.length > 0 && id === reports[i].id) {
            console.log(`id in use, please use a different id.`)
            same_id = true
        }
    }
    return !same_id
}

// function check_id_if_use(reports, id) {
//         return !check_if_same_id(reports, id)
//     }


// const check_id = (id, reports=intelligence_reports) => check_id_if_use(reports, id) && check_type_of_id(id)

export { check_id_if_use, check_type_of_id }
