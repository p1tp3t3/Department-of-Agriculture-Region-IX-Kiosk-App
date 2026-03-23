const ServiceClientStepInputList = ({

}) => {

}

const Row = ({ name, value, onChange }) => {
    return (
        <div>
            <Field plc='Client Step' />
            <Field list plc='Agency Actions' />
            <Field list plc='' />
            <Field list />
            <Field list />
            <Field list type="textarea" />
        </div>
    )
}

const Field = ({ type = 'text', plc, list = false, name, value, onChange, required = false }) => {

}

export default ServiceClientStepInputList