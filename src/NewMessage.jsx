import toast from "react-hot-toast";

const NewMessage = ({ setaddactive, settitle, setmsg, settype, setnotes, title, msg, type }) => {

    // setmsg={setmsg} settype={settype} settitle={settitle} 

    function handleAdd() {
      if (title.length < 5 && msg < 5) return
        const NewNotes = {
            id: Math.random(),
            type: type, 
            title: title, 
            msg: msg,
            time: Date.now(), 
            read: false
        }
        setnotes((prev)=>[...prev, NewNotes])
         setaddactive(false)
         toast.success("Posted!");
    }

     const types = ["alert", "message", "system"];

  return (
    <div
      onClick={()=>setaddactive(false)}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="max-h-full w-full max-w-md overflow-y-auto rounded-xl border border-slate-700 bg-slate-900 p-5 shadow-2xl"
      >
        <div className="mb-5 flex items-start justify-between">
          <div>
            <p
             className="text-base font-medium text-slate-200"
            >Add note</p>
            <p className="mt-0.5 text-sm text-slate-400">
              Create a new notification.
            </p>
          </div>
          <button
            onClick={()=>setaddactive(false)}
            className="text-slate-400 transition-colors hover:text-slate-200"
          >
            x
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <p className="mb-1.5 text-sm text-slate-400">Title</p>
            <input
              type="text"
              placeholder="Server maintenance tonight"
              onChange={(e)=>{settitle(e.target.value)}}
              className="h-9 w-full rounded-md border border-slate-700 bg-slate-950 px-3 text-sm text-slate-200 placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
            />
          </div>

          <div>
            <p className="mb-1.5 text-sm text-slate-400">Message</p>
            <textarea
              placeholder="Add a short description..."
              rows={3}
              onChange={(e)=>{setmsg(e.target.value)}}
              className="w-full resize-none rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-200 placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
            />
          </div>


<div>
  <p className="mb-2 text-sm text-slate-400">Type</p>
  <div className="flex gap-2">
    {types.map((t) => (
      <button
        key={t}
        type="button"
        onClick={() => settype(t)}
        className={`rounded-full border px-3 py-1.5 text-sm capitalize transition-colors ${
          type === t
            ? "border-sky-400 bg-sky-900 text-sky-100"
            : "border-slate-700 text-slate-300 hover:bg-slate-800"
        }`}
      >
        {t}
      </button>
    ))}
  </div>
</div>
        </div>

        <div className="mt-6 flex justify-end gap-2 border-t border-slate-800 pt-4">
          <button
            onClick={()=>setaddactive(false)}
            className="rounded-md border border-slate-700 px-3 py-1.5 text-sm text-slate-200 transition-colors hover:bg-slate-800"
          >
            Cancel
          </button>
          <button 
          onClick={handleAdd}
          disabled={title.length < 5 || msg.length < 5}
           className="rounded-md bg-slate-200 px-3.5 py-1.5 text-sm font-medium text-slate-900 transition-colors disabled:cursor-not-allowed disabled:opacity-50  hover:bg-white">
            Add note
          </button>
        </div>
      </div>
    </div>
  );
};

export default NewMessage;