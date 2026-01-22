import ServiceLayout from "@/Layouts/service-layout";
import ServiceList from "@/Components/list/client/service-list";
import ViewClientServiceModal from "@/Components/modal/view/view-client-service-modal";
import { useState } from "react";
import { ListProvider } from "@/context-provider/list-context";

const Internal = () => {
  const [viewServiceModal, openViewServiceModal] = useState(false);

  return (
    <>
    <ViewClientServiceModal
      open={viewServiceModal}
      onClose={() => openViewServiceModal(false)}
    />
    <ServiceLayout type="service">
      <div className="grid gap-6">
        <div>
            <h1 className="text-2xl font-semibold">Internal Services</h1>
        </div>
        <div>
          <ListProvider viewInfo={openViewServiceModal}>
            <ServiceList />
          </ListProvider>
        </div>
      </div>
    </ServiceLayout>
    </>
  );
};

export default Internal;
