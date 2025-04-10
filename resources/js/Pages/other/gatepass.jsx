import { useState, useRef } from "react";
import AuthLayout from "@/Layouts/auth-layout";
import RequestGatePassModal from "@/Components/modal/request-gatepass-modal";
import GatePassList from "@/Components/list/gate-pass-list";
import bg from "../../images/QR_code_for_mobile_English_Wikipedia.svg.png";
import Reload from "@/Components/other/reload";
import { readableDate, readableTime } from "@/Components/other/function";


const GatePass = (props) => {
    const [requestGatePass, openRequestGatePass] = useState(false),
          [reload, setReload] = useState(false),
          [reloadType, setReloadType] = useState(""),
          [reloadLabel, setReloadLabel] = useState("");

    const gatepassRef = useRef(null);

    const loadRegister = (r, t, l) => {
        setReload(r);
        setReloadType(t);
        setReloadLabel(l);
    };
    const isReload = () => {
        return reload ? "opacity-1 z-50" : "opacity-0 z-[-1]";
    };
    /*
    const handlePrint = () => {
        if (!gatepassRef.current) {
            console.error("Error: gatepassRef is null!");
            return;
        }
    
        const printContent = gatepassRef.current.cloneNode(true);
        
        const iframe = document.createElement("iframe");
        iframe.style.position = "absolute";
        iframe.style.width = "0px";
        iframe.style.height = "0px";
        iframe.style.border = "none";
        iframe.style.visibility = "hidden";
    
        document.body.appendChild(iframe);
    
        const doc = iframe.contentWindow.document;
        const tailwindStyles = [...document.styleSheets]
                                .map(styleSheet => {
                                    try {
                                        return [...styleSheet.cssRules].map(rule => rule.cssText).join("\n");
                                    } catch (e) {
                                        return "";
                                    }
                                })
                                .join("\n");
        doc.open();
        doc.write(`
            <style>
                @page { 
                    size: auto; 
                    margin: 0;  
                /*}
                body { 
                    font-family: Arial, sans-serif; 
                    margin: 0; padding: 10rem; 
                }
                @media print {
                    body { visibility: visible; }
                    iframe { display: none; }
                }
                    ${tailwindStyles}
            </style>
            <body>
                ${printContent.outerHTML}
            </body>
        `);
        doc.close();
    
        iframe.contentWindow.focus();
        iframe.contentWindow.print();
        setTimeout(() => document.body.removeChild(iframe), 500);
    };*/

    const qrcode = `../user-assets/${props.user.username}/gatepasses/${props.user_gatepass.gatepass[0].qrcode_source_code}.png`
    return (
        <>
        <Reload
            transition={isReload()}
            type={reloadType}
            label={reloadLabel}
        />
        <RequestGatePassModal
            close={requestGatePass}
            closeModal={openRequestGatePass}
            pd={["px-5", "py-7"]}
            isEnableOuterClose={true}
            user_id={props.user.user_id}
            reload={loadRegister}
        />
        <AuthLayout user={props.user} authType={props.authType}>
            <div className="w-full py-10">
                <div className="w-full grid gap-10 relative">
                    <div className="flex justify-between items-center">
                        <h1 className="text-[1.7em]">
                            <b>Gate Pass</b>
                        </h1>
                        <button
                            type="button"
                            className="px-4 py-2 bg-blue-700 text-[0.9em] text-white rounded"
                            onClick={() => openRequestGatePass(true)}
                        >
                            Request Gate Pass
                        </button>
                    </div>
                    <div className="w-full">
                        <div className="w-full px-5 py-3 bg-white rounded-md shadow-black/20 shadow-sm">
                            <div className="flex justify-center gap-10">
                                <div className="w-[25rem] flex-shrink-0">
                                    <div 
                                        ref={gatepassRef} 
                                        className="w-full h-[25rem] grid place-items-center relative bg-white"
                                    >
                                        <img 
                                            src={qrcode}
                                            alt="Gate Pass" 
                                            className="h-full absolute object-cover" 
                                        />
                                    </div>
                                    <div className="grid gap-2 text-center">
                                        <p>Expires on {`${readableDate(props.user_gatepass.gatepass[0].date_time_expiration)} ${readableTime(props.user_gatepass.gatepass[0].date_time_expiration)}`}</p>
                                        <div className="flex gap-2 justify-center">
                                            <a
                                                href={qrcode}
                                                download={`${props.user_gatepass.gatepass[0].qrcode_source_code}.png`}
                                                className="py-2 px-3 bg-blue-600 text-white text-[0.9em] rounded-lg"
                                            >
                                                <i className="fa-solid fa-download"></i> Download Gate Pass QRCode
                                            </a>
                                        </div>
                                    </div>
                                </div>
                                {/**
                                 * <div className="w-full">
                                    <GatePassList 
                                        list={null}
                                        type={props.user.user_type} 
                                    />
                                </div>
                                 */}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AuthLayout>
        </>
    );
};

export default GatePass;
