import ClientSideBar from "@/Components/navigation/client-side-bar";
import Header from "@/Components/other/client-header";

const ServiceLayout = ({ type, children }) => {
    return (
        <div className="w-full flex bg-gray-100">
            <ClientSideBar type={type} />
            <div className="w-full">
                <Header />
                <div className="w-full p-5" style={{margin: '0 auto'}}>
                    {children}
                </div>
            </div>
        </div>
    );
}

export default ServiceLayout;