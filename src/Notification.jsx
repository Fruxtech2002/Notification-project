import { useEffect, useState } from "react";
import Dropdown from "./Dropdown";
import { notifsdata } from "./Notifsdata";
import NewMessage from "./NewMessage";

const badgeStyles = {
  alert: "border-red-500 text-red-400",
  message: "border-blue-500 text-blue-400",
  system: "border-slate-600 text-slate-400",
};

const Notification = () => {
  const [notes, setnotes] = useState(notifsdata);
  const [readtype, setreadtype] = useState("");
  const [title, settitle] = useState('');
  const [msg, setmsg] =useState('');
  const [type, settype] = useState('');
  const [addactive, setaddactive] = useState(false);

const visibleNotes = notes.filter((n) => {
  if (readtype === "read") return n.read === true;
  if (readtype === "unread") return n.read !== true;
  return true; // "all"
});

const formatTime = (iso) =>
  new Date(iso).toLocaleString("en-NG", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });

  const NOread = notes?.filter((n) => n.read === true);
  const NOmsg = notes.length;
  const NOunread = notes?.filter((n) => n.read === false);
  
    function handleReadall() {
    setnotes((prev) =>
       prev.map((n)=>({...n, read : true}))
    );
  }

  function handletoggle(id) {
    setnotes((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: !n.read } : n))
    );
  }

  function handleadd() {
    setaddactive(true)
  }

  function handleClick(id) {
    setnotes((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 p-6 text-slate-100">
     {addactive && <NewMessage setaddactive={setaddactive}  setmsg={setmsg} settype={settype} settitle={settitle} setnotes={setnotes} title={title} msg={msg} type={type}/>}
      <div className="mx-auto max-w-2xl">
        <div className="mb-4 flex flex-col gap-4">
          <div>
            <p className="text-xl font-bold">Notifications {}</p>
          </div>

          <div className="flex gap-4">
            <button
              type="button"
              onClick={()=>handleReadall()}
              disabled={NOunread.length <= 0}
              className="rounded-md border border-slate-700 px-3 py-1.5 text-sm text-slate-200 transition-colors hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-transparent"
            >
              Mark all read
            </button>
            <button
              type="button"
              onClick={()=>handleadd()}
              className="rounded-md border border-slate-700 px-3 py-1.5 text-sm text-slate-200 transition-colors hover:bg-slate-800"
            >
              Add test
            </button>
          </div>

          <div className="flex items-center gap-4 rounded-lg border border-slate-800 bg-slate-900 px-4 py-2 text-sm text-slate-300">
  <p
    onClick={() => setreadtype('all')}
    className={`cursor-pointer transition-colors hover:text-white ${readtype === 'all' ? 'font-medium text-white' : 'text-slate-400'}`}
  >
    All {NOmsg}
  </p>
  <p
    onClick={() => setreadtype('unread')}
    className={`cursor-pointer transition-colors hover:text-white ${readtype === 'unread' ? 'font-medium text-white' : 'text-slate-400'}`}
  >
    Unread {NOunread.length}
  </p>
  <p
    onClick={() => setreadtype('read')}
    className={`cursor-pointer transition-colors hover:text-white ${readtype === 'read' ? 'font-medium text-white' : 'text-slate-400'}`}
  >
    Read {NOread.length}
  </p>
  <Dropdown />
</div>
        </div>

        <div className="flex flex-col gap-3">
          {visibleNotes.map((notifsdata, i) => (
            <div 
              key={i}
              onClick={() => handleClick(notifsdata.id)}
              className={`flex cursor-pointer gap-3 rounded-lg border p-4 transition-colors ${
                notifsdata.read
                  ? "border-slate-800 bg-slate-900"
                  : "border-slate-700 border-l-4 border-l-blue-500 bg-slate-800"
              }`}
            >
              <span
                className={`mt-2 h-2.5 w-2.5 shrink-0 rounded-full ${
                  notifsdata.read ? "border border-slate-600" : "bg-blue-400"
                }`}
              />

              <div>
                <p
                  className={
                    notifsdata.read ? "text-slate-200" : "font-bold text-white"
                  }
                >
                  {notifsdata.title}
                </p>
                <p className="text-sm text-slate-400">{notifsdata.msg}</p>

                <div className="mt-2 flex items-center gap-3 text-xs">
                  <p
                    className={`rounded border px-2 py-0.5 ${
                      badgeStyles[notifsdata.type] ?? badgeStyles.system
                    }`}
                  >
                    {notifsdata.type}
                  </p>
                  <p className="text-slate-400">{formatTime(notifsdata.time)}</p>
                  <p
                    className="cursor-pointer text-blue-400 hover:underline"
                    onClick={(e) => {
                      e.stopPropagation();
                      handletoggle(notifsdata.id);
                    }}
                  >
                    {notifsdata.read === true ? "Mark unread" : "Mark read"}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Notification;