import { useEffect, useState } from "react";
import LoaderBtn from "@/Components/button/loader-btn";
import TextField from "@/Components/input/textfield";
import AuthLayout from "@/Layouts/auth-layout";
import { AnimatePresence } from "framer-motion";
import { motion } from "framer-motion";
import TextArea from "@/Components/input/textarea";
import { APICall } from "@/helpers/api-caller";
import PositionList from "@/Components/list/admin/position-list";
import { useToast } from "@/context-provider/output-toast-context";
import { change } from "@/helpers/function";
import { ListProvider } from "@/context-provider/list-context";
import SearchBar from "@/Components/input/search-bar";

const Settings = (props) => {
  const [tab, setTab] = useState("account");
  const [position_list, setPositionList] = useState(props.position_list)

  const tabList = [
    ['Account Settings', 'account'], 
    ['Position Settings', 'position'], 
    ['Info Settings', 'info'],
    ['Client Satisfaction Settings', 'client-satisfaction'],
  ]

  const [data, setData] = useState({
    username: props.auth.user.username,
    email: props.auth.user.email,
    current_password: '',
    new_password: '',
    confirm_password: ''
  })

  const [positionData, setPositionData] = useState({
    name: ''
  })

  const [aboutData, setAboutData] = useState({
    about: props.settings?.about
  })

  const [infoData, setInfoData] = useState({
    vision: props.settings?.vision,
    mission: props.settings?.mission,
    mandate: props.settings?.mandate,
  })

  const [surveyData, setSurveyData] = useState({
    link: props.settings?.client_satisfaction_link,
  })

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
                  list={position_list}
                  raw_list={props.position_list}
                  setter={setPositionList}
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
                  setAboutData={setAboutData}
                  setInfoData={setInfoData}
                />
            </motion.div>)}

            {tab === "client-satisfaction" && (
            <motion.div
                key="client-satisfaction"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="grid gap-5"
            >
                <ClientSatisfactionSettings
                  surveyData={surveyData}
                  setSurveyData={setSurveyData}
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

  const { showToast } = useToast(),
        [common_passwords, setCommonPasswords] = useState([])

    useEffect(() => {
      fetch("/common-password.txt")
        .then((res) => res.text())
        .then((data) => {
          const lines = data.split(/\r?\n/).filter(Boolean);
          setCommonPasswords(new Set(lines))
        })
        .catch((x) => console.log(x));
    }, []);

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
    const formData = new FormData()

    formData.append('username', data.username)
    if(submit.username) return
    setSubmit((prev) => ({ ...prev, username: true }));

    new APICall({
      link: "/settings/account/username/update",
      data: formData,
      onSuccess: () => {
        showToast('New Username Has Been Updated Successfully', 'success')
        setSubmit((prev) => ({ ...prev, username: false }));
      },
      onError: () => {
        showToast('There Was An Error While Updating New Username', 'error')
        setSubmit((prev) => ({ ...prev, username: false }));
      }
    }).send();
  };

  const handlePasswordSubmit = (e) => {
    e.preventDefault();

    if(common_passwords.has(data.new_password)) {
      setErr((prev) => ({
        ...prev,
        new_password: "This Password Is Too Common. Please Try New Password.",
      }));
      return
    }

    if (data.new_password !== data.confirm_password) {
      setErr((prev) => ({
        ...prev,
        new_password: "Passwords do not match",
      }));
      return;
    }

    setSubmit((prev) => ({ ...prev, password: true }));

    new APICall({
      link: "/settings/account/password/update",
      data: {
        current_password: data.current_password,
        new_password: data.new_password,
        confirm_password: data.confirm_password
      },
      onSuccess: () => {
        showToast('New Password Has Been Updated Successfully', 'success')
        setSubmit((prev) => ({ ...prev, password: false }));
        setErr((prev) => ({
          ...prev,
          current_password: '',
          new_password: '',
        }));
      },
      onError: (err) => {
        setSubmit((prev) => ({ ...prev, password: false }));
        setErr((prev) => ({
          ...prev,
          current_password: err.response.data.current_password,
          new_password: err.response.data.new_password,
        }));
      }
    }).send();
  };

  return (
    <Section title="Account Settings">
      <div className="grid gap-5">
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

const PositionSettings = ({ list, raw_list, setter, data, setData }) => {

    const { showToast } = useToast()
    const [submit, setSubmit] = useState(false)

    const handleSubmit = (e) => {
      e.preventDefault()
      
      const f = new FormData()
      f.append('name', data.name)
      
      if(submit) return

      setSubmit(true)
      new APICall({
        link: '/settings/position/add',
        data: f,
        method: 'POST',
        setter: (e) => setter(e.list),
        onSuccess: () => {
          showToast('New Postion Has Been Created Successfully', 'success')
          setSubmit(false)
        },
        onError: () => {
          showToast('There Was An Error While Creating New Position', 'error')
          setSubmit(false)
        }
      }).fetch()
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
                  <SearchBar
                    onSearch={(e) => {
                      const raw = raw_list
                      const val = e.target.value.toLowerCase()

                      setter((val != '') ? raw.filter((el, _) => el.name.toLowerCase().includes(val)) : raw)
                    }}
                  />
                </div>
                <hr />
                <div>
                    <ListProvider setter={setter}>
                      <PositionList list={list} />
                    </ListProvider>
                </div>
            </div>
        </Section>
    )
}

const InfoSettings = ({
  aboutData, 
  infoData,
  setAboutData,
  setInfoData,
}) => {

    const [submit, setSubmit] = useState({
      about: false,
      vision: false,
      mission: false,
      mandate: false
    })
    const { showToast } = useToast()

    const handleAboutSubmit = (e) => {
      e.preventDefault()
      const d = new FormData()

      d.append('about', aboutData.about)
      if(submit.about) return 

      setSubmit((prev) => ({
        ...prev,
        about: true
      }))

      new APICall({
        link: '/settings/about/update',
        data: d,
        onSuccess: () => {
          showToast('New About Section Has Been Updated Successfully', 'success')
          setSubmit((prev) => ({
            ...prev,
            about: false
          }))
        },
        onError: () => {
          showToast('There Was An Error While Updating New About Section', 'error')
          setSubmit((prev) => ({
            ...prev,
            about: false
          }))
        }
      }).send()
    }

    const handleSubmit = (type, e) => {
      e.preventDefault()
      
      const formData = new FormData(e.target)
      formData.append('type', type)

      if(submit[type]) return 

      setSubmit((prev) => ({
        ...prev,
        [type]: true
      }))

      new APICall({
        link: `/settings/basic-info/update`,
        data: formData,
        onSuccess: () => success(type),
        onError: () => error(type),
      }).send()
    }

    const success = (type) => {
      showToast(`New ${type} Section Has Been Updated Successfully`, 'success')
      setSubmit((prev) => ({
        ...prev,
        [type]: false
      }))
    }
    const error = (type) => {
      showToast(`There Was An Error While Updating New ${type} Section`, 'error')
      setSubmit((prev) => ({
        ...prev,
        [type]: false
      }))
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
                                val={aboutData.about}
                                onChange={(e) => change(e, setAboutData)}
                            />
                            <div className="flex justify-end">
                                <LoaderBtn label="Save Changes" variant="green" load={submit.about} />
                            </div>
                        </div>
                    </form>
                </div>
                <hr />
                <div className="flex flex-col gap-3 w-full">
                    <b>Change Vision, Mission AND Mandate</b>
                    <div>
                        <div className="grid gap-5">
                            <form onSubmit={(e) => handleSubmit('vision', e)} className="w-full grid gap-5 items-end">
                              <div className="w-full">
                                <TextArea 
                                  label="Vision" 
                                  plc="Lorem ipsum dolor sit amet consectetur adipisicing elit. Vitae excepturi dolore amet, expedita repudiandae ducimus blanditiis quaerat voluptatem voluptates libero earum accusamus, maxime sunt nihil atque ipsum modi quis placeat." 
                                  rows={10} 
                                  name='vision'
                                  val={infoData.vision}
                                  onChange={(e) => change(e, setInfoData)}
                                />
                              </div>
                              <div className="flex-shrink-0 justify-self-end">
                                <LoaderBtn label="Save Changes" variant="green" load={submit.vision} />
                              </div>
                            </form>
                            <form onSubmit={(e) => handleSubmit('mission', e)} className="w-full grid gap-5 items-end">
                              <div className="w-full">
                                <TextArea 
                                  label="Mission" 
                                  plc="Lorem ipsum dolor sit amet consectetur adipisicing elit. Vitae excepturi dolore amet, expedita repudiandae ducimus blanditiis quaerat voluptatem voluptates libero earum accusamus, maxime sunt nihil atque ipsum modi quis placeat." 
                                  rows={10} 
                                  name='mission'
                                  val={infoData.mission}
                                  onChange={(e) => change(e, setInfoData)}
                                />
                              </div>
                              <div className="flex-shrink-0 justify-self-end">
                                <LoaderBtn label="Save Changes" variant="green" load={submit.mission} />
                              </div>
                            </form>
                            <form onSubmit={(e) => handleSubmit('mandate', e)} className="w-full grid gap-5 items-end">
                              <div className="w-full">
                                <TextArea 
                                  label="Mandate" 
                                  plc="Lorem ipsum dolor sit amet consectetur adipisicing elit. Vitae excepturi dolore amet, expedita repudiandae ducimus blanditiis quaerat voluptatem voluptates libero earum accusamus, maxime sunt nihil atque ipsum modi quis placeat." 
                                  rows={10} 
                                  name='mandate'
                                  val={infoData.mandate}
                                  onChange={(e) => change(e, setInfoData)}
                                />
                              </div>
                              <div className="flex-shrink-0 justify-self-end">
                                <LoaderBtn label="Save Changes" variant="green" load={submit.mandate} />
                              </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </Section>
    )
}

const ClientSatisfactionSettings = ({ surveyData, setSurveyData }) => {
  const [submit, setSubmit] = useState(false)

  const { showToast } = useToast()

  const handleSubmit = (e) => {
      e.preventDefault()
      
      const formData = new FormData(e.target)

      if(submit) return 

      setSubmit(true)

      new APICall({
        link: `/settings/client-satisfaction/update`,
        data: formData,
        onSuccess: success,
        onError: error,
      }).send()
    }

    const success = () => {
      showToast(`New Link Has Been Updated Successfully`, 'success')
      setSubmit(false)
    }
    const error = () => {
      showToast(`There Was An Error While Updating New Link`, 'error')
      setSubmit(false)
    }
  return (
    <Section title="Client Satisfaction Form Settings">
      <div className="flex flex-col gap-3 w-full">
          <b>Change Client Satisfaction Form Link</b>
          <div>
            <form onSubmit={handleSubmit} className="w-full grid gap-5 items-end">
                <div className="w-full">
                  <TextField 
                    label="Google Form Link" 
                    plc="https://www.docs.google.com" 
                    name='link'
                    val={surveyData.link}
                    onChange={(e) => change(e, setSurveyData)}
                  />
                </div>
                <div className="flex-shrink-0 justify-self-end">
                  <LoaderBtn label="Save Changes" variant="green" load={submit} />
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
