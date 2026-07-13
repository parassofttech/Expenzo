import { useEffect, useState } from "react";
import {
  Moon,
  Sun,
  Bell,
  Save,
  RotateCcw,
  Settings as SettingsIcon
} from "lucide-react";


const Settings = () => {


  const [settings,setSettings] = useState({

    name:"",
    currency:"INR",
    language:"English",
    notifications:true,
    darkMode:false

  });




  // Load Settings

  useEffect(()=>{


    const saved =

    localStorage.getItem(
      "settings"
    );


    if(saved){

      setSettings(
        JSON.parse(saved)
      );

    }


  },[]);








  // Change Input

  const handleChange = (e)=>{


    const {name,value,type,checked} = e.target;


    setSettings({

      ...settings,

      [name]:

      type==="checkbox"

      ?

      checked

      :

      value


    });


  };









  // Save Settings


  const saveSettings = ()=>{


    localStorage.setItem(

      "settings",

      JSON.stringify(settings)

    );


    if(settings.darkMode){

      document.documentElement.classList.add(
        "dark"
      );

    }
    else{

      document.documentElement.classList.remove(
        "dark"
      );

    }


  };








  // Reset


  const resetSettings = ()=>{


    const defaultData = {

      name:"",
      currency:"INR",
      language:"English",
      notifications:true,
      darkMode:false

    };


    setSettings(
      defaultData
    );


    localStorage.removeItem(
      "settings"
    );


    document.documentElement.classList.remove(
      "dark"
    );


  };









  return (

    <main

      className="
      min-h-screen
      bg-slate-50
      px-6
      py-8
      dark:bg-slate-950
      "

    >



      {/* Header */}


      <div>

        <h1

          className="
          flex
          items-center
          gap-3
          text-4xl
          font-black
          dark:text-white
          "

        >

          <SettingsIcon/>

          Settings

        </h1>


        <p className="mt-2 text-slate-500">

          Customize your expense tracker.

        </p>


      </div>









      <div

        className="
        mt-10
        max-w-3xl
        rounded-3xl
        bg-white
        p-8
        shadow-xl
        dark:bg-slate-900
        "

      >







        {/* Name */}


        <div className="mb-5">


          <label

            className="
            font-bold
            dark:text-white
            "

          >

            User Name

          </label>


          <input

            name="name"

            value={settings.name}

            onChange={handleChange}

            placeholder="Enter name"

            className="
            mt-2
            w-full
            rounded-xl
            border
            px-4
            py-3
            outline-none
            dark:bg-slate-800
            dark:text-white
            "

          />


        </div>









        {/* Currency */}


        <div className="mb-5">


          <label

            className="
            font-bold
            dark:text-white
            "

          >

            Currency

          </label>


          <select

            name="currency"

            value={settings.currency}

            onChange={handleChange}

            className="
            mt-2
            w-full
            rounded-xl
            border
            px-4
            py-3
            dark:bg-slate-800
            dark:text-white
            "

          >

            <option value="INR">
              ₹ INR
            </option>


            <option value="USD">
              $ USD
            </option>


            <option value="EUR">
              € EUR
            </option>


          </select>


        </div>









        {/* Language */}


        <div className="mb-5">


          <label

            className="
            font-bold
            dark:text-white
            "

          >

            Language

          </label>


          <select

            name="language"

            value={settings.language}

            onChange={handleChange}

            className="
            mt-2
            w-full
            rounded-xl
            border
            px-4
            py-3
            dark:bg-slate-800
            dark:text-white
            "

          >

            <option>
              English
            </option>


            <option>
              Hindi
            </option>


          </select>


        </div>









        {/* Dark Mode */}


        <div

          className="
          flex
          items-center
          justify-between
          rounded-2xl
          bg-slate-100
          p-4
          dark:bg-slate-800
          "

        >

          <div

            className="
            flex
            items-center
            gap-3
            "

          >

            {
              settings.darkMode

              ?

              <Moon/>

              :

              <Sun/>

            }


            <span className="font-bold dark:text-white">

              Dark Mode

            </span>


          </div>



          <input

            type="checkbox"

            name="darkMode"

            checked={settings.darkMode}

            onChange={handleChange}

            className="
            h-5
            w-5
            "

          />


        </div>









        {/* Notification */}


        <div

          className="
          mt-5
          flex
          items-center
          justify-between
          rounded-2xl
          bg-slate-100
          p-4
          dark:bg-slate-800
          "

        >


          <div className="flex items-center gap-3">

            <Bell/>

            <span className="font-bold dark:text-white">

              Notifications

            </span>


          </div>



          <input

            type="checkbox"

            name="notifications"

            checked={settings.notifications}

            onChange={handleChange}

            className="
            h-5
            w-5
            "

          />


        </div>









        {/* Buttons */}


        <div

          className="
          mt-8
          flex
          gap-4
          "

        >


          <button

            onClick={saveSettings}

            className="
            flex
            items-center
            gap-2
            rounded-xl
            bg-indigo-600
            px-6
            py-3
            font-bold
            text-white
            "

          >

            <Save size={18}/>

            Save

          </button>





          <button

            onClick={resetSettings}

            className="
            flex
            items-center
            gap-2
            rounded-xl
            bg-red-500
            px-6
            py-3
            font-bold
            text-white
            "

          >

            <RotateCcw size={18}/>

            Reset

          </button>


        </div>





      </div>




    </main>

  );


};


export default Settings;