import { useState } from "react";

function SettingsAdmin() {
  const [whatsapp, setWhatsapp] =
    useState(
      localStorage.getItem(
        "aa_whatsapp"
      ) || ""
    );

  const save = () => {
    localStorage.setItem(
      "aa_whatsapp",
      whatsapp
    );

    alert("تم حفظ الرقم");
  };

  return (
    <div>
      <div className="mb-8">
        <p className="text-xs font-bold text-[#a9677b]">
          SETTINGS
        </p>

        <h1 className="mt-2 text-3xl font-extrabold">
          الإعدادات
        </h1>
      </div>

      <div className="max-w-xl rounded-[30px] border border-[#f0e2e7] bg-white p-6">
        <h2 className="font-extrabold">
          WhatsApp
        </h2>

        <p className="mt-2 text-xs leading-6 text-[#95858b]">
          اكتب الرقم بصيغة دولية بدون علامة +.
        </p>

        <input
          value={whatsapp}
          onChange={(e) =>
            setWhatsapp(e.target.value)
          }
          placeholder="201012345678"
          className="mt-5 w-full rounded-2xl border border-[#eee0e5] bg-[#fffafc] px-4 py-3 text-sm outline-none"
        />

        <button
          onClick={save}
          className="mt-4 rounded-2xl bg-[#30262b] px-6 py-3 text-sm font-bold text-white hover:bg-[#a9677b]"
        >
          حفظ الإعدادات
        </button>
      </div>
    </div>
  );
}

export default SettingsAdmin;