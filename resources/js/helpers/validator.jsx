export class Validator {
    constructor(input, type = 'add', setter) {
        this.input = input
        this.type = type
        this.result = {}
    }

    validate_building() {
        /*
        name
        picture
         */
    }
    validate_floor() {
        /*
        name
         */
    }
    validate_facility() {
        /*
        name
        picture
        floor
        description
         */
    }
    validate_employee() {
        /*
        id_number
        first_name
        middle_name
        last_name
        position
        department
         */
    }
    validate_org_chart() {
        /*
        name
        picture
         */
    }
    validate_service() {
        /*
        name
        department
        description
        pdf_file
         */
    }
    validate_news() {
        /*
        name
        picture
        description
        url
         */
    }
    validate_announcement() {
        /*
        name
        description
         */
    }
    validate_faq() {
        /*
        category
        question
        answer
        url links
         */
    }
    validate_account(validation_type = 'password') {
        /*
        username
        new password
        confirm password
         */
    }
    validate_contact() {
        /*
        label
        value
        icon
         */
    }
    
    get_result() { return this.result }
}