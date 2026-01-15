import { useState } from "react";
import LoaderBtn from "@/Components/button/loader-btn";
import TextField from "@/Components/input/textfield";
import AuthLayout from "@/Layouts/auth-layout";
import { AnimatePresence } from "framer-motion";
import { motion } from "framer-motion";
import TextArea from "@/Components/input/textarea";
import { APICall } from "@/helpers/api-caller";
import PositionList from "@/Components/list/position-list";
import { useToast } from "@/context-provider/output-toast-context";
import { change } from "@/helpers/function";
import InputList from "@/Components/input/input-list";

const Settings = (props) => {
  const [tab, setTab] = useState("account");

  const tabList = [
    ['Account Settings', 'account'], 
    ['Position Settings', 'position'], 
    ['Info Settings', 'info']
  ]

  const [data, setData] = useState({
    username: props.auth.user.username,
    current_password: '',
    new_password: '',
    confirm_password: ''
  })

  const [positionData, setPositionData] = useState({
    name: ''
  })

  const [aboutData, setAboutData] = useState({
    about: props.settings.about
  })

  const [infoData, setInfoData] = useState({
    mission: props.settings.mission,
    vision: props.settings.vision,
    mandate: props.settings.mandate
  })

  const [contactData, setContactData] = useState({})

  const [accountErr, setAccountErr] = useState({
    username: '',
    current_password: '',
    new_password: '',
  })

  return (
    <AuthLayout>
      <div className="grid gap-6">
        <div>
          <h1 className="text-2xl font-semibold">Settings</h1>
        </div>

        <div className="flex gap-2 border-b border-gray-200">
            {tabList.map((e, i) =>
            <button
                onClick={() => setTab(e[1])}
                key={i}
                className={`
                px-4 py-2 text-sm font-medium border-b-2 transition
                ${
                    tab === e[1]
                    ? "border-green-600 text-green-700"
                    : "border-transparent text-gray-500 hover:text-gray-700"
                }
                `}
            >
                {e[0]}
            </button>
            )}
        </div>

        <AnimatePresence mode="wait">
            {tab === "account" && (
            <motion.div
                key="account"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="grid gap-5"
            >
                <AccountSettings
                    data={data}
                    setData={setData}
                    err={accountErr}
                    setErr={setAccountErr}
                    authUser={props.auth.user}
                />
            </motion.div>)}

            {tab === "position" && (
            <motion.div
                key="position"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="grid gap-5"
            >
                <PositionSettings
                  list={props.position_list}
                  data={positionData}
                  setData={setPositionData}
                />
            </motion.div>)}

            {tab === "info" && (
            <motion.div
                key="info"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="grid gap-5"
            >
                <InfoSettings
                  aboutData={aboutData}
                  infoData={infoData}
                  contactData={contactData}
                  setAboutData={setAboutData}
                  setInfoData={setInfoData}
                  setContactData={setContactData}
                />
            </motion.div>)}
        </AnimatePresence>

      </div>
    </AuthLayout>
  );
};










const AccountSettings = ({ data, setData, err, setErr, authUser }) => {
  const [submit, setSubmit] = useState({
    username: false,
    password: false,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Clear error on change
    setErr((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const handleUsernameSubmit = (e) => {
    e.preventDefault();

    setSubmit((prev) => ({ ...prev, username: true }));

    new APICall(
      "/settings/account/username/update",
      "post",
      { username: data.username },
      null,
      () => {
        setSubmit((prev) => ({ ...prev, username: false }));
      },
      () => {
        setSubmit((prev) => ({ ...prev, username: false }));
      }
    ).send();
  };

  const handlePasswordSubmit = (e) => {
    e.preventDefault();

    if (data.new_password !== data.confirm_password) {
      setErr((prev) => ({
        ...prev,
        new_password: "Passwords do not match",
      }));
      return;
    }

    setSubmit((prev) => ({ ...prev, password: true }));

    new APICall(
      "/settings/account/password/update",
      "post",
      {
        current_password: data.current_password,
        new_password: data.new_password,
      },
      null,
      () => {
        setSubmit((prev) => ({ ...prev, password: false }));
      },
      (err) => {
        setSubmit((prev) => ({ ...prev, password: false }));
        setErr((prev) => ({
          ...prev,
          current_password: err.response.data,
        }));
      }
    ).send();
  };

  return (
    <Section title="Account Settings">
      <div className="flex gap-5">
        {/* Username */}
        <div className="w-full">
          <b>Change Username</b>
          <form onSubmit={handleUsernameSubmit} className="mt-4 grid gap-5">
            <TextField
              label="Username"
              name="username"
              plc={authUser.username}
              val={data.username}
              onChange={handleChange}
              err={err.username}
            />
            <div className="flex justify-end">
              <LoaderBtn
                label="Save Changes"
                variant="green"
                load={submit.username}
              />
            </div>
          </form>
        </div>

        <div className="bg-gray-200 w-[1px]" />

        {/* Password */}
        <div className="w-full">
          <b>Change Password</b>
          <form onSubmit={handlePasswordSubmit} className="mt-4 grid gap-5">
            <TextField
              label="Current Password"
              type="password"
              name="current_password"
              val={data.current_password}
              onChange={handleChange}
              err={err.current_password}
            />
            <TextField
              label="New Password"
              type="password"
              name="new_password"
              val={data.new_password}
              onChange={handleChange}
              err={err.new_password}
            />
            <TextField
              label="Confirm Password"
              type="password"
              name="confirm_password"
              val={data.confirm_password}
              onChange={handleChange}
            />
            <div className="flex justify-end">
              <LoaderBtn
                label="Save Changes"
                variant="green"
                load={submit.password}
              />
            </div>
          </form>
        </div>
      </div>
    </Section>
  );
};

const PositionSettings = ({ list, data, setData }) => {

    const { showToast } = useToast()
    const [submit, setSubmit] = useState(false)

    const handleSubmit = (e) => {
      e.preventDefault()
      
      const f = new FormData()
      f.append('name', data.name)

      if(!submit) {
        setSubmit(true)
        new APICall({
          link: '/settings/position/add',
          data: f,
          onSuccess: () => {
            showToast('New Postion Has Been Created Successfully', 'success')
            setSubmit(false)
          },
          onError: () => {
            showToast('There Was An Error While Creating New Position', 'error')
            setSubmit(false)
          }
        }).send()
      }
    }
    return (
        <Section title="Position Settings">
            <div className="grid gap-5 h-full">
                <div className="flex flex-col gap-3 w-full">
                    <b>Manage Employee Positions</b>
                    <form onSubmit={handleSubmit}>
                        <div className="flex gap-3 items-end">
                            <div className="w-full">
                                <TextField
                                    label='Position Name'
                                    plc='Regional Director'
                                    val={data.name}
                                    name='name'
                                    onChange={(e) => change(e, setData)}
                                />
                            </div>
                            <div>
                                <LoaderBtn label='Create' variant="green" load={submit} />
                            </div>
                        </div>
                    </form>
                </div>
                <hr />
                <div>
                    <PositionList list={list} />
                </div>
            </div>
        </Section>
    )
}

const InfoSettings = ({
  aboutData, 
  infoData,
  contactData,
  setAboutData,
  setInfoData,
  setContactData
}) => {
    const handleAboutSubmit = (e) => {
      const d = new FormData()

      d.append('about', aboutData.about)

      new APICall({
        link: '/settings/info/about/update',
        data: d
      })
    }
    const handleVisionMissionMandateSubmit = (e) => {
      e.preventDefault()
    }
    const handleContactSubmit = (e) => {
      e.preventDefault()
    }
    const handleFunctionalOrgChartSubmit = (e) => {
      e.preventDefault()
    }
    const handleMemberOrgChartSubmit = (e) => {
      e.preventDefault()
    }
    return (
        <Section title="Info Settings">
            <div className="grid gap-5 h-full">
                <div className="flex flex-col gap-3 w-full">
                    <b>Change About</b>
                    <form onSubmit={handleAboutSubmit}>
                        <div className="grid gap-5">
                            <TextArea 
                                label="About" 
                                plc="Lorem ipsum dolor sit amet consectetur adipisicing elit. Vitae excepturi dolore amet, expedita repudiandae ducimus blanditiis quaerat voluptatem voluptates libero earum accusamus, maxime sunt nihil atque ipsum modi quis placeat." 
                                rows={10} 
                                name='about'
                                onChange={(e) => change(e, setAboutData)}
                                val={aboutData.about}
                            />
                            <div className="flex justify-end">
                                <LoaderBtn label="Save Changes" variant="green" />
                            </div>
                        </div>
                    </form>
                </div>
                <hr />
                <div className="flex flex-col gap-3 w-full">
                    <b>Change Vision, Mission AND Mandate</b>
                    <form onSubmit={handleVisionMissionMandateSubmit}>
                        <div className="grid gap-5">
                            <TextArea 
                                label="Vision" 
                                plc="Lorem ipsum dolor sit amet consectetur adipisicing elit. Vitae excepturi dolore amet, expedita repudiandae ducimus blanditiis quaerat voluptatem voluptates libero earum accusamus, maxime sunt nihil atque ipsum modi quis placeat." 
                                rows={10} 
                                name='vision'
                                onChange={(e) => change(e, setInfoData)}
                                val={infoData.vision}
                            />
                            <TextArea 
                                label="Mission" 
                                plc="Lorem ipsum dolor sit amet consectetur adipisicing elit. Vitae excepturi dolore amet, expedita repudiandae ducimus blanditiis quaerat voluptatem voluptates libero earum accusamus, maxime sunt nihil atque ipsum modi quis placeat." 
                                rows={10} 
                                name='mission'
                                onChange={(e) => change(e, setInfoData)}
                                val={infoData.mission}
                            />
                            <TextArea 
                                label="Mandate" 
                                plc="Lorem ipsum dolor sit amet consectetur adipisicing elit. Vitae excepturi dolore amet, expedita repudiandae ducimus blanditiis quaerat voluptatem voluptates libero earum accusamus, maxime sunt nihil atque ipsum modi quis placeat." 
                                rows={10} 
                                name='mandate'
                                onChange={(e) => change(e, setInfoData)}
                                val={infoData.mandate}
                            />
                            <div className="flex justify-end">
                                <LoaderBtn label="Save Changes" variant="green" />
                            </div>
                        </div>
                    </form>
                </div>
                <hr />
                <div className="flex flex-col gap-3 w-full">
                    <b>Change Contact</b>
                    <form onSubmit={handleContactSubmit}>
                      <div className="grid gap-5">
                        <InputList
                          placeholder={['Contact Title', 'Contact Info', 'U.R.L (If Any)']}
                          mode='triple'
                          addBtnLabel="Add Contact"
                          required={true}
                        />
                        <div className="flex justify-end">
                            <LoaderBtn label="Save Changes" variant="green" />
                        </div>
                      </div>
                    </form>
                </div>
                <hr />
                <div className="flex flex-col gap-3 w-full">
                    <b>Change Organizational Chart</b>
                    <form onSubmit={handleFunctionalOrgChartSubmit}>
                      <div className="flex gap-5">
                        <div className="w-full">
                          <TextField
                            label="Functional Organizational Chart"
                            type="file"
                          />
                        </div>
                        <div className="flex items-end flex-shrink-0">
                          <LoaderBtn label="Save Changes" variant="green" />
                        </div>
                      </div>
                    </form>
                    <form onSubmit={handleMemberOrgChartSubmit}>
                      <div className="flex gap-5">
                        <div className="w-full">
                          <TextField
                            label="Member Organizational Chart"
                            type="file"
                          />
                        </div>
                        <div className="flex items-end flex-shrink-0">
                            <LoaderBtn label="Save Changes" variant="green" />
                        </div>
                      </div>
                    </form>
                </div>
            </div>
        </Section>
    )
}

const Section = ({ title, description, children }) => {
  return (
    <section className="w-full border border-gray-200 bg-white shadow-sm overflow-hidden">
      {(title || description) && (
        <div className="px-5 py-4 border-b border-gray-100 bg-gray-50 relative">
          <span className="absolute left-0 top-0 h-full w-1 bg-green-600" />
          {title && (
            <h3 className="text-lg font-semibold text-gray-800">
              {title}
            </h3>
          )}
          {description && (
            <p className="text-xs text-gray-500">{description}</p>
          )}
        </div>
      )}
      <div className="px-5 py-4">{children}</div>
    </section>
  );
};

export default Settings;
